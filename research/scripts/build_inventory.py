"""Build CONTENT_INVENTORY_200.csv, URL_MAP_200.csv, INTERNAL_LINKING_MAP.csv, CONTENT_EXPANSION_1000.csv.

Every page is a distinct user need. Status reflects reality:
  live-existing      : page exists on the site today (legacy, may need medical rewrite)
  built-draft        : built in this branch, awaiting medical/language review (hidden in production)
  built-published    : built and live (non-medical policy pages)
  planned            : not built; needs research/sources/review
  blocked-verification: cannot be built until business facts are verified
Usage: python research/scripts/build_inventory.py
"""
import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "seo"

AUTH = "Clinic editorial team"
REV = "Dr Adnan Ahmad (after verification of registration)"
P = []  # pages


def add(group, url, title, pk, intent, funnel, ctype, lang="en", status="planned", cta="Contact the clinic",
        secondary="", pillar="", audience="Adults in Prayagraj looking for information or a homeopathic consultation",
        location="Prayagraj", evidence="Sources to collect", index="index after approval", priority=2, h1=None,
        cluster="", needs_review=True, links=""):
    P.append(dict(group=group, url=url, title=title, h1=h1 or title, primary_keyword=pk, secondary_keywords=secondary,
                  language=lang, intent=intent, funnel_stage=funnel, content_type=ctype, audience=audience,
                  location=location, cta=cta, pillar=pillar or group, status=status, evidence=evidence,
                  indexability=index, priority=priority, cluster=cluster,
                  author=AUTH, reviewer=REV if needs_review else "Clinic owner (factual check)", links=links))


# ---------------- 1. Main clinic, doctor and service pages (15)
G = "Clinic & doctor"
add(G, "/", "Homeopathic Doctor in Prayagraj (Allahabad) – Dr Adnan Ahmad, German Homoeopathic Clinic", "homeopathy doctor allahabad", "Local transactional", "Doctor/clinic selection", "clinic", status="live-existing (claims fixed)", cta="Call / WhatsApp / form", secondary="homeopathic doctor prayagraj | homeopathy clinic prayagraj | best homeopathic doctor allahabad", cluster="CL-LOC-01", priority=1, needs_review=False, index="index")
add(G, "/clinic", "About German Homoeopathic Clinic, Prayagraj", "german homoeopathic clinic", "Brand navigational", "Doctor/clinic selection", "clinic", status="blocked-verification", secondary="german homeopathic clinic prayagraj | german homeo clinic", cluster="CL-BRAND-01", priority=1, needs_review=False)
add(G, "/about", "Dr Adnan Ahmad – Homeopathic Doctor, Prayagraj", "dr adnan ahmad", "Brand navigational", "Doctor/clinic selection", "doctor", status="live-existing (claims fixed; credentials pending)", secondary="dr adnan ahmad homeopathy | dr adnan ahmad allahabad", cluster="CL-BRAND-02", priority=1, needs_review=False, index="index")
add(G, "/about/credentials", "Dr Adnan Ahmad – Qualification and Registration", "dr adnan ahmad bhms", "Brand navigational", "Doctor/clinic selection", "doctor", status="blocked-verification", cluster="CL-BRAND-02", needs_review=False)
add(G, "/guides/first-homeopathy-consultation", "Your First Homeopathy Consultation: What to Expect", "first homeopathy consultation", "Consultation preparation", "Appointment intent", "consultation-guide", status="built-draft", cluster="CL-CON-01", priority=1)
add(G, "/consultation", "Request an Appointment – German Homoeopathic Clinic", "homeopathy appointment prayagraj", "Appointment transactional", "Appointment intent", "appointment", status="live-existing (consent + attribution added)", cluster="CL-CON-04", priority=1, needs_review=False, index="index")
add(G, "/contact", "Contact German Homoeopathic Clinic, Prayagraj", "german homoeopathic clinic contact number", "Contact navigational", "Appointment intent", "clinic", status="live-existing (phone pending verification)", cluster="CL-CON-04", priority=1, needs_review=False, index="index")
add(G, "/clinic-timings", "Clinic Timings and Visit Information", "homeopathic clinic timing prayagraj", "Contact navigational", "Appointment intent", "clinic", status="blocked-verification", cluster="CL-CON-04", needs_review=False)
add(G, "/online-consultation", "Online Homeopathy Consultation – How It Works", "online homeopathy consultation", "Appointment transactional", "Appointment intent", "appointment", status="blocked-verification", secondary="homeopathic doctor online consultation", cluster="CL-CON-01", evidence="CCH/MoHFW telemedicine guidelines; confirm doctor offers it")
add(G, "/clinic-visit", "Visiting the Clinic: In-Person Consultation", "homeopathy clinic visit prayagraj", "Appointment transactional", "Appointment intent", "appointment", status="blocked-verification", cluster="CL-CON-04", needs_review=False)
add(G, "/guides/what-to-bring-to-your-appointment", "What to Bring to Your Appointment", "what to bring to doctor appointment", "Consultation preparation", "Appointment intent", "preparation-guide", status="built-draft", cluster="CL-CON-02")
add(G, "/consultation-fees", "Consultation Fees", "homeopathy consultation fees prayagraj", "Cost and affordability", "Option evaluation", "clinic", status="blocked-verification", secondary="homeopathy doctor fees | homeopathic consultation fees", cluster="CL-CON-05", needs_review=False, evidence="Owner must confirm fees and decide whether to publish")
add(G, "/faq", "Frequently Asked Questions – German Homoeopathic Clinic", "homeopathy clinic faq", "Consultation preparation", "Doctor/clinic selection", "faq", cluster="CL-CON-01")
add(G, "/policies/clinic-policies", "Clinic Policies, Privacy and Care Limitations", "clinic policies", "Trust", "Existing patient support", "policy", needs_review=False)
add(G, "/policies/medical-disclaimer", "Medical Disclaimer", "medical disclaimer", "Trust", "Doctor/clinic selection", "policy", status="built-published", needs_review=False, index="index")

# ---------------- 2. Local and verified branch pages (15)
G = "Local & branches"
add(G, "/clinic-locations", "Clinic Locations in Prayagraj (Allahabad)", "homeopathy clinic near me prayagraj", "Local transactional", "Doctor/clinic selection", "branch", status="built (noindex until a branch is verified)", cluster="CL-LOC-01", priority=1, needs_review=False, index="noindex until verified")
for bid, name, kw, cl in [("dhoomanganj", "Dhoomanganj (GR World, Kandhaipur Mod)", "homeopathy clinic dhoomanganj", "CL-LOC-10"),
                          ("mundera", "Mundera (Ponghat Pul, Singh Market)", "homeopathic doctor mundera", "CL-LOC-11"),
                          ("kareli", "Kareli (16 Market)", "homeopathic doctor kareli", "CL-LOC-12")]:
    add(G, f"/clinic-locations/{bid}", f"German Homoeopathic Clinic – {name}", kw, "Local transactional", "Appointment intent", "branch", status="blocked-verification", cluster=cl, priority=1, needs_review=False, evidence="Verified address, phone, hours, map pin, photos")
    add(G, f"/clinic-locations/{bid}/directions", f"How to Reach the {name.split(' (')[0]} Clinic", kw + " directions", "Contact navigational", "Appointment intent", "branch", status="blocked-verification", cluster=cl, needs_review=False, evidence="Real landmarks, route photos; merge into branch page if thin")
add(G, "/homeopathic-doctor-prayagraj", "Homeopathic Doctor in Prayagraj — merge into Home", "homeopathic doctor prayagraj", "Local transactional", "Doctor/clinic selection", "clinic", status="MERGED into / (do not create)", cluster="CL-LOC-01", needs_review=False, index="n/a")
add(G, "/homeopathy-clinic-allahabad", "Homeopathy Clinic Allahabad — merge into Home", "homeopathy clinic allahabad", "Local transactional", "Doctor/clinic selection", "clinic", status="MERGED into / (do not create)", cluster="CL-LOC-01", needs_review=False, index="n/a")
add(G, "/guides/allahabad-or-prayagraj", "Allahabad or Prayagraj? Finding Our Clinic", "allahabad prayagraj same", "Local transactional", "Awareness", "clinic", needs_review=False, cluster="CL-LOC-01", priority=3)
add(G, "/clinic-locations/compare", "Which Branch Is Nearest? Branch Guide", "german homoeopathic clinic branches", "Local transactional", "Appointment intent", "branch", status="blocked-verification", cluster="CL-BRAND-01", needs_review=False)
add(G, "/guides/how-to-reach-the-clinic", "How to Reach the Clinic by Road, Rail and Bus", "how to reach clinic prayagraj", "Contact navigational", "Appointment intent", "branch", status="blocked-verification", needs_review=False)
add(G, "/guides/how-to-choose-a-homeopathic-doctor", "How to Choose a Homeopathic Doctor in Prayagraj", "how to choose homeopathic doctor", "Doctor comparison", "Doctor/clinic selection", "comparison", status="built-draft", secondary="best homeopathic doctor prayagraj | top 10 homeopathic doctors in allahabad", cluster="CL-LOC-03", priority=1)
add(G, "/clinic-locations/accessibility", "Parking, Accessibility and Nearby Landmarks", "clinic parking accessibility prayagraj", "Contact navigational", "Appointment intent", "branch", status="blocked-verification", needs_review=False, evidence="On-site check of each branch")
add(G, "/clinic-locations/photos", "Clinic Photos and Facilities", "german homoeopathic clinic photos", "Brand navigational", "Doctor/clinic selection", "branch", status="blocked-verification", cluster="CL-BRAND-01", needs_review=False, evidence="Real photos owned by clinic (autocomplete shows 'german homoeopathic clinic photos')")

# ---------------- 3. Homeopathy education & evidence (20)
G = "Education & evidence"
edu = [
    ("/guides/what-is-homeopathy", "What Is Homeopathy?", "what is homeopathy", "built-draft", "CL-EDU-01"),
    ("/guides/homeopathy-or-homoeopathy", "Homeopathy or Homoeopathy? Spelling and Meaning", "homoeopathy meaning", "planned", "CL-EDU-01"),
    ("/guides/how-a-homeopathy-consultation-works", "How a Homeopathic Consultation Is Conducted", "homeopathy consultation process", "planned", "CL-CON-01"),
    ("/guides/what-a-homeopathic-doctor-asks", "What Questions Does a Homeopathic Doctor Ask?", "what does homeopathic doctor ask", "planned", "CL-CON-01"),
    ("/guides/individualised-consultation", "What Is an Individualised Consultation?", "individualised homeopathy", "planned", "CL-EDU-01"),
    ("/guides/homeopathy-vs-conventional-medicine", "Homeopathy vs Conventional Medicine: Key Differences", "homeopathy vs allopathy", "planned", "CL-EDU-03"),
    ("/guides/homeopathy-evidence-and-limitations", "Homeopathy: Evidence and Limitations", "homeopathy evidence", "built-draft", "CL-EDU-02"),
    ("/guides/homeopathy-safety-and-medicine-quality", "Homeopathy Safety and Medicine Quality", "homeopathy side effects", "planned", "CL-EDU-02"),
    ("/guides/homeopathy-with-prescribed-medicines", "Homeopathy With Prescribed Medicines", "homeopathy with allopathy together", "built-draft", "CL-EDU-03"),
    ("/guides/homeopathy-is-not-emergency-care", "Can Homeopathy Replace Emergency Treatment? (No)", "homeopathy emergency", "planned", "CL-EDU-02"),
    ("/guides/discussing-complementary-care", "How to Discuss Complementary Care With Your Doctor", "tell doctor about homeopathy", "planned", "CL-EDU-03"),
    ("/guides/questions-before-any-treatment", "Questions to Ask Before Starting Any Treatment", "questions to ask before treatment", "planned", "CL-CON-01"),
    ("/guides/how-to-evaluate-health-claims", "How to Spot Misleading Health Claims", "how to evaluate medical claims", "planned", "CL-EDU-02"),
    ("/guides/homeopathy-myths-and-facts", "Homeopathy Myths and Facts", "homeopathy myths", "planned", "CL-EDU-02"),
    ("/guides/understanding-clinical-evidence", "Understanding Clinical Evidence in Simple Words", "what is clinical evidence", "planned", "CL-EDU-02"),
    ("/guides/placebo-effect", "What Is the Placebo Effect?", "homeopathy placebo", "planned", "CL-EDU-02"),
    ("/guides/symptom-diary", "How to Keep a Symptom Diary", "symptom diary", "built-draft", "CL-CON-03"),
    ("/guides/when-to-see-a-medical-doctor", "When to Get a Conventional Medical Assessment", "when to see a doctor", "planned", "CL-SYM-01"),
    ("/guides/how-to-take-homeopathic-medicine", "How Homeopathic Medicines Are Usually Taken", "homeopathy medicine kaise khaye", "planned", "CL-EDU-05"),
    ("/guides/homeopathy-diet-restrictions", "Do You Need to Avoid Coffee, Onion or Garlic? Diet Questions", "homeopathy diet restrictions", "planned", "CL-EDU-04"),
]
for u, t, k, st, cl in edu:
    add(G, u, t, k, "Evidence and safety research" if "evidence" in u or "safety" in u or "myth" in u or "placebo" in u else "Treatment research", "Option evaluation", "evidence", status=st, cluster=cl, evidence="NHMRC 2015, NHS, NCCIH, NCH" if st == "built-draft" else "Sources to collect", priority=1 if st == "built-draft" else 2)

# ---------------- 4. Condition education pages (70)
G = "Conditions"
existing = {
    "hair fall": "/hair-fall-homeopathy-treatment-allahabad", "piles": "/piles-treatment-homeopathy-allahabad",
    "eczema and psoriasis": "/skin-disease-eczema-psoriasis-homeopathy-treatment", "kidney stone": "/kidney-stone-homeopathy-treatment",
    "pcos and thyroid": "/pcos-thyroid-homeopathy-treatment", "dandruff": "/dandruff-homeopathy-treatment", "acne": "/acne-homeopathy-treatment",
    "migraine": "/migraine-headache-homeopathy-treatment", "diabetes": "/diabetes-support-homeopathy-treatment",
    "asthma and allergy": "/asthma-allergy-homeopathy-treatment", "joint pain and arthritis": "/joint-pain-arthritis-homeopathy-treatment",
    "gas, acidity and ibs": "/digestive-issues-homeopathy-treatment", "depression and anxiety": "/depression-anxiety-homeopathy-treatment",
    "weight concerns": "/weight-management-homeopathy-treatment", "urinary problems": "/urinary-problems-homeopathy-treatment",
    "liver health": "/liver-issues-homeopathy-treatment", "sinusitis": "/sinus-homeopathy-treatment", "child health": "/child-diseases-homeopathy-treatment",
    "sexual health": "/sexual-health-homeopathy-treatment", "fissure and fistula": "/fissure-fistula-homeopathy-treatment",
    "recurring fever": "/recurring-fever-homeopathy-treatment", "alopecia areata": "/alopecia-areata-homeopathy-treatment",
}
SERIOUS = {"kidney stone", "pcos and thyroid", "diabetes", "asthma and allergy", "depression and anxiety", "liver health", "child health", "sexual health", "recurring fever"}
for c, u in existing.items():
    add(G, u, f"{c.title()}: Symptoms, Causes and Care Options", f"{c.split(' and ')[0]} homeopathy", "Condition informational", "Problem understanding", "condition",
        status="live-existing (noindexed, rewrite needed)" if c in SERIOUS else "live-existing (claims softened, needs doctor rewrite)",
        index="noindex until rewritten" if c in SERIOUS else "index (existing URL kept)", priority=1, cluster="CL-COND-" + re.sub(r"[^a-z]", "", c)[:12].upper())

new_conditions = [
    # (name, category, serious)
    ("vitiligo", "Skin & hair", False), ("warts", "Skin & hair", False), ("urticaria (hives)", "Skin & hair", False), ("fungal skin infection", "Skin & hair", False),
    ("premature greying", "Skin & hair", False), ("nail fungus", "Skin & hair", False), ("melasma", "Skin & hair", False), ("corns", "Skin & hair", False),
    ("constipation", "Digestive", False), ("ibs", "Digestive", False), ("gerd / acid reflux", "Digestive", False), ("bloating", "Digestive", False),
    ("indigestion", "Digestive", False), ("gallstones", "Digestive", True),
    ("allergic rhinitis", "Respiratory & ENT", False), ("tonsillitis", "Respiratory & ENT", False), ("adenoids", "Respiratory & ENT", False),
    ("recurrent cold and cough", "Respiratory & ENT", False), ("ear wax and ear pain", "Respiratory & ENT", False), ("nasal polyps", "Respiratory & ENT", False),
    ("leucorrhoea (white discharge)", "Women's health", False), ("irregular periods", "Women's health", False), ("painful periods", "Women's health", False),
    ("menopause symptoms", "Women's health", False), ("breast pain", "Women's health", True),
    ("hair loss in men", "Men's health", False), ("prostate enlargement (bph)", "Men's health", True),
    ("sciatica", "Joints & muscles", False), ("cervical spondylosis", "Joints & muscles", False), ("uric acid and gout", "Joints & muscles", False),
    ("knee osteoarthritis", "Joints & muscles", False), ("frozen shoulder", "Joints & muscles", False), ("heel pain (plantar fasciitis)", "Joints & muscles", False),
    ("low back pain", "Joints & muscles", False), ("muscle cramps", "Joints & muscles", False),
    ("insomnia", "Sleep & stress", False), ("stress", "Sleep & stress", False), ("exam anxiety", "Sleep & stress", False),
    ("high blood pressure", "Chronic disease education", True), ("high cholesterol", "Chronic disease education", True), ("anaemia", "Chronic disease education", True),
    ("vitamin d deficiency", "General", False), ("motion sickness", "General", False), ("mouth ulcers", "General", False),
    ("bedwetting in children", "Child health", False), ("teething troubles", "Child health", False), ("worms in children", "Child health", False),
    ("obesity in children", "Child health", False),
]
assert len(existing) + len(new_conditions) == 70, len(existing) + len(new_conditions)
for name, cat, serious in new_conditions:
    slug = re.sub(r"[^a-z0-9]+", "-", name.split(" (")[0].replace("/", " ")).strip("-")
    add(G, f"/conditions/{slug}", f"{name[0].upper()+name[1:]}: Symptoms, Causes, When to See a Doctor", f"{name.split(' (')[0]} homeopathy" if not serious else name.split(' (')[0],
        "Condition informational", "Problem understanding", "condition", status="planned",
        index="index after medical approval" if not serious else "education-only; index after approval",
        evidence="Standard-care source + homeopathy evidence statement", priority=2 if not serious else 3,
        cluster="CL-COND-" + re.sub(r"[^a-z]", "", name)[:12].upper(), audience=f"People researching {cat.lower()} concerns")

# ---------------- 5. Symptom & patient-question pages (25)
G = "Symptoms & questions"
sym = [
    ("when-to-seek-urgent-medical-care", "When to Go to Hospital Immediately: Warning Signs", "when to go to hospital emergency", "built-draft"),
    ("why-is-my-hair-falling", "Why Is My Hair Falling Out? Common Causes", "baal kyu jhadte hai", "planned"),
    ("bleeding-from-rectum-when-to-worry", "Blood in Stool: When to See a Doctor", "blood in stool", "planned"),
    ("constant-itching-causes", "Why Do I Itch All the Time?", "khujli kyu hoti hai", "planned"),
    ("acidity-every-day", "Acidity Every Day: Causes and When to Get Checked", "gas acidity ka ilaj", "planned"),
    ("headache-when-to-worry", "Headache: When Should You Worry?", "when to see a doctor for headache", "planned"),
    ("which-doctor-for-skin-problem", "Which Doctor Should I See for a Skin Problem?", "which doctor for skin problem", "planned"),
    ("which-doctor-for-piles", "Which Doctor Should I See for Piles?", "which doctor for piles", "planned"),
    ("kidney-stone-pain-signs", "Kidney Stone Pain: Signs That Need Urgent Care", "pathri ke lakshan", "planned"),
    ("recurring-cold-in-child", "My Child Keeps Getting Colds: What to Know", "child recurrent cold", "planned"),
    ("irregular-periods-when-to-worry", "Irregular Periods: When to See a Doctor", "irregular periods causes", "planned"),
    ("joint-pain-morning-stiffness", "Morning Joint Stiffness: What It Can Mean", "joint pain causes", "planned"),
    ("cannot-sleep-at-night", "Can't Sleep at Night? Causes and Self-Help", "neend na aana", "planned"),
    ("tiredness-all-the-time", "Feeling Tired All the Time: Possible Causes and Tests", "tiredness causes", "planned"),
    ("white-patches-on-skin", "White Patches on Skin: Causes and When to Get Checked", "white patches on skin", "planned"),
    ("burning-urination", "Burning When Passing Urine: Causes and Warning Signs", "burning urination", "planned"),
    ("dandruff-that-wont-go", "Dandruff That Won't Go Away", "dandruff causes", "planned"),
    ("pimples-in-adults", "Why Do Adults Get Pimples?", "adult acne causes", "planned"),
    ("nasal-blockage-every-morning", "Blocked Nose Every Morning: Allergy or Sinus?", "nose blockage morning", "planned"),
    ("back-pain-red-flags", "Back Pain: Red Flags You Should Not Ignore", "back pain red flags", "planned"),
    ("tests-a-doctor-might-suggest", "What Tests Might a Doctor Suggest?", "common blood tests", "planned"),
    ("how-long-to-wait-before-seeing-doctor", "How Long Should I Wait Before Seeing a Doctor?", "when to see a doctor", "planned"),
    ("questions-to-ask-your-doctor", "Questions to Ask Your Doctor at Any Visit", "questions to ask doctor", "planned"),
    ("fever-for-three-days", "Fever for 3 Days or More: What to Do", "fever 3 days", "planned"),
    ("chest-pain-what-to-do", "Chest Pain: What to Do Right Now", "chest pain what to do", "planned"),
]
for s, t, k, st in sym:
    add(G, f"/guides/{s}", t, k, "Symptom informational", "Problem understanding", "symptom-question", status=st, cluster="CL-SYM-01" if "urgent" in s or "chest" in s else "CL-SYM-02",
        cta="See warning signs / contact the clinic", priority=1 if st == "built-draft" else 2)

# ---------------- 6. Consultation, appointment & preparation (15)
G = "Consultation & appointment"
con = [
    ("how-to-book-a-consultation", "How to Book a Consultation", "how to book homeopathy appointment"),
    ("how-to-contact-the-clinic", "How to Contact the Clinic", "german homoeopathic clinic contact"),
    ("details-to-share-with-your-doctor", "What Details to Share With Your Doctor", "what to tell doctor"),
    ("medical-reports-to-carry", "Which Medical Reports to Carry", "doctor ke paas kaun si reports"),
    ("follow-up-consultations", "How Follow-up Consultations Work", "homeopathy follow up"),
    ("symptom-timeline", "How to Prepare a Symptom Timeline", "symptom timeline"),
    ("online-consultation-process", "Online Consultation: Step by Step", "homeopathy online consultation process"),
    ("clinic-visit-process", "Clinic Visit: Step by Step", "clinic visit process"),
    ("sharing-current-medicines", "How to Share Your Current Medicines and Reports", "medicine list for doctor"),
    ("privacy-during-consultation", "Your Privacy During a Consultation", "patient privacy"),
    ("cancel-or-reschedule", "Cancelling or Rescheduling an Appointment", "reschedule appointment"),
    ("after-your-consultation", "What to Expect After Your Consultation", "after homeopathy consultation"),
    ("consultation-for-children", "Bringing a Child for Consultation", "child homeopathy consultation"),
    ("consultation-for-elderly", "Consultation for Elderly Family Members", "elderly patient consultation"),
    ("questions-during-consultation", "Questions to Ask During Your Consultation", "questions to ask homeopath"),
]
for s, t, k in con:
    blocked = s in ("how-to-book-a-consultation", "how-to-contact-the-clinic", "online-consultation-process", "clinic-visit-process", "cancel-or-reschedule")
    add(G, f"/guides/{s}", t, k, "Consultation preparation", "Appointment intent", "consultation-guide", status="blocked-verification" if blocked else "planned",
        cluster="CL-CON-01", cta="Request an appointment", needs_review=not blocked)

# ---------------- 7. Hindi and Hinglish (15)
G = "Hindi & Hinglish"
hi = [
    ("/hi/homeopathy-kya-hai", "होम्योपैथी क्या है?", "होम्योपैथी क्या है", "hi", "built-draft"),
    ("/hi/turant-hospital-kab-jaayein", "तुरंत अस्पताल कब जाएँ?", "तुरंत अस्पताल कब जाएँ", "hi", "built-draft"),
    ("/hi/pehli-consultation", "पहली कंसल्टेशन में क्या होता है?", "पहली कंसल्टेशन", "hi", "planned"),
    ("/hi/doctor-ke-paas-kaun-si-reports", "डॉक्टर के पास कौन सी रिपोर्ट ले जाएँ", "डॉक्टर के पास रिपोर्ट", "hi", "planned"),
    ("/hi/homeopathy-ke-pramaan", "होम्योपैथी के प्रमाण और सीमाएँ", "होम्योपैथी के नुकसान", "hi", "planned"),
    ("/hi/homeopathy-aur-angrezi-dawa", "होम्योपैथी और अंग्रेज़ी दवा साथ में", "होम्योपैथी और एलोपैथी", "hi", "planned"),
    ("/hi/prayagraj-clinic", "प्रयागराज में जर्मन होम्योपैथिक क्लिनिक", "होम्योपैथिक डॉक्टर प्रयागराज", "hi", "blocked-verification"),
    ("/hi/appointment-kaise-lein", "अपॉइंटमेंट कैसे लें", "डॉक्टर से अपॉइंटमेंट", "hi", "blocked-verification"),
    ("/guides/homeopathy-doctor-kaise-chune", "Homeopathy Doctor Kaise Chune?", "homeopathy doctor kaise chune", "hi-Latn", "built-draft"),
    ("/guides/homeopathy-kya-hoti-hai", "Homeopathy Kya Hoti Hai? Simple Hinglish Guide", "homeopathy kya hai", "hi-Latn", "planned"),
    ("/guides/pehli-consultation-mein-kya-hota-hai", "Pehli Consultation Mein Kya Hota Hai?", "pehli consultation mein kya hota hai", "hi-Latn", "planned"),
    ("/guides/homeopathy-dawa-kaise-khayein", "Homeopathy Dawa Kaise Khayein?", "homeopathy dawa khane ka tarika", "hi-Latn", "planned"),
    ("/guides/homeopathy-mein-parhez", "Homeopathy Mein Parhez: Sach Kya Hai?", "homeopathy me parhez", "hi-Latn", "planned"),
    ("/guides/homeopathy-ka-asar-kitne-din-mein", "Homeopathy Ka Asar Kitne Din Mein? Imaandaar Jawab", "homeopathy ka asar kitne din me", "hi-Latn", "planned"),
    ("/guides/prayagraj-mein-homeopathy-doctor", "Prayagraj Mein Homeopathy Doctor: Kya Dhyan Rakhein", "prayagraj me homeopathic doctor", "hi-Latn", "planned"),
]
for u, t, k, l, st in hi:
    add(G, u, t, k, "Hindi educational" if l == "hi" else "Hinglish educational", "Awareness", "hindi-article" if l == "hi" else "hinglish-article", lang=l, status=st,
        cluster="CL-EDU-01", evidence="Same sources as English equivalent; native language review")

# ---------------- 8. Blogs, comparisons, decision guides (15)
G = "Blog & decision guides"
blog = [
    ("/blog/kya-homeopathy-effective-hai", "Kya Homeopathy Effective Hai? (existing)", "kya homeopathy effective hai", "live-existing (needs evidence rewrite)"),
    ("/blog/hair-fall-naturally-best-treatment", "Hair Fall (existing post)", "hair fall treatment", "live-existing (needs rewrite)"),
    ("/blog/piles-ka-permanent-solution", "Piles (existing post) — retitle, remove 'permanent'", "piles ka ilaj", "live-existing (noindexed)"),
    ("/blog/homeopathy-vs-allopathy-difference", "Homeopathy vs Allopathy (existing) — consolidate with guide", "homeopathy vs allopathy", "live-existing (cannibalisation risk)"),
    ("/blog/pcos-natural-treatment-guide", "PCOS (existing post) — rewrite as education", "pcos treatment", "live-existing (noindexed)"),
    ("/blog/homeopathy-myths-facts", "Homeopathy Myths & Facts (existing) — consolidate with guide", "homeopathy myths", "live-existing (cannibalisation risk)"),
    ("/blog/organise-medical-reports", "How to Organise Your Medical Reports at Home", "organise medical reports", "planned"),
    ("/blog/questions-before-choosing-a-clinic", "10 Questions to Ask Before Choosing a Clinic", "questions before choosing clinic", "planned"),
    ("/blog/discussing-medicines-with-doctor", "How to Talk to Your Doctor About All Your Medicines", "discuss medicines with doctor", "planned"),
    ("/blog/common-misconceptions-homeopathy", "Common Misconceptions About Homeopathy", "homeopathy misconceptions", "planned"),
    ("/blog/trustworthy-health-website", "How to Tell if a Health Website Is Trustworthy", "trustworthy health information", "planned"),
    ("/blog/understanding-online-consultations", "Understanding Online Doctor Consultations in India", "online doctor consultation india", "planned"),
    ("/blog/patient-health-diary", "Using a Patient Health Diary", "patient health diary", "planned"),
    ("/blog/monsoon-health-prayagraj", "Monsoon Health in Prayagraj: Skin, Stomach and Fever", "monsoon health tips", "planned"),
    ("/blog/magh-mela-health-tips", "Staying Healthy During Magh Mela / Kumbh Visits", "magh mela health tips", "planned"),
]
for u, t, k, st in blog:
    add(G, u, t, k, "Treatment research" if "vs" in u else "Condition informational", "Awareness", "blog", status=st, cluster="CL-EDU-02",
        index="noindex" if "noindexed" in st else "index after approval")

# ---------------- 9. Video & resources (10)
G = "Video & resources"
vid = [
    ("/videos", "Videos hub", "homeopathy videos hindi", "built (noindex until real videos)"),
    ("/videos/what-is-homeopathy", "Video: What Is Homeopathy? (with transcript)", "homeopathy kya hai video", "blocked-verification"),
    ("/videos/first-consultation", "Video: What Happens at the First Consultation", "first homeopathy consultation video", "blocked-verification"),
    ("/videos/clinic-tour", "Video: Clinic Tour and Directions", "german homoeopathic clinic", "blocked-verification"),
    ("/videos/when-to-go-to-hospital", "Video: Warning Signs That Need a Hospital", "emergency signs hindi", "blocked-verification"),
    ("/videos/how-to-take-medicine", "Video: How to Take Homeopathic Medicine", "homeopathy dawa kaise khaye video", "blocked-verification"),
    ("/videos/meet-the-doctor", "Video: Meet Dr Adnan Ahmad", "dr adnan ahmad", "blocked-verification"),
    ("/resources/symptom-diary-printable", "Printable Symptom Diary (PDF)", "symptom diary template", "planned"),
    ("/resources/medicine-list-printable", "Printable Medicine List (PDF)", "medicine list template", "planned"),
    ("/resources/glossary", "Health Terms Glossary (English–Hindi)", "medical terms in hindi", "planned"),
]
for u, t, k, st in vid:
    add(G, u, t, k, "Video learning", "Awareness", "video", status=st, evidence="Real clinic video, owner rights, transcript, speaker, date")

assert len(P) == 200, len(P)

# --------- write inventory + url map
for i, p in enumerate(P, 1):
    p["page_id"] = f"P{i:03d}"

INV = ["page_id", "group", "url", "title", "primary_keyword", "language", "intent", "funnel_stage", "content_type", "status",
       "indexability", "priority", "cluster", "evidence", "reviewer"]
with open(OUT / "CONTENT_INVENTORY_200.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=INV, extrasaction="ignore"); w.writeheader(); w.writerows(P)

URL = ["page_id", "url", "title", "h1", "primary_keyword", "secondary_keywords", "language", "intent", "funnel_stage", "content_type",
       "audience", "location", "cta", "related_links", "author", "reviewer", "evidence", "status", "priority", "indexability"]
PILLAR_HUB = {"Clinic & doctor": "/", "Local & branches": "/clinic-locations", "Education & evidence": "/guides", "Conditions": "/diseases",
              "Symptoms & questions": "/guides/when-to-seek-urgent-medical-care", "Consultation & appointment": "/guides/first-homeopathy-consultation",
              "Hindi & Hinglish": "/hi/homeopathy-kya-hai", "Blog & decision guides": "/blog", "Video & resources": "/videos"}
links = []
for p in P:
    hub = PILLAR_HUB[p["group"]]
    rel = [hub] if hub != p["url"] else []
    if p["group"] == "Conditions":
        rel += ["/guides/when-to-seek-urgent-medical-care", "/guides/homeopathy-evidence-and-limitations", "/guides/first-homeopathy-consultation"]
    elif p["group"] == "Symptoms & questions":
        rel += ["/guides/when-to-seek-urgent-medical-care", "/diseases"]
    elif p["group"] in ("Education & evidence", "Blog & decision guides"):
        rel += ["/guides/what-is-homeopathy", "/guides/first-homeopathy-consultation"]
    elif p["group"] == "Consultation & appointment":
        rel += ["/consultation", "/guides/what-to-bring-to-your-appointment"]
    elif p["group"] == "Local & branches":
        rel += ["/contact", "/consultation"]
    elif p["group"] == "Hindi & Hinglish":
        rel += ["/hi/turant-hospital-kab-jaayein"]
    elif p["group"] == "Clinic & doctor":
        rel += ["/about", "/clinic-locations", "/consultation"]
    rel = [r for r in dict.fromkeys(rel) if r != p["url"]][:5]
    p["related_links"] = " | ".join(rel)
    for r in rel:
        anchor = next((q["title"] for q in P if q["url"] == r), r)
        links.append({"source_url": p["url"], "target_url": r, "relationship": "parent/pillar" if r == hub else "contextual",
                      "suggested_anchor": anchor[:70], "placement": "breadcrumb + body" if r == hub else "related section / in-text",
                      "status": "live" if ("live" in p["status"] or "built" in p["status"]) else "planned"})
with open(OUT / "URL_MAP_200.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=URL, extrasaction="ignore"); w.writeheader()
    for p in P:
        w.writerow({**p, "reviewer": p["reviewer"]})
with open(OUT / "INTERNAL_LINKING_MAP.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(links[0].keys())); w.writeheader(); w.writerows(links)

# --------- 1000 expansion roadmap (capacity framework, not quotas)
CAP = [("Clinic, doctor and local services", 40), ("Local intent and genuine location resources", 80), ("Homeopathy education and evidence", 100),
       ("Condition education", 300), ("Symptoms and patient questions", 150), ("Consultation and appointment resources", 70),
       ("Hindi and Hinglish resources", 100), ("Blogs and decision guides", 100), ("Video and learning resources", 60)]
GROUP_TO_CAP = {"Clinic & doctor": 0, "Local & branches": 1, "Education & evidence": 2, "Conditions": 3, "Symptoms & questions": 4,
                "Consultation & appointment": 5, "Hindi & Hinglish": 6, "Blog & decision guides": 7, "Video & resources": 8}
exp = []
for p in P:
    exp.append({"slot_id": "", "category": CAP[GROUP_TO_CAP[p["group"]]][0], "wave": "Wave 1 (initial 200)", "url_or_topic": p["url"],
                "working_title": p["title"], "language": p["language"], "status": p["status"],
                "expansion_gate": "Already in 200 inventory"})
more_conditions = ["hives in children", "scabies", "ringworm", "boils", "seborrhoeic dermatitis", "hair thinning in women", "keloids", "dry skin",
                   "body odour", "excess sweating", "dark circles", "stretch marks", "cracked heels", "lichen planus", "rosacea",
                   "gastritis", "piles in pregnancy", "anal itching", "loss of appetite", "nausea", "flatulence", "food intolerance", "haemorrhoid bleeding",
                   "hiccups", "bad breath", "sore throat", "hoarse voice", "earache in children", "tinnitus", "vertigo", "snoring", "nosebleeds",
                   "dust allergy", "pollen allergy", "chronic cough", "post-viral cough", "pcod and weight", "pms", "vaginal yeast infection",
                   "pregnancy nausea (education)", "postpartum hair fall", "heavy periods", "hot flushes", "male pattern baldness",
                   "erectile dysfunction (education)", "premature ejaculation (education)", "kidney stone prevention diet", "tennis elbow",
                   "carpal tunnel", "neck pain", "ankle sprain", "osteoporosis (education)", "fibromyalgia", "restless legs",
                   "nightmares", "work stress", "panic attacks (education)", "ocd (education)", "adhd (education)", "autism (education)",
                   "hypothyroidism (education)", "hyperthyroidism (education)", "type 2 diabetes (education)", "prediabetes", "fatty liver diet",
                   "hepatitis (education)", "dengue (warning signs)", "typhoid (education)", "malaria (warning signs)", "chikungunya joint pain",
                   "heat stroke", "dehydration", "food poisoning", "jaundice in newborn (warning signs)", "colic in babies", "nappy rash",
                   "child constipation", "child poor appetite", "growth concerns", "head lice", "eye strain", "conjunctivitis", "styes",
                   "dry eyes", "toothache (when to see a dentist)", "mouth dryness", "varicose veins", "chilblains", "gout diet",
                   "sciatica exercises", "posture problems", "sports injuries", "headache in children"]
slot = 0
for idx, (cap_name, cap_total) in enumerate(CAP):
    have = sum(1 for e in exp if e["category"] == cap_name)
    for n in range(cap_total - have):
        if cap_name == "Condition education" and n < len(more_conditions):
            topic = more_conditions[n]
            title = f"{topic[0].upper()+topic[1:]}: symptoms, causes, when to see a doctor"
        else:
            topic = f"{cap_name} – reserved slot {n+1}"
            title = "To be defined from Search Console queries, enquiry language and PAA research"
        exp.append({"slot_id": "", "category": cap_name, "wave": "Wave 2 (months 4–6)" if n < (cap_total - have) // 3 else ("Wave 3 (months 7–12)" if n < 2 * (cap_total - have) // 3 else "Wave 4 (12+ months)"),
                    "url_or_topic": topic, "working_title": title, "language": "en" if cap_name != "Hindi and Hinglish resources" else ("hi" if n % 2 else "hi-Latn"),
                    "status": "idea — validate demand", "expansion_gate": "Demand evidence + distinct intent + sources + reviewer capacity + no cannibalisation"})
for i, e in enumerate(exp, 1):
    e["slot_id"] = f"X{i:04d}"
assert len(exp) == 1000, len(exp)
with open(OUT / "CONTENT_EXPANSION_1000.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(exp[0].keys())); w.writeheader(); w.writerows(exp)

from collections import Counter
print("inventory", len(P), Counter(p["group"] for p in P))
print("status", Counter(p["status"].split(" (")[0] for p in P))
print("links", len(links), "expansion", len(exp))
