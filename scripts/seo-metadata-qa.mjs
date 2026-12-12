#!/usr/bin/env node
/**
 * Metadata QA for every built page.
 * Usage: npx next build  (CONTENT_PREVIEW=1 to include drafts)  then  node scripts/seo-metadata-qa.mjs
 * Reads limits from lib/seo/rules.json. Writes seo/metadata/METADATA_QA_RESULTS.json.
 * Exit code 1 if a hard rule fails (missing, too long/short, duplicate, canonical, sitemap).
 * Banned phrases and repeated city/brand are warnings for a human to judge.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const APP = path.join(ROOT, '.next/server/app');
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'lib/seo/rules.json'), 'utf8'));
const SITE = 'https://besthomeopathydoctorinallahabad.com';

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pick = (s, re) => { const m = s.match(re); return m ? decode(m[1]) : null; };

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (f.endsWith('.html') && !f.startsWith('_not-found')) out.push(p);
  }
  return out;
}

const pages = walk(APP).map((p) => {
  const rel = path.relative(APP, p).replace(/\.html$/, '');
  const url = rel === 'index' ? '/' : `/${rel}`;
  const s = fs.readFileSync(p, 'utf8');
  return {
    url,
    title: pick(s, /<title>(.*?)<\/title>/s),
    desc: pick(s, /<meta name="description" content="(.*?)"/s),
    robots: pick(s, /<meta name="robots" content="(.*?)"/s) || 'index, follow',
    canonical: pick(s, /<link rel="canonical" href="(.*?)"/s),
    ogTitle: pick(s, /<meta property="og:title" content="(.*?)"/s),
    articleLang: pick(s, /<article[^>]*lang="(.*?)"/s),
    hasDevanagariTitle: /[ऀ-ॿ]/.test(pick(s, /<title>(.*?)<\/title>/s) || ''),
  };
});

let sitemap = [];
const smPath = path.join(APP, 'sitemap.xml.body');
if (fs.existsSync(smPath)) sitemap = [...fs.readFileSync(smPath, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(SITE, '') || '/');

const fails = []; const warns = [];
const add = (arr, url, check, detail) => arr.push({ url, check, detail });
const count = (arr, key) => arr.reduce((m, x) => ((m[x[key]] = (m[x[key]] || 0) + 1), m), {});
const tCount = count(pages, 'title'); const dCount = count(pages, 'desc');
const T = RULES.title; const D = RULES.description;

for (const p of pages) {
  const tl = p.title ? [...p.title].length : 0; const dl = p.desc ? [...p.desc].length : 0;
  if (!p.title) add(fails, p.url, 'title missing', '');
  else {
    if (tl < T.min) add(fails, p.url, `title under ${T.min}`, `${tl}: ${p.title}`);
    if (tl > T.max) add(fails, p.url, `title over ${T.max}`, `${tl}: ${p.title}`);
    if (tCount[p.title] > 1) add(fails, p.url, 'duplicate title', p.title);
    const tlow = p.title.toLowerCase();
    if ((tlow.match(/prayagraj/g) || []).length > 1) add(warns, p.url, 'city repeated in title', p.title);
    if ((tlow.match(/german homo?eopathic clinic/g) || []).length > 1) add(warns, p.url, 'brand repeated in title', p.title);
    if (tlow.includes('prayagraj') && tlow.includes('allahabad')) add(warns, p.url, 'both city names in title', p.title);
  }
  if (!p.desc) add(fails, p.url, 'description missing', '');
  else {
    if (dl < D.min) add(fails, p.url, `description under ${D.min}`, `${dl}: ${p.desc}`);
    if (dl > D.max) add(fails, p.url, `description over ${D.max}`, `${dl}: ${p.desc}`);
    if (dCount[p.desc] > 1) add(fails, p.url, 'duplicate description', p.desc);
  }
  const text = `${p.title} ${p.desc}`.toLowerCase();
  for (const b of RULES.bannedPhrases) if (text.includes(b)) add(warns, p.url, 'claim phrase (human check)', b);
  if (p.ogTitle && p.title && p.ogTitle !== p.title) add(warns, p.url, 'og:title differs from title', p.ogTitle);
  const expected = `${SITE}${p.url === '/' ? '' : p.url}`;
  if (!p.canonical) add(fails, p.url, 'canonical missing', '');
  else if (p.canonical.replace(/\/$/, '') !== expected.replace(/\/$/, '')) add(fails, p.url, 'canonical not self', p.canonical);
  if (p.hasDevanagariTitle && p.articleLang && !p.articleLang.startsWith('hi')) add(warns, p.url, 'Hindi title but article lang is not hi', p.articleLang);
  const inSm = sitemap.includes(p.url);
  if (inSm && p.robots.includes('noindex')) add(fails, p.url, 'noindex page in sitemap', '');
  if (sitemap.length && !inSm && !p.robots.includes('noindex')) add(warns, p.url, 'indexable page not in sitemap', '');
}

const summary = {
  pages: pages.length,
  sitemapUrls: sitemap.length,
  noindex: pages.filter((p) => p.robots.includes('noindex')).length,
  fails: Object.entries(count(fails, 'check')),
  warnings: Object.entries(count(warns, 'check')),
};
fs.mkdirSync(path.join(ROOT, 'seo/metadata'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'seo/metadata/METADATA_QA_RESULTS.json'), JSON.stringify({ summary, fails, warns, pages }, null, 1));
console.log(JSON.stringify(summary, null, 1));
if (fails.length) { console.log(fails.slice(0, 30)); process.exit(1); }
