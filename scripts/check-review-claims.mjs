// Build check: the words "Medically reviewed by" may only be rendered by the review box
// (components/content/ArticleParts.tsx), which shows them only when a page record has a
// reviewer name and a review date. Any other hardcoded use fails the build.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOTS = ['app', 'components', 'lib'];
const ALLOWED = new Set(['components/content/ArticleParts.tsx']);
const PHRASE = /medically\s+reviewed\s+by/i;
const bad = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mdx?)$/.test(name)) {
      const rel = relative(process.cwd(), p).replace(/\\/g, '/');
      if (ALLOWED.has(rel)) continue;
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (PHRASE.test(line)) bad.push(`${rel}:${i + 1}: ${line.trim()}`);
      });
    }
  }
}

ROOTS.forEach(walk);
if (bad.length) {
  console.error('"Medically reviewed by" must come from the review box, not hardcoded text:\n' + bad.join('\n'));
  process.exit(1);
}
console.log('Review-claim check passed.');
