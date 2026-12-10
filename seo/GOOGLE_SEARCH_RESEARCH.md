# Google Search Research

Research date: 2026-12-10 · Geography: India (gl=in), local focus Prayagraj/Allahabad
Raw evidence: `research/raw/autocomplete_2026-12-10.json` · Script: `research/scripts/collect_autocomplete.py`

## Method

1. ~150 seed phrases from the brief (local, branded, learning, Hindi, Hinglish, conditions, symptoms) in `research/scripts/seeds.txt`.
2. Each seed queried against Google web autocomplete and YouTube autocomplete (public suggest endpoint, `gl=in`), plus alphabet expansion (a–y) for 5 core seeds. 367 requests, 0 errors.
3. Suggestions filtered for relevance (removed other cities/countries, courses, jobs, software, unrelated people) and classified by intent, language, condition, locality and cluster (`build_keyword_db.py`).
4. Seeds that returned **no** suggestion are kept as **research hypotheses**, not evidence.

**What autocomplete proves:** a phrase is searched often enough for Google to suggest it. **What it does not prove:** how often. Every `search_volume`, `cpc`, `competition`, `current_rank` value is "Not verified".

## Headline findings

| # | Finding | Evidence (autocomplete examples) | Implication |
|---|---|---|---|
| 1 | Both city names are searched; "Allahabad" is still very common | "homeopathy doctor allahabad", "best homeopathic doctor prayagraj", "बेस्ट होम्योपैथिक डॉक्टर इलाहाबाद" | One canonical page (`/`) owns both; mention both names naturally |
| 2 | "best" is the dominant quality modifier; "top 10" appears once | "best homeopathic doctor in allahabad", "top 10 homeopathic doctors in allahabad" | Same intent → no separate "top 3/5/10" pages. A decision guide answers it honestly |
| 3 | Locality demand exists mostly for **Civil Lines, Katra, Naini** — not the clinic's branch areas | "homeopathy doctor in civil lines prayagraj", "homeopathic doctor in katra prayagraj", "best homeopathic doctor naini allahabad" | Do **not** create pages for localities without a branch (doorway risk). Branch areas (Dhoomanganj, Kareli, Mundera) only appear as place searches ("kandhaipur mod prayagraj", "16 market kareli allahabad") |
| 4 | Competitor brand names appear in local suggestions | "sai homeopathic clinic prayagraj", "mishra homeo clinic", "shubham homeo clinic", "dr batra homeopathy clinic allahabad", "saxena homeopathic clinic prayagraj reviews" | Branded local demand is real — building the clinic's own brand is a priority |
| 5 | **Brand collision**: "german homoeopathic clinic" suggestions point to clinics in other cities/countries | "german homeo clinic patna", "…nagaon", "vikram german homeo clinic agra", "german homeopathic clinic and research center kitchener", "german homeo centre prayagraj" | Always use "German Homoeopathic Clinic, Prayagraj" + doctor name; consistent NAP; GBP is essential |
| 6 | **Name collision**: "dr adnan ahmad" suggests a neurosurgeon, gastroenterologist, psychiatrist, etc. | "dr adnan ahmad neurosurgeon", "dr adnan ahmad gastroenterology" | Doctor entity must always carry "homeopath, Prayagraj"; Person schema with `worksFor` |
| 7 | Hindi (Devanagari) demand is educational and local | "होम्योपैथी क्या है", "होम्योपैथी कैसे काम करती है", "होम्योपैथिक डॉक्टर प्रयागराज", "होम्योपैथी दवा लेने का तरीका" | Build `/hi/` pages for what-is, how-to-take-medicine, local clinic |
| 8 | Hinglish demand: "kya hai", "kaise khaye", "parhez", symptom questions | "homeopathy kya hai in hindi", "pathri ke lakshan", "bawasir ke lakshan" | Hinglish guides for medicine-taking and diet myths; symptom pages with red flags |
| 9 | Condition × homeopathy demand is broad (skin, piles, digestive, joints, cold/cough, migraine) | 1,000+ condition-related suggestions | Existing condition URLs own these clusters; new condition pages only after medical review |
| 10 | Cost questions exist, mostly national | "homeopathy consultation fees", "homeopathy doctor fees in india", "dr batra homeopathy consultation fees" | Fees page only if the clinic verifies and chooses to publish fees |
| 11 | Evidence/safety questions are searched | "is homeopathy effective for migraine", "homeopathy side effects", "homeopathy vs allopathy" | Honest evidence pages are a trust differentiator |

## Research hypotheses (no autocomplete evidence yet)

57 brief seeds returned nothing, including: "homeopathic doctor dhoomanganj", "homeopathic doctor kareli", "homeopathic doctor mundera", "dr adnan ahmad homeopathy", "german homeopathic clinic prayagraj", "homeopathy appointment prayagraj", "homeopathy consultation allahabad". Full list: rows marked `RESEARCH HYPOTHESIS` in `KEYWORD_MASTER.csv`.

They are not worthless — low-volume phrases often have no suggestion — but they must be validated with Keyword Planner / Search Console before dedicated content is built.

## SERP observations (from web search, 2026-12-10)

Query "best homeopathic doctor in Prayagraj Allahabad clinic" returned mostly **directories**: DocIndia, ThreeBestRated, Medibuddy, Bajaj Finserv Health, Lybrate, Eka Care. Clinic websites were not prominent. A Bajaj Finserv Health profile lists "Dr. Adnan Ahmad … German homeopathic clinic … BHMS … 7 years … fees from ₹200" — this conflicts with the brief's "~12 years" (see FACT_VERIFICATION_CHECKLIST).

Not checked (needs a real browser session from Prayagraj): local pack composition, People Also Ask, AI Overviews, featured snippets. Record these in a dated SERP log when the owner or analyst runs them.

## Next research steps

1. Keyword Planner (Prayagraj, Hindi + English) for all `priority_score = 1` keywords.
2. Search Console 90-day export after verification → fill `impressions/clicks/ctr/current_rank`.
3. Manual SERP log for 20 priority queries from a Prayagraj location, incognito.
4. Collect anonymised enquiry wording from the clinic (with consent) to refine Hindi/Hinglish phrasing.
