"""
Build the SEO metadata deliverables from three inputs:
  1. seo/metadata/baseline-metadata-2026-12-12.json  (titles/descriptions as built from main, all 225 pages)
  2. scripts/seo/records.py                           (hand-written proposed titles, descriptions, keywords)
  3. seo/KEYWORD_MASTER.csv                           (autocomplete research, 2026-12-10)
Outputs: lib/seo/page-metadata.json (used by the site) + CSV/MD reports in seo/metadata/.

Run:  python3 -I scripts/seo/build_reports.py   (from the repo root)
"""
import csv, json, os, re, sys
from collections import Counter, defaultdict

ROOT = os.getcwd()
sys.path.insert(0, os.path.join(ROOT, 'scripts', 'seo'))
from records import R  # noqa: E402

OUT = os.path.join(ROOT, 'seo', 'metadata')
RULES = json.load(open(os.path.join(ROOT, 'lib/seo/rules.json')))
BASE = json.load(open(os.path.join(OUT, 'baseline-metadata-2026-12-12.json')))
IDX = json.load(open(os.path.join(OUT, 'content-index-2026-12-12.json')))
KM = list(csv.DictReader(open(os.path.join(ROOT, 'seo/KEYWORD_MASTER.csv'), encoding='utf-8-sig')))
SUFFIX = ' | German Homoeopathic Clinic, Prayagraj'
TODAY = '2026-12-12'
SITE = 'https://besthomeopathydoctorinallahabad.com'

blog = {b['slug']: b for b in IDX['blog']}
content = {f"/{c['route']}/{c['slug']}": c for c in IDX['content']}
videos = {v['slug']: v for v in IDX['videos']}
km_by_url = defaultdict(list)
for k in KM:
    if k['target_url']:
        km_by_url[k['target_url']].append(k)

LEGACY_HINGLISH = {'kya-homeopathy-effective-hai', 'hair-fall-naturally-best-treatment', 'piles-ka-permanent-solution',
                   'homeopathy-vs-allopathy-difference', 'pcos-natural-treatment-guide', 'homeopathy-myths-facts'}
CORE_LOCAL = {'/', '/about', '/contact', '/clinic-locations', '/consultation'}
BUSINESS_VERIFY = {
    '/': 'Clinic hours, fees, doctor registration and years of practice are not verified yet',
    '/about': 'Registration number, BHMS certificate, college and years of practice (7 vs 12 years conflict) not verified',
    '/contact': 'Clinic hours and email not supplied',
    '/clinic-locations': 'Hours not supplied; Kareli has no map link; Dhoomanganj (GR World) is only "reported"; Mundera "Singh Market" vs "Shamim Market Colony" naming',
    '/consultation': 'Fees, hours and online consultation process (telemedicine terms) not confirmed',
    '/privacy-policy': 'Clinic email for privacy requests is blank on the page',
    '/terms': 'Consultation terms (fees, cancellation) need owner confirmation',
    '/guides/clinic-faq': 'Hours, fees, languages and booking steps need owner confirmation',
    '/guides/how-to-book-a-homeopathy-consultation': 'Booking steps, hours and rescheduling rules need owner confirmation',
    '/guides/homeopathy-appointment-kaise-lein': 'Booking steps and hours need owner confirmation',
    '/guides/visiting-the-clinic-in-person': 'Hours, registration desk process and which branches are open need confirmation',
    '/guides/online-homeopathy-consultation': 'Whether the doctor offers video/phone visits, fees and payment process',
    '/guides/privacy-during-your-consultation': 'Who handles enquiry data; clinic email',
    '/guides/how-to-choose-a-homeopathic-doctor': 'Any statement about this clinic\'s own registration must wait for the registration number',
    '/guides/homeopathy-doctor-kaise-chune': 'Same as the English guide: registration number pending',
    '/videos': 'Speaker identity confirmed only for YouTube videos; reels need checking',
}
DMR = ['kidney-stone', 'diabetes', 'pcos-thyroid', 'sexual-health', 'weight-management', 'joint-pain', 'enlarged-prostate', 'rheumatoid', 'gathiya']

def ptype(u):
    if u == '/': return 'Homepage'
    if u in ('/about',): return 'Doctor profile'
    if u in ('/contact', '/clinic-locations', '/consultation'): return 'Local / conversion'
    if u in ('/blog', '/guides', '/videos', '/diseases'): return 'Hub'
    if u in ('/privacy-policy', '/terms') or u.startswith('/policies/'): return 'Policy'
    if u == '/consultation-checklist': return 'Tool / checklist'
    if u.startswith('/blog/'): return 'Blog post'
    if u.startswith('/guides/'): return 'Guide'
    if u.startswith('/hi/'): return 'Hindi guide'
    if u.startswith('/videos/'): return 'Video page'
    return 'Condition hub'

def status_label(s):
    return {'live-sitemap': 'Live (in sitemap)', 'live-noindex': 'Live, noindex', 'draft': 'Draft (not public)'}[s]

def language(u):
    rec = R.get(u, {})
    if rec.get('lang'): return rec['lang']
    if u.startswith('/blog/'):
        b = blog.get(u[6:], {})
        return 'hi' if b.get('lang') == 'hi' else 'en'
    if u in content: return content[u]['language']
    if u in ('/privacy-policy', '/terms'): return 'hi-Latn'
    return 'en'

LANG_NAME = {'en': 'English', 'hi': 'Hindi (Devanagari)', 'hi-Latn': 'Hinglish (Roman Hindi)'}

def intent_funnel_cta(u, t):
    slug = u.rsplit('/', 1)[-1]
    if u == '/': return 'Local commercial + navigational', 'Decision', 'Call / WhatsApp / Book consultation'
    if u == '/about': return 'Navigational (doctor brand) + trust', 'Decision', 'Book consultation'
    if u in ('/contact', '/clinic-locations'): return 'Local navigational / transactional', 'Decision', 'Call / WhatsApp / Get directions'
    if u == '/consultation': return 'Transactional (booking)', 'Decision', 'Book consultation form'
    if u == '/consultation-checklist': return 'Informational (preparation)', 'Consideration', 'Print checklist, then book'
    if t == 'Hub': return 'Navigational (browse)', 'Awareness', 'Open a topic'
    if t == 'Policy': return 'Navigational (trust)', 'Trust', 'None (contact for questions)'
    if t == 'Condition hub': return 'Informational + local commercial', 'Consideration', 'Read warning signs; book consultation if not urgent'
    if t == 'Video page': return 'Informational (video)', 'Awareness', 'Watch, then read the related condition page'
    if any(k in slug for k in ('urgent', 'emergenc', 'hospital', 'warning-signs', 'when-to-see', 'blood-in-stool', 'fever-for', 'cough-for', 'teen-din', 'turant')):
        return 'Informational (safety / symptom check)', 'Awareness', 'Go to hospital or call 112 if danger signs; otherwise see a doctor'
    if any(k in slug for k in ('book', 'appointment', 'visiting', 'clinic-faq', 'online-homeopathy', 'kaise-chune', 'choose')):
        return 'Commercial investigation / transactional', 'Consideration', 'Book consultation'
    if any(k in slug for k in ('first', 'follow-up', 'after-a-consultation', 'what-to-bring', 'diary', 'report', 'medicines-with', 'questions-to-ask', 'pehli')):
        return 'Informational (visit preparation)', 'Consideration', 'Download checklist / book consultation'
    if t == 'Blog post' and any(k in slug for k in ('can-homeopathy', 'homeopathy-for', 'does-homeopathy-work', 'what-happens')):
        return 'Informational (treatment question)', 'Consideration', 'Read the condition page; book if symptoms persist'
    return 'Informational', 'Awareness', 'Read related guide / condition page'

def medical_review(u, t):
    if t in ('Policy', 'Hub', 'Local / conversion') or u in ('/', '/about', '/consultation-checklist'): return 'No'
    return 'Yes'

def publication(u, st, t):
    slug = u.rsplit('/', 1)[-1]
    if st == 'live-sitemap':
        if slug in ('kya-homeopathy-effective-hai', 'hair-fall-naturally-best-treatment', 'homeopathy-myths-facts', 'homeopathy-vs-allopathy-difference'):
            return 'Keep live, but rewrite body (2024 Hinglish draft with unsupported claims) and get medical review soon; owner may choose noindex until then'
        return 'Keep live and indexed'
    if st == 'live-noindex':
        if u in ('/guides', '/videos'): return 'Keep noindex until at least one child page is published'
        if any(d in slug for d in DMR): return 'Keep noindex: Drugs and Magic Remedies Act topic; needs doctor + legal review'
        return 'Keep noindex until medical review is recorded'
    # drafts
    return DRAFT_DECISION.get(u, 'Keep unpublished; publish after medical review')

DRAFT_DECISION = {
    '/guides/what-is-homeopathy': 'Merge into /blog/what-is-homeopathy (live, same query); keep unpublished',
    '/guides/first-homeopathy-consultation': 'Merge unique parts into /blog/what-happens-in-homeopathy-treatment; keep unpublished',
    '/guides/what-to-bring-to-your-appointment': 'Merge into /consultation-checklist (live, same intent); keep unpublished',
    '/guides/symptom-diary': 'Merge into /consultation-checklist; keep unpublished',
    '/guides/homeopathy-with-prescribed-medicines': 'Merge into /blog/can-i-take-homeopathy-with-allopathic-medicine (live, observed query); keep unpublished',
    '/guides/homeopathy-evidence-and-limitations': 'Differentiate or merge with /blog/is-homeopathy-effective; keep unpublished until decided',
    '/guides/homeopathy-myths-and-facts': 'Publish after medical review as the English owner of "homeopathy myths"; rewrite Hinglish blog to point here',
    '/guides/homeopathy-vs-conventional-medicine': 'Publish after medical review as owner of "homeopathy vs allopathy" (English); link from Hinglish blog',
    '/hi/homeopathy-kya-hai': 'Merge into live Hindi blog /blog/homeopathy-kya-hai (same query, same script); keep unpublished',
    '/hi/homeopathy-aur-angrezi-dawa-saath-mein': 'Merge into live Hindi blog /blog/homeopathy-aur-allopathy-saath-le-sakte-hain; keep unpublished',
    '/guides/kab-turant-hospital-jaana-chahiye': 'Keep unpublished; publish the Devanagari /hi/turant-hospital-kab-jaayein first',
    '/guides/homeopathy-evidence-kaise-samjhein': 'Keep unpublished until Roman-Hindi demand is seen in Search Console',
    '/guides/clinic-faq': 'Publish after owner confirms hours, fees and booking steps',
    '/guides/how-to-book-a-homeopathy-consultation': 'Publish after owner confirms booking steps and hours',
    '/guides/homeopathy-appointment-kaise-lein': 'Publish with the English booking guide after owner confirms steps',
    '/guides/visiting-the-clinic-in-person': 'Publish after owner confirms hours and branch details',
    '/guides/online-homeopathy-consultation': 'Publish only if the doctor offers online visits; confirm process and fees',
    '/guides/privacy-during-your-consultation': 'Publish after clinic email and data handling are confirmed',
    '/guides/how-to-choose-a-homeopathic-doctor': 'Publish after medical review; strongest match for "best homeopathy doctor Allahabad" searches without ranking claims',
    '/guides/homeopathy-doctor-kaise-chune': 'Publish with the English version after review',
}
for k, v in videos.items():
    u = f'/videos/{k}'
    if v['status'] == 'archived':
        continue
    DRAFT_DECISION[u] = ('Keep unpublished: transcript pending, speaker and content not checked' if v['transcript'] == 'none'
                         else 'Ready for medical review (YouTube video + auto Hindi transcript exist); publish after review')

def strip(t):
    return t[:-len(SUFFIX)] if t.endswith(SUFFIX) else t

# approx Arial 20px (titles) / 14px (desc) widths
NARROW = set("iIl.,:;'|!()[] ")
WIDE = set('mwMW@%')
def px(s, size):
    w = 0
    for ch in s:
        if 'ऀ' <= ch <= 'ॿ': w += 0.55
        elif ch in NARROW: w += 0.28
        elif ch in WIDE: w += 0.85
        elif ch.isupper(): w += 0.66
        else: w += 0.52
    return round(w * size)

def kw_place(title, kw):
    if not kw: return 'n/a'
    t, k = title.lower(), kw.lower()
    if re.search('[\u0900-\u097f]', t) and not re.search('[\u0900-\u097f]', k):
        return 'Language-matched (Devanagari title answers a Roman-script query)'
    words = [w for w in re.findall(r'[\wऀ-ॿ]+', k) if len(w) > 2 and w not in ('homeopathy', 'homeopathic', 'the', 'and', 'for', 'what')]
    if k in t:
        return 'Start' if t.find(k) <= 5 else 'Present'
    if words and all(w in t for w in words):
        return 'Partial (all main words)'
    if words and any(w in t for w in words):
        return 'Partial'
    return 'Missing'

def primary_kw(u):
    rec = R.get(u, {})
    obs = lambda kw: any(k['keyword'] == kw and 'brief_seed' not in k['source'] for k in KM)
    if rec.get('pk'): return rec['pk'], 'Observed' if obs(rec['pk']) else 'Hypothesis'
    if u.startswith('/blog/'):
        q = blog.get(u[6:], {}).get('query')
        if q: return q, 'Observed'
    if u in content and content[u].get('primaryKeyword'):
        pk = content[u]['primaryKeyword']
        return pk, 'Observed' if obs(pk) else 'Hypothesis'
    return '', 'Not verified'

rows = []
for b in BASE:
    u, st = b['url'], b['status']
    t = ptype(u)
    rec = R.get(u, {})
    cur_t, cur_d = b['title'], b['desc'] or ''
    new_t = rec.get('t') or strip(cur_t)
    new_d = rec.get('d') or cur_d
    lang = language(u)
    pk, pk_status = primary_kw(u)
    observed = km_by_url.get(u, [])
    sk = rec.get('sk', '')
    if not sk:
        sk = ';'.join([k['keyword'] for k in observed if k['primary_or_secondary'] == 'secondary' and k['keyword'] != pk][:4])
    lt = [k['keyword'] for k in observed if k['keyword'] != pk and k['keyword'] not in sk.split(';')][:15]
    intent, funnel, cta = intent_funnel_cta(u, t)
    local = 'Prayagraj' if 'prayagraj' in (new_t + new_d).lower() else ''
    if 'allahabad' in (new_t + new_d).lower(): local = (local + ' + Allahabad').strip(' +')
    reasons = []
    if new_t != cur_t:
        if cur_t.endswith(SUFFIX) and rec.get('t') is None: reasons.append('Removed site-wide brand/city suffix')
        elif cur_t.endswith(SUFFIX): reasons.append('Removed suffix and rewrote title')
        else: reasons.append('Rewrote title')
        if len(cur_t) > 60: reasons.append(f'old title {len(cur_t)} chars')
        if re.search(r'cure|permanent|best', cur_t, re.I) and not re.search(r'cure|permanent|best', new_t, re.I): reasons.append('removed claim wording')
    if new_d != cur_d:
        reasons.append('Rewrote description' + (f' (old {len(cur_d)} chars)' if not 70 <= len(cur_d) <= 160 else ''))
        if 'Dr Adnan Ahmad, Prayagraj' in cur_d or 'German Homoeopathic Clinic, Prayagraj (Allahabad). Simple, honest facts' in cur_d:
            reasons.append('removed repeated branding / template text')
    robots = (b['robots'] or 'index, follow')
    rows.append(dict(
        url=u, full_url=SITE + u, page_type=t, current_status=status_label(st), status_key=st,
        current_title=cur_t, current_title_length=len(cur_t), proposed_title=new_t, proposed_title_length=len(new_t),
        title_pixels_est=px(new_t, 20),
        current_description=cur_d, current_description_length=len(cur_d), proposed_description=new_d,
        proposed_description_length=len(new_d), description_pixels_est=px(new_d, 14),
        primary_keyword=pk, primary_keyword_status=pk_status, keyword_placement=kw_place(new_t, pk),
        secondary_keywords=sk, long_tail_keywords=';'.join(lt),
        long_tail_status=('Observed: Google/YouTube autocomplete 2026-12-10' if lt else 'None observed yet; collect from Search Console'),
        hindi_keywords=rec.get('hi', ''), hinglish_keywords=rec.get('hl', ''),
        search_intent=intent, funnel_stage=funnel, recommended_cta=cta, language=LANG_NAME[lang], lang_code=lang,
        local_modifier=local, h1_current=b['h1'], h1_recommendation=rec.get('h1', 'Keep current H1'),
        canonical=b['canonical'] or '', robots=robots, hreflang=';'.join(b['hreflang']),
        medical_review_required=medical_review(u, t),
        business_verification_required=('Yes: ' + BUSINESS_VERIFY[u]) if u in BUSINESS_VERIFY else ('Yes: reel speaker/transcript' if u.startswith('/videos/') and 'reel' in u else 'No'),
        publication_recommendation=publication(u, st, t),
        change_reason='; '.join(reasons) or 'Kept: already clear, accurate and within limits',
    ))

# ---------- site JSON ----------
site_json = {r['url']: {'title': r['proposed_title'], 'description': r['proposed_description'], 'lang': r['lang_code']} for r in rows}
json.dump(site_json, open(os.path.join(ROOT, 'lib/seo/page-metadata.json'), 'w'), ensure_ascii=False, indent=1, sort_keys=True)

# ---------- page CSVs ----------
COLS = ['url', 'page_type', 'current_status', 'current_title', 'current_title_length', 'proposed_title', 'proposed_title_length',
        'title_pixels_est', 'current_description', 'current_description_length', 'proposed_description', 'proposed_description_length',
        'description_pixels_est', 'primary_keyword', 'primary_keyword_status', 'keyword_placement', 'secondary_keywords', 'long_tail_keywords',
        'long_tail_status', 'hindi_keywords', 'hinglish_keywords', 'search_intent', 'funnel_stage', 'recommended_cta', 'language',
        'local_modifier', 'h1_current', 'h1_recommendation', 'canonical', 'robots', 'hreflang', 'medical_review_required',
        'business_verification_required', 'publication_recommendation', 'change_reason']
def write_csv(name, rs, cols):
    with open(os.path.join(OUT, name), 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction='ignore'); w.writeheader(); w.writerows(rs)
write_csv('ALL_225_PAGE_METADATA.csv', rows, COLS)
write_csv('LIVE_145_PAGE_METADATA.csv', [r for r in rows if r['status_key'] == 'live-sitemap'], COLS)
write_csv('HIDDEN_14_PAGE_METADATA.csv', [r for r in rows if r['status_key'] == 'live-noindex'], COLS)
write_csv('DRAFT_66_PAGE_METADATA.csv', [r for r in rows if r['status_key'] == 'draft'], COLS)
write_csv('KEYWORD_MAP_ALL_PAGES.csv', rows, ['url', 'page_type', 'language', 'primary_keyword', 'primary_keyword_status', 'secondary_keywords',
          'long_tail_keywords', 'long_tail_status', 'hindi_keywords', 'hinglish_keywords', 'local_modifier', 'keyword_placement'])
write_csv('PAGE_SEARCH_INTENT_MAP.csv', rows, ['url', 'page_type', 'current_status', 'language', 'primary_keyword', 'search_intent', 'funnel_stage',
          'recommended_cta', 'canonical', 'robots', 'publication_recommendation'])
chg = [r for r in rows if r['proposed_title'] != r['current_title'] or r['proposed_description'] != r['current_description']]
write_csv('TITLE_DESCRIPTION_CHANGELOG.csv', [dict(r, title_changed=r['proposed_title'] != r['current_title'],
          description_changed=r['proposed_description'] != r['current_description']) for r in rows],
          ['url', 'current_status', 'title_changed', 'current_title', 'proposed_title', 'description_changed', 'current_description',
           'proposed_description', 'change_reason'])

# ---------- keyword databases ----------
SEEDS = {
 'local': ['homeopathy doctor allahabad', 'homeopathic doctor allahabad', 'homeopathy doctor prayagraj', 'homeopathic doctor prayagraj',
   'best homeopathy doctor allahabad', 'best homeopathic doctor prayagraj', 'top homeopathy doctor allahabad', 'top homeopathic doctor prayagraj',
   'experienced homeopathic doctor allahabad', 'senior homeopathic doctor prayagraj', 'trusted homeopathy doctor allahabad', 'homeopathic doctor near me',
   'homeopathy doctor near me prayagraj', 'homeopathy clinic allahabad', 'homeopathic clinic allahabad', 'homeopathy clinic prayagraj',
   'homeopathic clinic prayagraj', 'best homeopathy clinic prayagraj', 'homeopathic clinic near me', 'homeopathy clinic address allahabad',
   'homeopathy clinic contact number prayagraj', 'homeopathic clinic appointment allahabad', 'homeopathy consultation allahabad',
   'homeopathy consultation prayagraj', 'homeopathy appointment allahabad', 'homeopathy appointment prayagraj', 'book homeopathy doctor appointment',
   'homeopathy doctor phone number allahabad', 'homeopathy clinic whatsapp number', 'online homeopathy consultation', 'offline homeopathy consultation prayagraj',
   'homeopathic doctor consultation fees', 'dhoomanganj homeopathy clinic', 'kandhaipur mod homeopathic doctor', 'mundera homeopathy clinic',
   'ponghat pul homeopathic doctor', 'kareli homeopathy clinic', '16 market kareli homeopathic doctor'],
 'brand': ['german homoeopathic clinic', 'german homeopathic clinic', 'german homoeopathic clinic allahabad', 'german homoeopathic clinic prayagraj',
   'german homeopathic clinic address', 'german homoeopathic clinic contact number', 'german homoeopathic clinic appointment',
   'german homoeopathic clinic timings', 'dr adnan ahmad', 'dr adnan ahmad homeopathy', 'dr adnan ahmad bhms', 'dr adnan ahmad allahabad',
   'dr adnan ahmad prayagraj', 'dr adnan ahmad clinic'],
}
SEED_TARGET = lambda k: ('/clinic-locations' if any(x in k for x in ('address', 'dhoomanganj', 'kandhaipur', 'mundera', 'ponghat', 'kareli', 'directions'))
    else '/contact' if any(x in k for x in ('contact', 'phone', 'whatsapp', 'timings'))
    else '/consultation' if any(x in k for x in ('appointment', 'consultation', 'fees', 'book'))
    else '/about' if 'adnan' in k else '/')
km_words = {k['keyword'] for k in KM}
LT_COLS = ['keyword', 'language', 'script', 'cluster_id', 'intent', 'funnel_stage', 'modifier', 'target_url', 'source', 'research_date',
           'evidence_status', 'search_volume', 'notes']
def km_row(k):
    ev = 'Hypothesis' if ('brief_seed' in k['source'] or 'HYPOTHESIS' in k['verification_status']) else 'Observed'
    return dict(keyword=k['keyword'], language=k['language'], script=k['script'], cluster_id=k['cluster_id'], intent=k['intent'],
                funnel_stage=k['funnel_stage'], modifier=k['modifier'], target_url=k['target_url'] or '(unassigned: future content idea)',
                source=k['source'], research_date=k['research_date'], evidence_status=ev, search_volume='Not measured (no Keyword Planner / Search Console access)',
                notes=k['notes'] or k['verification_status'])
lt_rows = [km_row(k) for k in KM]
for b in IDX['blog']:
    if b.get('query') and b['query'] not in km_words:
        lt_rows.append(dict(keyword=b['query'], language='hi' if b.get('lang') == 'hi' else 'en', script='Latin', cluster_id='CL-BLOG',
            intent='Informational', funnel_stage='Awareness', modifier='', target_url='/blog/' + b['slug'], source='google_autocomplete (recorded on the post)',
            research_date='2026-12-10 or earlier', evidence_status='Observed', search_volume='Not measured', notes='Exact autocomplete query the post answers'))
seed_rows = []
for grp, ks in SEEDS.items():
    for k in ks:
        hit = next((x for x in KM if x['keyword'] == k), None)
        if hit: r = km_row(hit)
        else:
            r = dict(keyword=k, language='en', script='Latin', cluster_id='CL-LOC-SEED' if grp == 'local' else 'CL-BRAND-SEED',
                     intent='Local transactional' if grp == 'local' else 'Brand navigational', funnel_stage='Decision', modifier='', target_url='',
                     source='Owner brief seed list (2026-12-12)', research_date=TODAY, evidence_status='Hypothesis',
                     search_volume='Not measured', notes='Not seen in autocomplete on 2026-12-10; keep as variant only')
        r['target_url'] = SEED_TARGET(k) if r['target_url'].startswith('(') or not r['target_url'] else r['target_url']
        if any(x in k for x in ('best', 'top', 'trusted', 'senior', 'experienced')):
            r['notes'] = (r['notes'] + '; RANKING/QUALITY MODIFIER: never claim it. Use only in /guides/how-to-choose-a-homeopathic-doctor style content').strip('; ')
        if any(x in k for x in ('dhoomanganj', 'kandhaipur')):
            r['notes'] += '; Branch only "reported", not verified: do not build a page'
        if 'timings' in k or 'fees' in k:
            r['notes'] += '; Hours/fees not verified: do not publish values'
        r['group'] = grp
        seed_rows.append(r)
seen = set(); allkw = []
for r in seed_rows + lt_rows:
    if r['keyword'] in seen: continue
    seen.add(r['keyword']); allkw.append(r)
write_csv('LONG_TAIL_KEYWORD_DATABASE.csv', allkw, LT_COLS)
is_local = lambda r: r.get('group') == 'local' or r['cluster_id'].startswith('CL-LOC') or any(x in r['keyword'] for x in ('allahabad', 'prayagraj', 'near me', 'nearby', 'mundera', 'kareli'))
is_brand = lambda r: r.get('group') == 'brand' or 'german' in r['keyword'] or 'adnan' in r['keyword'] or r['cluster_id'].startswith('CL-BRAND')
write_csv('LOCAL_KEYWORD_CLUSTER.csv', [r for r in allkw if is_local(r) and not is_brand(r)], LT_COLS)
write_csv('BRANDED_KEYWORD_CLUSTER.csv', [r for r in allkw if is_brand(r)], LT_COLS)
dev = lambda s: bool(re.search('[ऀ-ॿ]', s))
HL = re.compile(r'\b(kya|kaise|ke|ki|ka|mein|me|hai|hain|kare|karein|lein|chahiye|dawa|ilaj|lakshan|bimari|baal|kab|kyu|kyon|wala|wali|se|aur|nahi)\b')
write_csv('HINDI_KEYWORD_CLUSTER.csv', [r for r in allkw if dev(r['keyword'])], LT_COLS)
write_csv('HINGLISH_KEYWORD_CLUSTER.csv', [r for r in allkw if not dev(r['keyword']) and HL.search(r['keyword'])], LT_COLS)
write_csv('ENGLISH_KEYWORD_CLUSTER.csv', [r for r in allkw if not dev(r['keyword']) and not HL.search(r['keyword'])], LT_COLS)

# ---------- internal links ----------
cond_slugs = [d['slug'] for d in IDX['diseases']]
links = []
by_cond = defaultdict(list)
for b in IDX['blog']:
    for c in b['rel'] or []:
        by_cond[c].append(b['slug'])
live = {r['url'] for r in rows if r['status_key'] == 'live-sitemap'}
anchor = {r['url']: r['proposed_title'].split(':')[0].split('|')[0].split('?')[0].strip() for r in rows}
for b in IDX['blog']:
    src = '/blog/' + b['slug']
    if src not in live: continue
    for c in (b['rel'] or [])[:1]:
        tgt = '/' + c
        if tgt in live: links.append(dict(source_url=src, target_url=tgt, anchor_text=anchor.get(tgt, ''), reason='Blog answers a question inside this condition cluster; point readers to the hub', priority='High'))
for c in cond_slugs:
    src = '/' + c
    if src not in live: continue
    for s in by_cond.get(c, [])[:3]:
        tgt = '/blog/' + s
        if tgt in live: links.append(dict(source_url=src, target_url=tgt, anchor_text=anchor.get(tgt, ''), reason='Hub links down to its most specific question posts', priority='Medium'))
MANUAL = [
 ('/', '/clinic-locations', 'Clinic locations and directions', 'Homepage should send local searchers to verified addresses', 'High'),
 ('/', '/about', 'About Dr. Adnan Ahmad', 'Doctor entity; supports "Dr Adnan Ahmad" searches', 'High'),
 ('/', '/consultation-checklist', 'First visit checklist', 'Helps first-time visitors prepare', 'Medium'),
 ('/about', '/clinic-locations', 'Where the doctor sees patients', 'Connect doctor entity to places', 'High'),
 ('/contact', '/clinic-locations', 'Addresses and directions', 'Contact vs locations: contact = how to reach, locations = where to go', 'High'),
 ('/clinic-locations', '/contact', 'Call or WhatsApp the clinic', 'Reverse link; avoids the two pages competing', 'High'),
 ('/blog/kya-homeopathy-effective-hai', '/blog/is-homeopathy-effective', 'Is homeopathy effective? (English)', 'Same question in English; avoid overlap', 'High'),
 ('/blog/homeopathy-vs-allopathy-difference', '/blog/homeopathy-vs-allopathy-vs-ayurveda', 'Homeopathy vs allopathy vs Ayurveda', 'Hinglish vs English comparison pages', 'Medium'),
 ('/blog/homeopathy-meaning', '/blog/what-is-homeopathy', 'What is homeopathy?', '"Meaning" page = word meaning; "what is" page = full guide', 'High'),
 ('/blog/what-is-homeopathy', '/blog/homeopathy-kya-hai', 'होम्योपैथी क्या है? (हिंदी)', 'English to Hindi equivalent', 'Medium'),
 ('/blog/can-homeopathy-cure-arthritis', '/joint-pain-arthritis-homeopathy-treatment', 'Joint pain and arthritis guide', 'Question post supports the condition hub', 'High'),
 ('/blog/hair-fall-naturally-best-treatment', '/hair-fall-homeopathy-treatment-allahabad', 'Hair fall causes and tests', 'Natural-care post supports the hair fall hub', 'High'),
 ('/blog/does-homeopathy-work-for-hair-regrowth', '/hair-fall-homeopathy-treatment-allahabad', 'Hair fall guide', 'Keep hub as owner of "hair fall homeopathy"', 'High'),
 ('/blog/internal-and-external-piles-difference', '/piles-treatment-homeopathy-allahabad', 'Piles signs and care', 'Hub is owner of "piles treatment"', 'High'),
 ('/blog/what-happens-in-homeopathy-treatment', '/consultation', 'Book a consultation', 'First-visit post leads to booking', 'High'),
 ('/blog/what-happens-in-homeopathy-treatment', '/consultation-checklist', 'What to bring checklist', 'Preparation', 'Medium'),
]
for s, t, a, r, p in MANUAL:
    links.append(dict(source_url=s, target_url=t, anchor_text=a, reason=r, priority=p))
write_csv('INTERNAL_LINK_RECOMMENDATIONS.csv', links, ['source_url', 'target_url', 'anchor_text', 'reason', 'priority'])

json.dump(rows, open('/tmp/seo_rows.json', 'w'), ensure_ascii=False)  # scratch copy for ad-hoc checks
clusters = {r['cluster_id'] for r in allkw}
print(f"rows={len(rows)} changed_titles={sum(r['proposed_title'] != r['current_title'] for r in rows)} "
      f"changed_desc={sum(r['proposed_description'] != r['current_description'] for r in rows)} keywords={len(allkw)} clusters={len(clusters)} links={len(links)}")
bad = [(r['url'], r['proposed_title_length'], r['proposed_description_length']) for r in rows
       if not (RULES['title']['min'] <= r['proposed_title_length'] <= RULES['title']['max'] and RULES['description']['min'] <= r['proposed_description_length'] <= RULES['description']['max'])]
print('out of range:', bad)
