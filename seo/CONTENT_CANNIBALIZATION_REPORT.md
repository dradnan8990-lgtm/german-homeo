# Content Cannibalisation Report

Each cluster has one canonical owner (see `KEYWORD_CLUSTERS.csv`). Below are the overlaps found and the decisions.

| # | Overlap | Pages | Decision | Status |
|---|---|---|---|---|
| 1 | Core local doctor intent | `/` vs planned "homeopathic-doctor-prayagraj", "homeopathy-clinic-allahabad" | `/` owns it. Variant pages **not created** (recorded as MERGED in inventory) | Done |
| 2 | Homeopathy vs allopathy | `/blog/homeopathy-vs-allopathy-difference` vs `/guides/homeopathy-with-prescribed-medicines` | Different angle: blog = differences; guide = taking both safely. When the guide is published, rewrite the blog to link to it and remove overlapping sections; consider 301 blog → guide if the blog adds nothing after review | Pending review |
| 3 | Myths & facts | `/blog/homeopathy-myths-facts` vs planned `/guides/homeopathy-myths-and-facts` | Do **not** build the guide; rewrite the existing blog post instead (keeps its URL) | Inventory note |
| 4 | Is homeopathy effective | `/blog/kya-homeopathy-effective-hai` vs `/guides/homeopathy-evidence-and-limitations` | Blog is Hinglish; guide is English. Rewrite blog with honest evidence, link both ways; keep separate (language experience differs) | Pending review |
| 5 | Eczema / psoriasis / skin | One legacy page covers eczema, psoriasis, urticaria | Keep as owner of skin cluster now; split only if Search Console shows distinct demand and reviewed content exists | Monitor |
| 6 | PCOS + thyroid combined | `/pcos-thyroid-homeopathy-treatment` | Two different conditions (thyroid is a "serious" topic). Noindexed now; later split into `/conditions/pcos` (education) and `/conditions/thyroid` (education + referral), 301 old URL to PCOS page | Planned |
| 7 | Piles vs fissure/fistula | Two legacy pages | Distinct conditions → keep separate, cross-link | OK |
| 8 | Hair fall vs alopecia areata | Two legacy pages | Distinct (diffuse loss vs autoimmune patches) → keep, cross-link | OK |
| 9 | Child health | `/child-diseases-homeopathy-treatment` (generic) vs planned specific child pages | Legacy page noindexed; replace with a child-health hub that links to specific reviewed pages | Planned |
| 10 | Choosing a doctor EN vs Hinglish | `/guides/how-to-choose-a-homeopathic-doctor` vs `/guides/homeopathy-doctor-kaise-chune` | Different language audiences; distinct wording. Cross-linked, no hreflang (Hinglish), both canonical to self | OK |
| 11 | Urgent care EN vs HI | `/guides/when-to-seek-urgent-medical-care` vs `/hi/turant-hospital-kab-jaayein` | Equivalent → `hreflang` en-IN / hi-IN when both published | Built |

## Rules going forward

1. Before writing, search `KEYWORD_MASTER.csv` for the primary keyword's cluster; if it has an owner, improve the owner instead.
2. One page = one primary intent.
3. Merge only after comparing content; 301 only when the old page adds nothing; update internal links in the same change.
4. No keyword-variant pages (spelling, best/top/top-10, Allahabad/Prayagraj).
