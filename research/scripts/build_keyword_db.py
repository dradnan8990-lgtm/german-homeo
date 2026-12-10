"""Build keyword CSVs from collected autocomplete evidence.

Inputs : research/raw/autocomplete_*.json  (real Google/YouTube suggestions, gl=in)
Outputs: seo/KEYWORD_MASTER.csv, ENGLISH/HINDI/HINGLISH_KEYWORD_DATABASE.csv,
         LOCAL_KEYWORD_MAP.csv, BRANDED_KEYWORD_MAP.csv, LONG_TAIL_KEYWORD_DATABASE.csv,
         KEYWORD_CLUSTERS.csv

Rules: search_volume / cpc / competition / rank are "Not verified" — autocomplete proves a
phrase is searched, not how often. Keywords are kept only if relevant to the clinic's topics.
Usage: python research/scripts/build_keyword_db.py
"""
import csv
import glob
import json
import re
from collections import OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "seo"
OUT.mkdir(exist_ok=True)
NV = "Not verified"

raw_file = sorted(glob.glob(str(ROOT / "research/raw/autocomplete_*.json")))[-1]
raw = json.loads(Path(raw_file).read_text(encoding="utf-8"))
RESEARCH_DATE = raw[0]["date"]

DEVANAGARI = re.compile(r"[ऀ-ॿ]")
HINGLISH_WORDS = re.compile(r"\b(kya|hai|hota|hoti|ka|ki|ke|me|mein|kaise|kitne|din|dawa|dawai|ilaj|ilaaj|lakshan|kyu|kyon|jhadte|bawasir|pathri|khujli|parhez|nuksan|fayde|tarika|chahiye|wala|wale|karein|karna|baal|kab|kaun|sahi|doctor ko|ke liye|se)\b")

LOCALITIES = ["dhoomanganj", "kareli", "mundera", "kandhaipur", "ponghat", "16 market", "civil lines", "katra", "jhunsi",
              "naini", "phaphamau", "chowk", "teliyarganj", "rajapur", "georgetown", "allahpur", "tagore town",
              "lukerganj", "mumfordganj", "sulem sarai", "preetam nagar", "kalyani devi", "bamrauli", "attarsuiya"]
CITY = re.compile(r"\b(allahabad|prayagraj|prayag|इलाहाबाद|प्रयागराज)\b")
BRAND = re.compile(r"german\s*homo?eo|adnan ahmad")
NEAR_ME = re.compile(r"near me|nearby|close to me")

CONDITIONS = OrderedDict([
    ("hair fall", ["hair fall", "hair loss", "baal", "balo", "hairfall", "बाल"]),
    ("alopecia areata", ["alopecia"]),
    ("dandruff", ["dandruff", "rusi"]),
    ("acne", ["acne", "pimple", "muhase", "मुहांसे"]),
    ("eczema", ["eczema", "khujli", "itching", "खुजली"]),
    ("psoriasis", ["psoriasis"]),
    ("vitiligo", ["vitiligo", "leucoderma", "safed daag"]),
    ("warts", ["wart", "masse", "mussa"]),
    ("piles", ["piles", "bawasir", "hemorrhoid", "बवासीर"]),
    ("fissure", ["fissure"]),
    ("fistula", ["fistula", "bhagandar"]),
    ("kidney stone", ["kidney stone", "pathri", "पथरी", "gallstone"]),
    ("pcos", ["pcos", "pcod"]),
    ("thyroid", ["thyroid"]),
    ("migraine", ["migraine", "headache", "sir dard", "सिरदर्द"]),
    ("sinusitis", ["sinus"]),
    ("tonsillitis", ["tonsil"]),
    ("allergy", ["allergy", "allergic"]),
    ("asthma", ["asthma", "dama"]),
    ("acidity", ["acidity", "gas", "gerd", "acid reflux"]),
    ("ibs", ["ibs", "irritable bowel"]),
    ("constipation", ["constipation", "kabz"]),
    ("joint pain", ["joint pain", "knee pain", "jodo", "back pain"]),
    ("arthritis", ["arthritis", "gathiya"]),
    ("sciatica", ["sciatica"]),
    ("cervical spondylosis", ["cervical", "spondylosis"]),
    ("uric acid", ["uric acid", "gout"]),
    ("anxiety", ["anxiety", "stress", "depression", "ghabrahat"]),
    ("insomnia", ["insomnia", "sleep", "neend"]),
    ("leucorrhoea", ["leucorrhoea", "leukorrhea", "white discharge"]),
    ("irregular periods", ["irregular period", "periods", "menstrual"]),
    ("fatty liver", ["fatty liver", "liver"]),
    ("urine infection", ["urine infection", "uti", "urinary"]),
    ("diabetes", ["diabetes", "sugar", "मधुमेह"]),
    ("blood pressure", ["blood pressure", "bp"]),
    ("obesity", ["obesity", "weight loss", "weight gain", "motapa"]),
    ("cough cold", ["cough", "cold", "khansi", "sardi"]),
    ("adenoids", ["adenoid"]),
])
SERIOUS = {"kidney stone", "thyroid", "diabetes", "blood pressure", "asthma", "fatty liver", "anxiety", "pcos"}

RELEVANT = re.compile(r"homo?eo|होम्यो|doctor|clinic|dr\b|डॉक्टर|consult|appointment|allahabad|prayagraj|"
                      + "|".join(re.escape(k) for v in CONDITIONS.values() for k in v)
                      + r"|lakshan|ilaj|ilaaj|symptom|kyu|cause|treatment|medicine|dawa|दवा")
EXCLUDE = re.compile(r"karachi|lahore|pakistan|vadodara|karelibaug|kanpur|patna|nagaon|dharmapuri|delhi|mumbai|kolkata|"
                     r"bangalore|hyderabad|chennai|pune|lucknow|varanasi|jaipur|software|college|course|job|vacancy|salary|"
                     r"richest|urdu|bd\b|bangladesh|electro|pharmacy|book pdf|materia|repertory|kent|boericke|admission|neet|"
                     r"bhms fees|bhms course|mbbs|ayurvedic|unani|for dogs|for cats|for pets")


def lang_of(k):
    if DEVANAGARI.search(k):
        return "hi", "Devanagari"
    if HINGLISH_WORDS.search(k):
        return "hi-Latn", "Latin"
    return "en", "Latin"


def condition_of(k):
    for c, keys in CONDITIONS.items():
        if any(x in k for x in keys):
            return c
    return ""


def locality_of(k):
    for l in LOCALITIES:
        if l in k:
            return l
    return ""


def normalize(k):
    n = k.lower()
    n = re.sub(r"homoeo", "homeo", n)
    n = re.sub(r"homeopathic", "homeopathy", n)
    n = n.replace("allahabad", "prayagraj").replace("dr.", "dr").replace("doctors", "doctor").replace("clinics", "clinic")
    n = re.sub(r"\b(in|me|mein|ka|ki|ke|the|a|for)\b", " ", n)
    return re.sub(r"\s+", " ", n).strip()


def classify(k):
    """Return (intent, funnel, modifier, question_type, service)."""
    lang, _ = lang_of(k)
    cond = condition_of(k)
    q = ""
    for qt in ["what is", "kya hai", "kya hoti", "how", "kaise", "why", "kyu", "kyon", "when", "kab", "which", "kaun", "is ", "can ", "does ", "side effect", "nuksan", "vs", "difference"]:
        if qt in k:
            q = qt.strip()
            break
    mod = ""
    for m in ["best", "top 10", "top", "famous", "good", "near me", "fees", "fee", "charges", "cost", "price", "contact", "number", "phone",
              "address", "timing", "review", "appointment", "online", "consultation", "side effect", "vs", "kya hai", "lakshan", "symptom"]:
        if m in k:
            mod = m
            break
    service = "homeopathy consultation" if re.search(r"homo?eo|होम्यो", k) else ""
    if BRAND.search(k):
        return "Brand navigational", "Doctor/clinic selection", mod, q, service
    if re.search(r"contact|number|phone|address|timing|location|direction", k):
        return "Contact navigational", "Appointment intent", mod, q, service
    if re.search(r"appointment|book", k):
        return "Appointment transactional", "Appointment intent", mod, q, service
    if re.search(r"fee|fees|charge|cost|price|kharcha", k):
        return "Cost and affordability", "Option evaluation", mod, q, service
    if (CITY.search(k) or locality_of(k) or NEAR_ME.search(k)) and re.search(r"doctor|clinic|homo?eo|hospital|डॉक्टर", k):
        if re.search(r"best|top|famous|good|recommended", k):
            return "Doctor comparison", "Doctor/clinic selection", mod, q, service
        return "Local transactional", "Doctor/clinic selection", mod, q, service
    if re.search(r"side effect|safe|evidence|effective|placebo|nuksan|scientific|real or fake|works", k):
        return "Evidence and safety research", "Option evaluation", mod, q, service
    if re.search(r"vs|difference|ya allopathy|or allopathy|together|saath", k):
        return "Treatment research", "Option evaluation", mod, q, service
    if re.search(r"consultation|first visit|kya puchte|questions", k):
        return "Consultation preparation", "Appointment intent", mod, q, service
    if re.search(r"lakshan|symptom|kyu|kyon|cause|why|reason|karan", k):
        return "Symptom informational", "Problem understanding", mod, q, service
    if cond:
        if lang == "hi":
            return "Hindi educational", "Problem understanding", mod, q, service
        if lang == "hi-Latn":
            return "Hinglish educational", "Problem understanding", mod, q, service
        return "Treatment research" if service else "Condition informational", "Option evaluation" if service else "Problem understanding", mod, q, service
    if lang == "hi":
        return "Hindi educational", "Awareness", mod, q, service
    if lang == "hi-Latn":
        return "Hinglish educational", "Awareness", mod, q, service
    if q:
        return "AI conversational question", "Awareness", mod, q, service
    return "Condition informational", "Awareness", mod, q, service


# ---- cluster rules: (cluster_id, name, target_url, predicate) evaluated in order
def cluster_of(k, intent, cond):
    loc = locality_of(k)
    if BRAND.search(k):
        if "adnan" in k:
            return "CL-BRAND-02", "Dr Adnan Ahmad (doctor entity)", "/about"
        return "CL-BRAND-01", "German Homoeopathic Clinic (brand)", "/"
    if loc in ("dhoomanganj", "kandhaipur"):
        return "CL-LOC-10", "Dhoomanganj / Kandhaipur Mod branch", "/clinic-locations#dhoomanganj"
    if loc in ("mundera", "ponghat"):
        return "CL-LOC-11", "Mundera / Ponghat Pul branch", "/clinic-locations#mundera"
    if loc in ("kareli", "16 market"):
        return "CL-LOC-12", "Kareli / 16 Market branch", "/clinic-locations#kareli"
    if loc:
        return "CL-LOC-20", "Other Prayagraj localities (no branch — do not create pages)", "/clinic-locations"
    if intent in ("Local transactional", "Doctor comparison") and not cond:
        return "CL-LOC-01", "Homeopathic doctor / clinic in Prayagraj (Allahabad)", "/"
    if intent in ("Contact navigational", "Appointment transactional"):
        return "CL-CON-04", "Appointment and contact", "/contact"
    if intent == "Cost and affordability":
        return "CL-CON-05", "Consultation fees and costs", "/consultation"
    if cond:
        cid = "CL-COND-" + re.sub(r"[^a-z]", "", cond)[:12].upper()
        return cid, f"Condition: {cond}", ""
    if re.search(r"kya hai|what is|meaning|क्या है", k):
        return "CL-EDU-01", "What is homeopathy", "/guides/what-is-homeopathy"
    if intent == "Evidence and safety research":
        return "CL-EDU-02", "Homeopathy evidence, safety, side effects", "/guides/homeopathy-evidence-and-limitations"
    if re.search(r"allopathy|together|saath|vs", k):
        return "CL-EDU-03", "Homeopathy with/vs conventional medicine", "/guides/homeopathy-with-prescribed-medicines"
    if re.search(r"consultation|first|questions|choose|kaise chune", k):
        return "CL-CON-01", "First consultation / choosing a doctor", "/guides/first-homeopathy-consultation"
    if re.search(r"diet|parhez|khana|coffee|onion|garlic|pyaz|lahsun", k):
        return "CL-EDU-04", "Homeopathy medicine use, diet restrictions", ""
    if re.search(r"medicine|dawa|dawai|tablet|drops|kaise khaye|tarika", k):
        return "CL-EDU-05", "How to take homeopathic medicine", ""
    if re.search(r"child|baby|bacch|pregnan", k):
        return "CL-EDU-06", "Homeopathy for children / pregnancy (safety)", ""
    return "CL-EDU-99", "General homeopathy questions (review)", ""


COND_URL = {
    "hair fall": "/hair-fall-homeopathy-treatment-allahabad", "alopecia areata": "/alopecia-areata-homeopathy-treatment",
    "dandruff": "/dandruff-homeopathy-treatment", "acne": "/acne-homeopathy-treatment",
    "eczema": "/skin-disease-eczema-psoriasis-homeopathy-treatment", "psoriasis": "/skin-disease-eczema-psoriasis-homeopathy-treatment",
    "piles": "/piles-treatment-homeopathy-allahabad", "fissure": "/fissure-fistula-homeopathy-treatment", "fistula": "/fissure-fistula-homeopathy-treatment",
    "kidney stone": "/kidney-stone-homeopathy-treatment", "pcos": "/pcos-thyroid-homeopathy-treatment", "thyroid": "/pcos-thyroid-homeopathy-treatment",
    "migraine": "/migraine-headache-homeopathy-treatment", "sinusitis": "/sinus-homeopathy-treatment", "allergy": "/asthma-allergy-homeopathy-treatment",
    "asthma": "/asthma-allergy-homeopathy-treatment", "acidity": "/digestive-issues-homeopathy-treatment", "ibs": "/digestive-issues-homeopathy-treatment",
    "constipation": "/digestive-issues-homeopathy-treatment", "joint pain": "/joint-pain-arthritis-homeopathy-treatment",
    "arthritis": "/joint-pain-arthritis-homeopathy-treatment", "anxiety": "/depression-anxiety-homeopathy-treatment",
    "fatty liver": "/liver-issues-homeopathy-treatment", "urine infection": "/urinary-problems-homeopathy-treatment",
    "diabetes": "/diabetes-support-homeopathy-treatment", "obesity": "/weight-management-homeopathy-treatment",
    "tonsillitis": "/child-diseases-homeopathy-treatment", "adenoids": "/child-diseases-homeopathy-treatment",
    "cough cold": "/child-diseases-homeopathy-treatment",
}

rows = OrderedDict()
for rec in raw:
    for sug in rec["suggestions"]:
        k = sug.strip().lower()
        if not k or EXCLUDE.search(k) or not RELEVANT.search(k):
            continue
        if k in rows:
            if rec["source"] not in rows[k]["source"]:
                rows[k]["source"] += ";" + rec["source"]
            continue
        lang, script = lang_of(k)
        cond = condition_of(k)
        intent, funnel, mod, q, service = classify(k)
        cid, cname, target = cluster_of(k, intent, cond)
        if not target and cond:
            target = COND_URL.get(cond, "PLANNED: /conditions/" + re.sub(r"\s+", "-", cond))
        loc = locality_of(k)
        priority = 1 if intent in ("Brand navigational", "Local transactional", "Doctor comparison", "Appointment transactional", "Contact navigational") and (CITY.search(k) or BRAND.search(k) or loc) else \
            2 if intent in ("Consultation preparation", "Cost and affordability", "Evidence and safety research") or (cond and CITY.search(k)) else 3
        if cond in SERIOUS:
            priority = max(priority, 3)
        rows[k] = {
            "keyword": k,
            "normalized_keyword": normalize(k),
            "language": lang,
            "script": script,
            "spelling_variant": "homoeo" if "homoeo" in k else ("allahabad" if "allahabad" in k else ""),
            "city": "Prayagraj" if CITY.search(k) else "",
            "locality": loc,
            "condition": cond,
            "service": service,
            "brand_entity": "German Homoeopathic Clinic" if re.search(r"german\s*homo?eo", k) else "",
            "doctor_entity": "Dr Adnan Ahmad" if "adnan" in k else "",
            "intent": intent,
            "funnel_stage": funnel,
            "modifier": mod,
            "question_type": q,
            "source": rec["source"],
            "source_url": "https://suggestqueries.google.com/complete/search?client=firefox&gl=in&q=" + rec["seed"].replace(" ", "+"),
            "research_date": RESEARCH_DATE,
            "search_volume": NV,
            "volume_source": "None (Keyword Planner not connected)",
            "cpc": NV,
            "competition": NV,
            "ranking_difficulty": NV,
            "current_rank": NV,
            "impressions": NV,
            "clicks": NV,
            "ctr": NV,
            "target_url": target,
            "primary_or_secondary": "",
            "cluster_id": cid,
            "cluster_name": cname,
            "priority_score": priority,
            "content_status": "existing page" if target and not target.startswith("PLANNED") else "planned",
            "verification_status": "Autocomplete-observed (phrase exists); volume unverified",
            "notes": "SERIOUS condition: education + referral framing only, no treatment claims" if cond in SERIOUS else "",
            "seed_query": rec["seed"],
        }

# brief-supplied seeds with no autocomplete evidence -> research hypotheses
hyp = [l.strip().lower() for l in (ROOT / "research/scripts/seeds.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
for k in hyp:
    if k in rows:
        continue
    lang, script = lang_of(k)
    cond = condition_of(k)
    intent, funnel, mod, q, service = classify(k)
    cid, cname, target = cluster_of(k, intent, cond)
    if not target and cond:
        target = COND_URL.get(cond, "PLANNED: /conditions/" + re.sub(r"\s+", "-", cond))
    rows[k] = {**next(iter(rows.values())), **{
        "keyword": k, "normalized_keyword": normalize(k), "language": lang, "script": script,
        "spelling_variant": "homoeo" if "homoeo" in k else "", "city": "Prayagraj" if CITY.search(k) else "",
        "locality": locality_of(k), "condition": cond, "service": service,
        "brand_entity": "German Homoeopathic Clinic" if re.search(r"german\s*homo?eo", k) else "",
        "doctor_entity": "Dr Adnan Ahmad" if "adnan" in k else "", "intent": intent, "funnel_stage": funnel,
        "modifier": mod, "question_type": q, "source": "brief_seed (no autocomplete suggestion returned)",
        "source_url": "", "target_url": target, "cluster_id": cid, "cluster_name": cname, "priority_score": 3,
        "content_status": "hypothesis", "verification_status": "RESEARCH HYPOTHESIS — no evidence of demand yet",
        "notes": "Validate with Keyword Planner / Search Console before creating content", "seed_query": k}}

# primary keyword per cluster = shortest English/Hinglish keyword with city or the cluster's core phrase
by_cluster = OrderedDict()
for r in rows.values():
    by_cluster.setdefault(r["cluster_id"], []).append(r)
for cid, items in by_cluster.items():
    observed = [i for i in items if "HYPOTHESIS" not in i["verification_status"]] or items
    primary = sorted(observed, key=lambda r: (r["priority_score"], len(r["keyword"])))[0]
    for i in items:
        i["primary_or_secondary"] = "primary" if i is primary else "secondary"

FIELDS = ["keyword_id", "keyword", "normalized_keyword", "language", "script", "spelling_variant", "city", "locality", "condition",
          "service", "brand_entity", "doctor_entity", "intent", "funnel_stage", "modifier", "question_type", "source", "source_url",
          "research_date", "search_volume", "volume_source", "cpc", "competition", "ranking_difficulty", "current_rank",
          "impressions", "clicks", "ctr", "target_url", "primary_or_secondary", "cluster_id", "priority_score", "content_status",
          "verification_status", "notes"]

all_rows = list(rows.values())
for n, r in enumerate(all_rows, 1):
    r["keyword_id"] = f"KW-{n:05d}"


def write(name, data, fields=FIELDS):
    with open(OUT / name, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        w.writerows(data)
    print(f"{name}: {len(data)} rows")


write("KEYWORD_MASTER.csv", all_rows)
write("ENGLISH_KEYWORD_DATABASE.csv", [r for r in all_rows if r["language"] == "en"])
write("HINDI_KEYWORD_DATABASE.csv", [r for r in all_rows if r["language"] == "hi"])
write("HINGLISH_KEYWORD_DATABASE.csv", [r for r in all_rows if r["language"] == "hi-Latn"])
write("LOCAL_KEYWORD_MAP.csv", [r for r in all_rows if r["city"] or r["locality"] or NEAR_ME.search(r["keyword"])])
write("BRANDED_KEYWORD_MAP.csv", [r for r in all_rows if r["brand_entity"] or r["doctor_entity"]])
write("LONG_TAIL_KEYWORD_DATABASE.csv", [r for r in all_rows if len(r["keyword"].split()) >= 4])

clusters = []
for cid, items in by_cluster.items():
    prim = next(i for i in items if i["primary_or_secondary"] == "primary")
    langs = sorted({i["language"] for i in items})
    clusters.append({
        "cluster_id": cid,
        "cluster_name": items[0]["cluster_name"],
        "primary_keyword": prim["keyword"],
        "canonical_owner_url": prim["target_url"] or "UNASSIGNED — decide in CONTENT_INVENTORY_200",
        "keyword_count": len(items),
        "observed_count": sum(1 for i in items if "HYPOTHESIS" not in i["verification_status"]),
        "hypothesis_count": sum(1 for i in items if "HYPOTHESIS" in i["verification_status"]),
        "languages": "|".join(langs),
        "main_intent": max({i["intent"] for i in items}, key=lambda x: sum(1 for i in items if i["intent"] == x)),
        "secondary_keywords": " | ".join([i["keyword"] for i in items if i is not prim][:12]),
        "questions": " | ".join(i["keyword"] for i in items if i["question_type"])[:400],
        "conversion_action": "Call / WhatsApp / appointment form" if cid.startswith(("CL-LOC", "CL-BRAND", "CL-CON")) else "Read guide -> consultation guide -> contact",
        "volume_status": NV,
    })
write("KEYWORD_CLUSTERS.csv", clusters, list(clusters[0].keys()))
