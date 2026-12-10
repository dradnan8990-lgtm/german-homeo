/**
 * Evidence-aware rewrite layer for the legacy condition pages (lib/diseases.ts).
 *
 * The legacy records contain cure / "no surgery" / guaranteed-timeline claims that
 * the brief forbids. This layer replaces the introduction, "how homeopathy helps",
 * "care approach" and FAQ text on the page, and adds: when to see a doctor,
 * red flags, how doctors diagnose it, standard care, self-care, questions to ask
 * and sources. Drafted with AI assistance from the cited NHS pages; every entry is
 * 'awaiting-medical-review' until Dr Adnan Ahmad reviews it (see disease-review.ts).
 *
 * Writing rules: simple English, no cure claims, no timelines, no named remedies,
 * homeopathy described as an option some people choose alongside standard care.
 */
import type { Source } from '@/lib/content/types';
import { SRC, nhsPage } from '@/lib/content/sources';

export interface ConditionGuide {
  intro: string;
  whenToSeeDoctor: string[];
  redFlags: string[];
  diagnosis: string[];
  standardCare: string[];
  selfCare: string[];
  /** Condition-specific, honest note on homeopathy */
  homeopathyNote: string;
  /** What a homeopathic consultation at the clinic involves for this topic */
  consultation: string;
  questions: string[];
  faqs: Array<{ question: string; answer: string }>;
  sources: Source[];
  /** Serious topics: education + referral only, no consultation CTA framing */
  serious?: boolean;
}

const EVIDENCE =
  'Large reviews (NHMRC 2015, NHS, NCCIH) have not found reliable evidence that homeopathy works better than placebo for any health condition.';

const CONSULT =
  'At a homeopathic consultation the doctor takes a detailed history (your symptoms, triggers, sleep, diet, stress, other illnesses and every medicine you take), looks at your reports, and explains what the consultation can and cannot do. If your symptoms need tests or a specialist, you should be told so. Keep taking any prescribed medicine.';

export const conditionGuides: Record<string, ConditionGuide> = {
  'hair-fall-homeopathy-treatment-allahabad': {
    intro:
      'Losing 50 to 100 hairs a day is normal. Hair fall becomes a concern when you notice thinning, a widening parting, a receding hairline or bald patches. Common reasons include genetics (male or female pattern hair loss), stress or illness a few months earlier, low iron, thyroid problems, hormonal changes after pregnancy or with PCOS, tight hairstyles and some medicines. Many types of hair fall settle on their own once the cause is dealt with.',
    whenToSeeDoctor: [
      'Hair is falling out suddenly, in clumps or in round patches.',
      'You also feel very tired, cold, have weight change or irregular periods (possible thyroid, iron or hormone problem).',
      'Your scalp is itchy, scaly, red, painful or has pus.',
      'Hair loss started after a new medicine.',
      'It is affecting your confidence or mental health.',
    ],
    redFlags: [
      'Patches with scarring, pain or burning on the scalp.',
      'Hair loss with fever, weight loss or rash elsewhere on the body.',
      'Hair loss in a child with scaly patches (possible fungal infection that needs treatment).',
    ],
    diagnosis: [
      'History: when it started, family history, recent illness, stress, diet, pregnancy, medicines.',
      'Scalp examination and a gentle "pull test".',
      'Blood tests a doctor may suggest: haemoglobin and ferritin (iron), thyroid tests (TSH), vitamin D or B12, and hormone tests if periods are irregular.',
    ],
    standardCare: [
      'Treating the cause, e.g. iron supplements for deficiency or thyroid medicine for an underactive thyroid.',
      'For pattern hair loss, dermatologists may discuss licensed treatments such as minoxidil.',
      'Antifungal treatment for scalp ringworm; steroid treatments for some patchy hair loss.',
      'Hair that falls after stress or illness (telogen effluvium) often regrows on its own within months.',
    ],
    selfCare: [
      'Eat regular balanced meals with enough protein, iron-rich foods (dal, green leafy vegetables, chana) and fruit.',
      'Avoid tight hairstyles, harsh chemical treatments and very hot styling tools.',
      'Be wary of products promising guaranteed regrowth.',
    ],
    homeopathyNote:
      `${EVIDENCE} There are no reliable studies showing homeopathic remedies regrow hair. Some people choose a homeopathic consultation to talk through stress, diet and general health; if you do, also get the blood tests above so a treatable cause like low iron or thyroid disease is not missed.`,
    consultation: CONSULT,
    questions: [
      'Could my hair fall be caused by iron, thyroid or hormones? Which tests do I need?',
      'Is this pattern hair loss or temporary shedding?',
      'Could any of my medicines be causing it?',
      'When should I see a dermatologist?',
    ],
    faqs: [
      { question: 'How much hair fall is normal?', answer: 'Most people lose about 50 to 100 hairs a day. Noticeable thinning, patches or sudden heavy shedding are reasons to see a doctor.' },
      { question: 'Can homeopathy stop hair fall permanently?', answer: 'No reliable evidence shows that homeopathy stops or reverses hair loss. Hair fall has many causes, and some (low iron, thyroid problems, fungal infection) need specific treatment. Ask about blood tests.' },
      { question: 'Does stress cause hair fall?', answer: 'Yes. A stressful event, high fever, surgery or childbirth can cause heavy shedding two to three months later. It usually settles over several months.' },
      { question: 'Which tests are useful for hair fall?', answer: 'A doctor may suggest a blood count, ferritin (iron stores), thyroid tests and sometimes vitamin or hormone tests, depending on your history.' },
    ],
    sources: [nhsPage('conditions/hair-loss', 'Hair loss'), SRC.nhs, SRC.nhmrc],
  },

  'piles-treatment-homeopathy-allahabad': {
    intro:
      'Piles (haemorrhoids, bawasir) are swollen blood vessels in and around the back passage. They are very common, especially with constipation, straining, pregnancy, heavy lifting and long periods of sitting. Many piles get better on their own or with simple changes such as more fibre and water. Bleeding from the bottom should always be checked by a doctor, because it can have other causes.',
    whenToSeeDoctor: [
      'Any bleeding from the bottom that is new, or keeps coming back.',
      'Symptoms not better after about 7 days of self-care.',
      'A lump that keeps coming out or is painful.',
      'A change in bowel habit (looser, more frequent or harder stools) lasting 3 weeks or more.',
    ],
    redFlags: [
      'Heavy bleeding, passing clots, or bleeding that does not stop: seek urgent care.',
      'Dark, tarry or maroon stools.',
      'Severe pain with a hard, swollen lump (possible clot or strangulated pile).',
      'Bleeding with weight loss, tiredness or tummy pain, especially if you are over 40 or have a family history of bowel cancer.',
    ],
    diagnosis: [
      'History of symptoms, bowel habits and diet.',
      'Examination of the area; a doctor may do a gentle internal examination.',
      'Sometimes a proctoscopy or colonoscopy to look inside and rule out other causes of bleeding.',
    ],
    standardCare: [
      'More fibre, fluids and not straining are the first steps.',
      'Creams, suppositories and stool softeners from a pharmacist or doctor for short-term relief.',
      'For piles that keep coming back: banding, injection or other hospital procedures.',
      'Surgery is an option for large or persistent piles; a surgeon can explain risks and benefits.',
    ],
    selfCare: [
      'Eat more fibre: whole grains, dal, vegetables, fruit (papaya, guava), and drink plenty of water.',
      'Go to the toilet when you need to; do not strain or sit on the toilet for long (no phone in the toilet).',
      'Warm sitz baths can ease discomfort.',
      'Keep active; avoid heavy lifting while symptoms are bad.',
    ],
    homeopathyNote:
      `${EVIDENCE} There is no good evidence that homeopathy shrinks piles or avoids procedures that a surgeon recommends. Diet and toilet habits make a real difference, and a consultation can be a chance to go through them in detail. Do not delay seeing a doctor about bleeding.`,
    consultation: CONSULT,
    questions: [
      'Is this definitely piles, or could the bleeding be from something else?',
      'Do I need a colonoscopy?',
      'What grade are my piles and what are all my options?',
      'Which creams or stool softeners are safe for me (and in pregnancy)?',
    ],
    faqs: [
      { question: 'Can piles go away without treatment?', answer: 'Yes, many mild piles settle within days with more fibre, fluids and not straining. Piles that keep returning or bleed should be checked.' },
      { question: 'Can homeopathy cure piles without surgery?', answer: 'There is no reliable evidence that homeopathy cures piles or replaces procedures. Many people never need surgery because self-care works, but if a surgeon recommends a procedure, discuss it properly before deciding.' },
      { question: 'Is bleeding from piles dangerous?', answer: 'Bright red blood on toilet paper is common with piles, but bleeding can also come from fissures, polyps or bowel cancer. Always get new or repeated bleeding checked.' },
      { question: 'What should I eat if I have piles?', answer: 'High-fibre foods such as whole wheat, dal, vegetables, fruit and plenty of water. Cutting down very spicy or fried food helps some people feel more comfortable.' },
    ],
    sources: [nhsPage('conditions/piles-haemorrhoids', 'Piles (haemorrhoids)'), nhsPage('conditions/bleeding-from-the-bottom-rectal-bleeding', 'Bleeding from the bottom (rectal bleeding)'), SRC.nhmrc],
  },

  'skin-disease-eczema-psoriasis-homeopathy-treatment': {
    intro:
      'Eczema (atopic dermatitis) and psoriasis are long-term skin conditions that come and go. Eczema causes dry, itchy, cracked skin and is common in children and people with asthma or hay fever. Psoriasis causes raised, scaly patches, often on elbows, knees and scalp, and is linked to the immune system. Neither is contagious. Neither has a cure, but both can usually be controlled well.',
    whenToSeeDoctor: [
      'Itching or rash is affecting sleep, work or school.',
      'Skin is not improving with moisturisers.',
      'You think it might be psoriasis, especially with joint pain or swelling.',
      'A baby or young child has a rash.',
    ],
    redFlags: [
      'Skin is hot, swollen, weeping, crusted or painful (possible infection).',
      'Painful clustered blisters with fever (eczema herpeticum): urgent care the same day.',
      'Red skin covering most of the body, or feeling unwell with a rash.',
    ],
    diagnosis: [
      'Usually diagnosed by looking at the skin and asking about history and triggers.',
      'Sometimes patch testing for allergies, or a skin sample if the diagnosis is unclear.',
    ],
    standardCare: [
      'Emollients (moisturisers) used generously every day, even when skin is clear.',
      'Steroid creams or other anti-inflammatory creams for flare-ups, as prescribed.',
      'For psoriasis: creams, light therapy, and tablets or injections for severe disease from a dermatologist.',
      'Antibiotics if the skin becomes infected.',
    ],
    selfCare: [
      'Use soap substitutes; avoid hot water and harsh soaps.',
      'Keep nails short; wear soft cotton clothing.',
      'Note triggers in a symptom diary (stress, sweat, certain fabrics, weather).',
      'Do not stop prescribed creams suddenly without advice.',
    ],
    homeopathyNote:
      `${EVIDENCE} Studies of homeopathy for eczema have not shown reliable benefit. Some people use a homeopathic consultation to discuss triggers and stress; keep using moisturisers and prescribed treatment, and see a doctor promptly if the skin looks infected.`,
    consultation: CONSULT,
    questions: [
      'Is this eczema, psoriasis or something else, like a fungal infection?',
      'How should I use my moisturiser and steroid cream safely?',
      'Do I need allergy or patch tests?',
      'My joints hurt too: could this be psoriatic arthritis?',
    ],
    faqs: [
      { question: 'Can eczema or psoriasis be cured permanently?', answer: 'There is no permanent cure, but most people can control symptoms well with daily skin care and treatment for flare-ups.' },
      { question: 'Are steroid creams safe?', answer: 'Used as prescribed, for the right length of time, they are safe and effective. Ask your doctor how much to use and where.' },
      { question: 'Is psoriasis contagious?', answer: 'No. Psoriasis and eczema cannot be caught from another person.' },
      { question: 'Does homeopathy help eczema?', answer: 'Research has not shown reliable benefit. If you choose it, continue moisturisers and medical treatment.' },
    ],
    sources: [nhsPage('conditions/atopic-eczema', 'Atopic eczema'), nhsPage('conditions/psoriasis', 'Psoriasis'), SRC.nhmrc],
  },

  'kidney-stone-homeopathy-treatment': {
    serious: true,
    intro:
      'Kidney stones are hard deposits that form in the kidneys. Small stones often pass in the urine; larger stones can block the urinary tract and cause severe pain, infection or kidney damage. Kidney stones need medical assessment, usually with a scan.',
    whenToSeeDoctor: [
      'Pain in the side, back or groin that comes in waves.',
      'Blood in the urine, or pain when passing urine.',
      'You have had stones before and symptoms return.',
    ],
    redFlags: [
      'Severe pain with fever, shivering or vomiting: go to hospital the same day (possible infected, blocked kidney).',
      'You cannot pass urine.',
      'Pain so bad you cannot stay still.',
    ],
    diagnosis: [
      'Urine test, blood tests (kidney function).',
      'Ultrasound or CT scan to see stone size and position.',
    ],
    standardCare: [
      'Pain relief, plenty of fluids and sometimes medicine to help a small stone pass.',
      'Procedures such as shock-wave lithotripsy, ureteroscopy or surgery for large or blocking stones.',
      'Advice to prevent new stones based on stone analysis.',
    ],
    selfCare: [
      'Drink enough water through the day so urine is pale, especially in summer.',
      'Limit very salty food; follow diet advice for your stone type.',
    ],
    homeopathyNote:
      `${EVIDENCE} There is no reliable evidence that homeopathic remedies dissolve or pass kidney stones. A blocked kidney can be damaged quickly, so do not delay scans or urology advice.`,
    consultation:
      'If you have kidney stone symptoms, see a doctor for a scan first. A homeopathic consultation is not a substitute for urology care.',
    questions: ['How big is the stone and where is it?', 'Will it pass on its own?', 'What can I do to prevent more stones?'],
    faqs: [
      { question: 'Can homeopathy dissolve kidney stones?', answer: 'No reliable evidence shows that homeopathy dissolves kidney stones. Stone size and position decide treatment; ask a urologist.' },
      { question: 'When is kidney stone pain an emergency?', answer: 'Pain with fever or shivering, vomiting, or not being able to pass urine needs hospital care the same day.' },
    ],
    sources: [nhsPage('conditions/kidney-stones', 'Kidney stones'), SRC.nhmrc],
  },

  'pcos-thyroid-homeopathy-treatment': {
    serious: true,
    intro:
      'Polycystic ovary syndrome (PCOS) affects how the ovaries work and can cause irregular periods, acne, extra hair growth and difficulty getting pregnant. Thyroid conditions (an underactive or overactive thyroid) affect energy, weight, periods and mood. These are two different conditions. Both need diagnosis with blood tests, and thyroid disease usually needs ongoing medicine.',
    whenToSeeDoctor: [
      'Irregular, very heavy or absent periods.',
      'Unexplained weight gain or loss, tiredness, feeling cold or hot.',
      'Trouble getting pregnant.',
      'Excess facial or body hair, or acne in adulthood.',
    ],
    redFlags: [
      'Very heavy bleeding with dizziness.',
      'Fast heartbeat, shaking and weight loss (possible overactive thyroid).',
      'A lump or swelling in the neck that is growing, or trouble swallowing.',
    ],
    diagnosis: [
      'Blood tests: thyroid (TSH, T4), hormone levels, blood sugar.',
      'Pelvic ultrasound for PCOS.',
    ],
    standardCare: [
      'Thyroid: levothyroxine for an underactive thyroid, taken every day with regular blood tests. Do not stop it.',
      'PCOS: weight management, exercise, medicines to regulate periods or help fertility, and treatment for acne or hair growth.',
    ],
    selfCare: ['Regular activity and balanced meals help PCOS symptoms.', 'Take thyroid medicine as prescribed and attend blood tests.'],
    homeopathyNote:
      `${EVIDENCE} Homeopathy cannot replace thyroid medicine. Stopping levothyroxine can be harmful. For PCOS, lifestyle changes and medical treatment have the best evidence.`,
    consultation:
      'Please see a doctor or gynaecologist/endocrinologist for diagnosis and treatment. Keep taking thyroid medicine.',
    questions: ['What do my thyroid and hormone results mean?', 'What are my options for regular periods or pregnancy?', 'How often should I get my thyroid tested?'],
    faqs: [
      { question: 'Can homeopathy cure thyroid problems?', answer: 'No. An underactive thyroid usually needs lifelong levothyroxine. Never stop thyroid medicine without your doctor.' },
      { question: 'Can PCOS be cured?', answer: 'There is no cure, but symptoms can be managed with lifestyle changes and medical treatment.' },
    ],
    sources: [nhsPage('conditions/polycystic-ovary-syndrome-pcos', 'Polycystic ovary syndrome'), nhsPage('conditions/underactive-thyroid-hypothyroidism', 'Underactive thyroid'), SRC.nhmrc],
  },

  'dandruff-homeopathy-treatment': {
    intro:
      'Dandruff is a common, harmless condition where the scalp sheds small white or grey flakes, sometimes with itching. It is linked to a yeast that lives on the skin and to oily skin. It is not caused by poor hygiene and is not contagious. It tends to come and go and usually responds well to medicated shampoos.',
    whenToSeeDoctor: [
      'Dandruff does not improve after a month of using an anti-dandruff shampoo.',
      'The scalp is very red, swollen, sore or weeping.',
      'Flaky patches spread to the face, eyebrows, ears or chest.',
    ],
    redFlags: ['Hair loss in patches with scaling (possible fungal infection, especially in children).', 'Thick, silvery plaques (possible scalp psoriasis).'],
    diagnosis: ['Usually diagnosed by looking at the scalp.', 'A doctor may check for psoriasis, eczema or fungal infection.'],
    standardCare: [
      'Anti-dandruff shampoos containing zinc pyrithione, salicylic acid, selenium sulphide or ketoconazole.',
      'Prescription shampoos or lotions if over-the-counter options do not work.',
    ],
    selfCare: ['Use the medicated shampoo as directed, leaving it on for a few minutes.', 'Avoid heavy oils on an itchy, flaky scalp if they make it worse.', 'Manage stress and sleep, which can trigger flares.'],
    homeopathyNote: `${EVIDENCE} Medicated shampoos have good evidence for dandruff and are usually the simplest first step.`,
    consultation: CONSULT,
    questions: ['Is this dandruff, scalp psoriasis or a fungal infection?', 'Which shampoo should I use and how often?'],
    faqs: [
      { question: 'Does dandruff cause hair fall?', answer: 'Dandruff itself does not usually cause hair loss, but scratching and some scalp conditions can. See a doctor if you have patchy hair loss.' },
      { question: 'Can dandruff be cured permanently?', answer: 'Dandruff often returns, but it can usually be controlled with regular use of a medicated shampoo.' },
    ],
    sources: [nhsPage('conditions/dandruff', 'Dandruff'), SRC.nhmrc],
  },

  'acne-homeopathy-treatment': {
    intro:
      'Acne causes spots, blackheads, whiteheads and sometimes painful lumps on the face, back and chest. It is very common in teenagers but can continue into adulthood or start later, for example with PCOS. Acne is not caused by dirt. Effective treatments exist, and treating early helps prevent scarring.',
    whenToSeeDoctor: [
      'Pharmacy products have not helped after 2 to 3 months.',
      'Spots are painful, deep or leaving scars or dark marks.',
      'Acne is affecting your mood or confidence.',
      'Acne comes with irregular periods or extra hair growth (possible PCOS).',
    ],
    redFlags: ['Large, painful lumps (nodules or cysts) that may scar.', 'Feeling very low or anxious because of your skin.'],
    diagnosis: ['Diagnosed by looking at the skin.', 'Hormone tests if PCOS or another hormonal cause is suspected.'],
    standardCare: [
      'Creams or gels such as benzoyl peroxide or retinoids.',
      'Antibiotic tablets or creams for a limited time.',
      'Hormonal treatment for some women.',
      'Isotretinoin for severe acne, prescribed by a dermatologist with monitoring.',
    ],
    selfCare: ['Wash gently twice a day; do not scrub.', 'Do not squeeze spots (it can cause scars).', 'Use non-oily (non-comedogenic) products.', 'Give a new treatment at least 6 to 8 weeks.'],
    homeopathyNote: `${EVIDENCE} Acne has several proven treatments; delaying them can lead to scarring.`,
    consultation: CONSULT,
    questions: ['Which treatment suits my type of acne?', 'Could my acne be hormonal?', 'How do I prevent scarring?'],
    faqs: [
      { question: 'Does diet cause acne?', answer: 'Evidence is mixed. Some people notice sugary or high-glycaemic foods make acne worse. A balanced diet is sensible, but acne is mainly hormonal and skin-related.' },
      { question: 'Can acne marks be removed?', answer: 'Dark marks often fade over months. Scars may need dermatology treatments. Treating acne early is the best prevention.' },
    ],
    sources: [nhsPage('conditions/acne', 'Acne'), SRC.nhmrc],
  },

  'migraine-headache-homeopathy-treatment': {
    intro:
      'Most headaches are not serious. Tension headaches feel like a tight band around the head. Migraine is a moderate to severe throbbing headache, often on one side, that may come with nausea, sensitivity to light or sound, and sometimes visual "aura". Migraine can often be controlled by finding triggers and using the right treatment.',
    whenToSeeDoctor: [
      'Headaches are frequent (several days a month) or getting worse.',
      'Painkillers are needed on more than 2 to 3 days a week (this can cause medication-overuse headache).',
      'Headaches started after age 50, or the pattern has changed.',
    ],
    redFlags: [
      'Sudden, very severe headache ("worst ever", like being hit): emergency.',
      'Headache with fever, stiff neck, rash, confusion or drowsiness.',
      'Headache with weakness, numbness, slurred speech or vision loss (possible stroke).',
      'Headache after a head injury.',
    ],
    diagnosis: ['Diagnosed from your history; a headache diary helps.', 'Blood pressure and eye check.', 'Scans only if there are warning signs.'],
    standardCare: [
      'Painkillers (paracetamol, ibuprofen) or triptans for migraine attacks, taken early.',
      'Preventive medicines if migraines are frequent.',
      'Treating medication-overuse headache by reducing painkillers with a doctor\'s help.',
    ],
    selfCare: ['Keep a headache diary (sleep, food, screen time, stress, periods).', 'Regular meals, water and sleep.', 'Limit caffeine and painkiller use.'],
    homeopathyNote: `${EVIDENCE} Trials of homeopathy for migraine have not shown reliable benefit. A detailed history and headache diary are useful whichever care you choose.`,
    consultation: CONSULT,
    questions: ['Is this migraine or tension headache?', 'Am I using too many painkillers?', 'Do I need preventive treatment?'],
    faqs: [
      { question: 'When is a headache an emergency?', answer: 'A sudden severe headache, or headache with fever and stiff neck, confusion, weakness, slurred speech or after a head injury, needs emergency care. Call 112.' },
      { question: 'Can migraine be cured?', answer: 'There is no cure, but many people reduce attacks by avoiding triggers and using the right treatment.' },
    ],
    sources: [nhsPage('conditions/migraine', 'Migraine'), nhsPage('conditions/headaches', 'Headaches'), SRC.nhsStroke, SRC.nhmrc],
  },

  'diabetes-support-homeopathy-treatment': {
    serious: true,
    intro:
      'Type 2 diabetes is a long-term condition where blood sugar is too high. Over time it can damage the eyes, kidneys, nerves, heart and feet. It is managed with diet, activity, weight management and medicines including insulin when needed. Good control greatly lowers the risk of complications.',
    whenToSeeDoctor: ['Feeling very thirsty, passing urine often, tiredness, weight loss, blurred vision or slow-healing cuts.', 'Family history of diabetes: ask about a blood sugar test.'],
    redFlags: ['Very high or very low blood sugar with confusion, drowsiness or fainting: emergency.', 'Vomiting, deep fast breathing or fruity-smelling breath.', 'A foot wound that is red, swollen or black.'],
    diagnosis: ['HbA1c and fasting blood sugar tests.'],
    standardCare: ['Diet and activity changes.', 'Metformin and other medicines; insulin when needed.', 'Regular checks of eyes, kidneys, feet, blood pressure and cholesterol.'],
    selfCare: ['Take medicines every day as prescribed.', 'Check your feet daily.', 'Keep regular follow-ups.'],
    homeopathyNote: `${EVIDENCE} Homeopathy does not lower blood sugar and must never replace diabetes medicines or insulin. Stopping them can be dangerous.`,
    consultation: 'Please manage diabetes with your doctor. Do not stop or reduce diabetes medicine or insulin.',
    questions: ['What should my HbA1c target be?', 'How often do I need eye, kidney and foot checks?'],
    faqs: [{ question: 'Can homeopathy cure diabetes?', answer: 'No. Diabetes needs medical management. Never stop diabetes medicines or insulin.' }],
    sources: [nhsPage('conditions/type-2-diabetes', 'Type 2 diabetes'), SRC.nhmrc],
  },

  'asthma-allergy-homeopathy-treatment': {
    serious: true,
    intro:
      'Asthma is a long-term lung condition that causes wheezing, breathlessness, chest tightness and cough. Attacks can be life-threatening. It is controlled with inhalers. Allergic rhinitis (hay fever) causes sneezing, a blocked or runny nose and itchy eyes, and is often linked with asthma.',
    whenToSeeDoctor: ['Wheezing, cough at night or breathlessness with activity.', 'Using a reliever inhaler more than 3 times a week.', 'Allergy symptoms not controlled by antihistamines or nasal sprays.'],
    redFlags: ['Breathlessness so bad you cannot speak, eat or sleep: call 112.', 'Lips or face turning blue or grey.', 'Reliever inhaler not helping.'],
    diagnosis: ['Breathing tests (spirometry, peak flow).', 'Allergy tests if needed.'],
    standardCare: ['Preventer and reliever inhalers, used correctly.', 'An asthma action plan.', 'Antihistamines and steroid nasal sprays for allergic rhinitis.'],
    selfCare: ['Use your preventer every day even when well.', 'Avoid smoke and known triggers.', 'Check your inhaler technique with a nurse or doctor.'],
    homeopathyNote: `${EVIDENCE} Homeopathy cannot replace inhalers. Stopping a preventer inhaler can lead to a serious attack.`,
    consultation: 'Please manage asthma with your doctor and keep using your inhalers.',
    questions: ['Am I using my inhaler correctly?', 'What is my asthma action plan?'],
    faqs: [{ question: 'Can homeopathy treat asthma?', answer: 'There is no reliable evidence. Asthma attacks can be fatal; keep using prescribed inhalers.' }],
    sources: [nhsPage('conditions/asthma', 'Asthma'), nhsPage('conditions/allergic-rhinitis', 'Allergic rhinitis'), SRC.nhmrc],
  },

  'joint-pain-arthritis-homeopathy-treatment': {
    intro:
      'Joint pain is very common. Osteoarthritis is "wear and tear" of joints, usually knees, hips and hands, and becomes more common with age. Rheumatoid arthritis is an autoimmune condition causing painful, swollen, stiff joints, especially in the morning, and needs early specialist treatment to prevent joint damage. Gout causes sudden, very painful swelling, often of the big toe.',
    whenToSeeDoctor: [
      'Joint pain lasting more than a few weeks.',
      'Joints are swollen, warm or stiff for more than 30 minutes in the morning (possible inflammatory arthritis).',
      'Pain is stopping you working, walking or sleeping.',
    ],
    redFlags: ['A hot, red, swollen joint with fever: same-day medical care (possible joint infection).', 'Joint pain after an injury with deformity or inability to bear weight.'],
    diagnosis: ['Examination of the joints.', 'Blood tests (e.g. inflammation markers, rheumatoid factor, uric acid).', 'X-rays or scans.'],
    standardCare: [
      'Exercise and physiotherapy: strong evidence for osteoarthritis.',
      'Weight loss if overweight, to reduce load on knees and hips.',
      'Painkillers and anti-inflammatory gels or tablets.',
      'Disease-modifying medicines for rheumatoid arthritis, started early by a rheumatologist.',
    ],
    selfCare: ['Stay active with gentle exercise (walking, cycling, swimming).', 'Use heat or cold packs.', 'Wear supportive footwear.'],
    homeopathyNote: `${EVIDENCE} Rheumatoid arthritis needs early specialist treatment to prevent permanent joint damage; do not delay it.`,
    consultation: CONSULT,
    questions: ['Is this osteoarthritis, rheumatoid arthritis or gout?', 'Which exercises are safe for me?', 'Do I need to see a rheumatologist?'],
    faqs: [
      { question: 'Can arthritis be cured?', answer: 'Osteoarthritis cannot be reversed, but exercise, weight management and pain relief help a lot. Rheumatoid arthritis can often be well controlled with early treatment.' },
      { question: 'Is exercise safe with joint pain?', answer: 'Yes, for most people. Gentle regular exercise is one of the best treatments for osteoarthritis. A physiotherapist can advise.' },
    ],
    sources: [nhsPage('conditions/arthritis', 'Arthritis'), nhsPage('conditions/osteoarthritis', 'Osteoarthritis'), nhsPage('conditions/rheumatoid-arthritis', 'Rheumatoid arthritis'), SRC.nhmrc],
  },

  'digestive-issues-homeopathy-treatment': {
    intro:
      'Acidity, indigestion, bloating, gas and constipation are very common and are often linked to meal timing, spicy or fatty food, stress, smoking and some medicines such as painkillers. Irritable bowel syndrome (IBS) causes long-term tummy pain, bloating and changes in bowel habit. Most digestive symptoms can be improved with diet and lifestyle changes.',
    whenToSeeDoctor: ['Symptoms on most days for 3 weeks or more.', 'Indigestion that keeps returning despite changes.', 'Change in bowel habit lasting 3 weeks or more.'],
    redFlags: [
      'Difficulty swallowing, or food sticking.',
      'Vomiting blood or material like coffee grounds, or black tarry stools: emergency.',
      'Unexplained weight loss, or a lump in the tummy.',
      'Age over 55 with new, persistent indigestion.',
      'Severe tummy pain that does not go away.',
    ],
    diagnosis: ['History and examination.', 'Blood tests, stool tests (e.g. H. pylori), and sometimes endoscopy.'],
    standardCare: ['Antacids or acid-reducing medicines for short periods.', 'Treatment for H. pylori infection if found.', 'For IBS: diet changes, fibre adjustment and medicines for symptoms.'],
    selfCare: ['Eat smaller, regular meals; avoid eating late at night.', 'Cut down on very spicy, oily food, tea/coffee, alcohol and smoking.', 'Drink enough water and add fibre gradually for constipation.', 'Keep a food and symptom diary.'],
    homeopathyNote: `${EVIDENCE} Warning signs such as weight loss, vomiting blood or difficulty swallowing need prompt medical tests.`,
    consultation: CONSULT,
    questions: ['Could this be acid reflux, an ulcer, IBS or something else?', 'Do I need an endoscopy or H. pylori test?', 'Could my painkillers be causing this?'],
    faqs: [
      { question: 'Is daily acidity serious?', answer: 'Often it is due to diet and lifestyle, but symptoms most days for 3 weeks, or any warning signs, should be checked by a doctor.' },
      { question: 'What helps gas and bloating?', answer: 'Eating slowly, smaller meals, regular activity and noting trigger foods help many people. Persistent bloating should be checked.' },
    ],
    sources: [nhsPage('conditions/indigestion', 'Indigestion'), nhsPage('conditions/heartburn-and-acid-reflux', 'Heartburn and acid reflux'), nhsPage('conditions/irritable-bowel-syndrome-ibs', 'Irritable bowel syndrome'), nhsPage('conditions/constipation', 'Constipation'), SRC.nhmrc],
  },

  'depression-anxiety-homeopathy-treatment': {
    serious: true,
    intro:
      'Anxiety and depression are common and treatable. Anxiety can cause constant worry, restlessness, a racing heart and poor sleep. Depression causes low mood, loss of interest, tiredness and sometimes thoughts of self-harm. Talking therapies and, when needed, medicines have good evidence.',
    whenToSeeDoctor: ['Low mood or worry on most days for 2 weeks or more.', 'Problems with sleep, appetite, work or relationships.'],
    redFlags: ['Thoughts of suicide or self-harm: call 112 now, or Tele MANAS 14416 (24x7, free).', 'Hearing voices or feeling out of touch with reality.'],
    diagnosis: ['A conversation with a doctor or mental health professional; questionnaires may be used.', 'Blood tests sometimes, e.g. thyroid.'],
    standardCare: ['Talking therapies such as CBT.', 'Antidepressant medicines when appropriate.', 'Support from family and community services.'],
    selfCare: ['Talk to someone you trust.', 'Regular sleep, activity and daylight.', 'Avoid alcohol and drugs.'],
    homeopathyNote: `${EVIDENCE} Do not stop antidepressants or other mental-health medicines without your doctor.`,
    consultation: 'Please speak with a doctor, psychiatrist or psychologist. Tele MANAS (14416) offers free support in many languages.',
    questions: ['What treatment options do I have?', 'How long will treatment take?'],
    faqs: [{ question: 'Where can I get help right now?', answer: 'In an emergency call 112. For mental health support, call Tele MANAS on 14416 (free, 24x7).' }],
    sources: [nhsPage('conditions/generalised-anxiety-disorder', 'Generalised anxiety disorder'), nhsPage('mental-health/conditions/depression-in-adults', 'Depression in adults'), SRC.teleManas, SRC.nhmrc],
  },

  'weight-management-homeopathy-treatment': {
    intro:
      'Being overweight raises the risk of diabetes, high blood pressure, joint pain and heart disease. Weight is affected by diet, activity, sleep, stress, genes, some medicines and conditions such as an underactive thyroid or PCOS. Losing even 5% of your body weight can improve health. There is no quick, safe "magic" solution.',
    whenToSeeDoctor: ['BMI over 25 (or a large waist) with other health problems.', 'Unexplained weight gain or loss.', 'You want a safe plan to lose weight.'],
    redFlags: ['Rapid unexplained weight loss.', 'Weight gain with swelling of legs or breathlessness.'],
    diagnosis: ['Weight, height, BMI and waist measurement.', 'Blood pressure, blood sugar, cholesterol and thyroid tests.'],
    standardCare: ['A calorie-controlled balanced diet and more activity.', 'Structured weight-management programmes.', 'Medicines or surgery for some people with severe obesity.'],
    selfCare: ['Small, steady changes: smaller portions, less sugar and fried food, more vegetables and dal.', 'At least 150 minutes of moderate activity a week.', 'Good sleep.'],
    homeopathyNote: `${EVIDENCE} Be cautious of any product promising fast weight loss.`,
    consultation: CONSULT,
    questions: ['Should I be tested for thyroid, diabetes or PCOS?', 'What is a realistic weight goal?'],
    faqs: [{ question: 'Can homeopathy help me lose weight?', answer: 'There is no reliable evidence. Diet, activity and sleep changes have the best evidence.' }],
    sources: [nhsPage('conditions/obesity', 'Obesity'), SRC.nhmrc],
  },

  'urinary-problems-homeopathy-treatment': {
    intro:
      'Urinary problems include burning when passing urine, needing to go often or urgently, leaking, and difficulty passing urine. Urinary tract infections (UTIs) are common, especially in women, and usually need antibiotics. In men, difficulty passing urine can be linked to an enlarged prostate.',
    whenToSeeDoctor: ['Burning or pain when passing urine.', 'Needing to pass urine more often, at night, or urgently.', 'Weak flow or difficulty starting (men).', 'Leaking urine.'],
    redFlags: [
      'Fever, shivering, back or side pain with urinary symptoms (possible kidney infection): same day.',
      'Blood in the urine.',
      'Not able to pass urine at all: emergency.',
      'Urinary symptoms in pregnancy, a child or a man.',
    ],
    diagnosis: ['Urine test (dipstick and culture).', 'Ultrasound, blood tests or prostate check if needed.'],
    standardCare: ['Antibiotics for UTIs, as prescribed.', 'Pelvic floor exercises for leaking.', 'Medicines or procedures for an enlarged prostate.'],
    selfCare: ['Drink enough water.', 'Do not hold urine for long.', 'Take the full course of any antibiotics.'],
    homeopathyNote: `${EVIDENCE} UTIs can spread to the kidneys; do not delay a urine test and antibiotics if you have symptoms.`,
    consultation: CONSULT,
    questions: ['Do I have an infection? Should my urine be cultured?', 'Why do I keep getting UTIs?'],
    faqs: [{ question: 'Can a UTI go away on its own?', answer: 'Mild UTIs sometimes do, but many need antibiotics. Fever, back pain or symptoms in pregnancy, children or men need prompt medical care.' }],
    sources: [nhsPage('conditions/urinary-tract-infections-utis', 'Urinary tract infections'), nhsPage('conditions/cystitis', 'Cystitis'), SRC.nhmrc],
  },

  'liver-issues-homeopathy-treatment': {
    serious: true,
    intro:
      'Liver disease includes fatty liver, hepatitis (viral infection), and damage from alcohol. Early liver disease often has no symptoms; it is usually found on blood tests or an ultrasound. Some liver conditions can progress to cirrhosis, so they need medical follow-up.',
    whenToSeeDoctor: ['Abnormal liver tests or fatty liver on ultrasound.', 'Tiredness, loss of appetite or discomfort under the right ribs.'],
    redFlags: ['Yellow eyes or skin (jaundice).', 'Vomiting blood or black stools: emergency.', 'Swollen tummy, confusion or severe drowsiness.'],
    diagnosis: ['Liver function tests, hepatitis tests, ultrasound or FibroScan.'],
    standardCare: ['Weight loss and stopping alcohol for fatty liver.', 'Antiviral treatment for hepatitis B or C.', 'Specialist (hepatologist) follow-up.'],
    selfCare: ['Avoid alcohol.', 'Healthy weight and regular activity.', 'Be careful with supplements and herbal products, which can harm the liver.'],
    homeopathyNote: `${EVIDENCE} Liver disease needs medical tests and specialist follow-up.`,
    consultation: 'Please see a doctor or liver specialist for liver test results or jaundice.',
    questions: ['What is causing my abnormal liver tests?', 'Do I need a hepatitis test or FibroScan?'],
    faqs: [{ question: 'Is fatty liver serious?', answer: 'It is common and often reversible with weight loss and avoiding alcohol, but it can progress. Follow up with your doctor.' }],
    sources: [nhsPage('conditions/liver-disease', 'Liver disease'), nhsPage('conditions/non-alcoholic-fatty-liver-disease', 'Non-alcoholic fatty liver disease'), SRC.nhmrc],
  },

  'sinus-homeopathy-treatment': {
    intro:
      'Sinusitis is swelling of the sinuses, usually after a cold. It causes a blocked nose, facial pain or pressure, thick nasal mucus and reduced smell. Most cases get better on their own in 2 to 3 weeks. Allergic rhinitis can cause similar long-term blocked or runny nose and sneezing.',
    whenToSeeDoctor: ['Symptoms lasting more than 10 days, or keep coming back.', 'Severe pain or symptoms getting worse.', 'Blocked nose most of the time for 12 weeks or more.'],
    redFlags: ['Swelling or redness around the eyes, or changes in vision: emergency.', 'Severe headache, stiff neck or confusion.', 'High fever.'],
    diagnosis: ['Usually from symptoms and examination.', 'An ENT specialist may look inside the nose or order a scan for long-term sinusitis.'],
    standardCare: ['Painkillers, salt-water nasal rinses and steam.', 'Steroid nasal sprays for longer-lasting symptoms or allergy.', 'Antibiotics only for some bacterial infections.'],
    selfCare: ['Saline nasal rinses.', 'Rest and fluids.', 'Avoid smoke and dust.'],
    homeopathyNote: `${EVIDENCE} Most sinusitis improves on its own; see a doctor urgently for eye swelling or severe headache.`,
    consultation: CONSULT,
    questions: ['Is this sinusitis or allergic rhinitis?', 'How should I use a nasal spray correctly?', 'Do I need an ENT review?'],
    faqs: [{ question: 'Do I need antibiotics for sinusitis?', answer: 'Usually not. Most sinusitis is viral and clears in 2 to 3 weeks. A doctor will advise if antibiotics are needed.' }],
    sources: [nhsPage('conditions/sinusitis-sinus-infection', 'Sinusitis'), nhsPage('conditions/allergic-rhinitis', 'Allergic rhinitis'), SRC.nhmrc],
  },

  'child-diseases-homeopathy-treatment': {
    serious: true,
    intro:
      'Children often get colds, coughs, ear infections, tummy upsets and skin rashes. Most are mild and get better on their own. But children, especially babies, can become seriously ill quickly, so it is important to know the warning signs and to follow the vaccination schedule.',
    whenToSeeDoctor: ['A baby under 3 months with a temperature of 38°C or higher.', 'Fever lasting more than 3 days.', 'Not feeding or drinking well, or fewer wet nappies.', 'You are worried.'],
    redFlags: [
      'Difficulty breathing, grunting or ribs pulling in: emergency.',
      'Floppy, very sleepy or hard to wake.',
      'A rash that does not fade when a glass is pressed on it: emergency.',
      'Fits (seizures), blue lips, or signs of dehydration.',
    ],
    diagnosis: ['Examination by a doctor or paediatrician; tests depend on the illness.'],
    standardCare: ['Paracetamol or ibuprofen for discomfort (correct dose for age/weight).', 'Fluids and rest.', 'Antibiotics or other treatment when needed.', 'Routine vaccinations.'],
    selfCare: ['Give plenty of fluids.', 'Use the correct dose of fever medicine.', 'Keep vaccinations up to date.'],
    homeopathyNote: `${EVIDENCE} Never delay medical care for a sick child.`,
    consultation: 'Please take a sick child to a doctor or paediatrician. In an emergency call 112.',
    questions: ['Which warning signs mean I should come back?', 'Is my child\'s vaccination up to date?'],
    faqs: [{ question: 'When is fever in a child an emergency?', answer: 'Fever in a baby under 3 months, or any child with breathing difficulty, a rash that does not fade, floppiness, fits or dehydration, needs urgent care.' }],
    sources: [nhsPage('conditions/fever-in-children', 'Fever in children'), SRC.nhsAE, SRC.nhmrc],
  },

  'sexual-health-homeopathy-treatment': {
    serious: true,
    intro:
      'Sexual health problems such as erectile dysfunction, low desire or pain during sex are common and can be linked to stress, relationships, diabetes, heart disease, hormones or medicines. They are worth discussing openly with a doctor, because some causes are important to find.',
    whenToSeeDoctor: ['Erection problems lasting several weeks.', 'Pain, discharge, sores or lumps in the genital area.', 'Low desire affecting your life.'],
    redFlags: ['An erection lasting more than 4 hours: emergency.', 'Sudden severe testicular pain: emergency.', 'Sores or discharge (possible sexually transmitted infection).'],
    diagnosis: ['History and examination.', 'Tests for diabetes, cholesterol, hormones or infections.'],
    standardCare: ['Treating underlying causes (diabetes, blood pressure, medicines).', 'Licensed medicines for erectile dysfunction.', 'Counselling or sex therapy.', 'Testing and treatment for sexually transmitted infections.'],
    selfCare: ['Stop smoking, reduce alcohol, regular exercise.', 'Avoid unregulated "sex power" products sold online.'],
    homeopathyNote: `${EVIDENCE} Erectile dysfunction can be an early sign of heart disease or diabetes, so get checked.`,
    consultation: 'Please see a doctor (urologist, gynaecologist or sexual health clinic) for assessment.',
    questions: ['Could this be linked to diabetes, heart health or my medicines?', 'What treatment options are safe for me?'],
    faqs: [{ question: 'Are "sex power" products safe?', answer: 'Many unregulated products contain hidden drugs that can be dangerous, especially with heart medicines. Speak to a doctor.' }],
    sources: [nhsPage('conditions/erectile-dysfunction', 'Erectile dysfunction'), SRC.nhmrc],
  },

  'fissure-fistula-homeopathy-treatment': {
    intro:
      'An anal fissure is a small tear in the skin of the back passage. It causes sharp pain when passing stool and sometimes bright red blood. Most heal within a few weeks with softer stools. An anal fistula is a small tunnel between the inside of the bowel and the skin near the anus, usually after an abscess; it causes discharge and pain and usually needs surgery to heal.',
    whenToSeeDoctor: ['Pain when passing stool lasting more than a few days.', 'Bleeding from the bottom.', 'Discharge, pus or a painful swelling near the anus.'],
    redFlags: ['A painful, swollen, hot lump with fever (possible abscess): same-day care.', 'Heavy bleeding or black stools.', 'Bleeding with weight loss or change in bowel habit.'],
    diagnosis: ['Examination of the area.', 'For fistula: MRI or examination under anaesthetic to see the tract.'],
    standardCare: ['Fissure: fibre, fluids, stool softeners, and prescribed creams that relax the muscle.', 'Chronic fissure: specialist treatments.', 'Fistula: surgery is the usual treatment; it rarely heals without it.'],
    selfCare: ['Soft stools: fibre, water, not straining.', 'Warm sitz baths.', 'Keep the area clean and dry.'],
    homeopathyNote: `${EVIDENCE} A fistula usually needs surgery; an abscess needs prompt drainage. Discuss options with a surgeon.`,
    consultation: CONSULT,
    questions: ['Is this a fissure, piles or a fistula?', 'Do I need a surgical opinion or MRI?'],
    faqs: [
      { question: 'Will a fissure heal on its own?', answer: 'Most fissures heal in a few weeks with softer stools and creams. Long-lasting fissures may need specialist treatment.' },
      { question: 'Can a fistula heal without surgery?', answer: 'Rarely. Most anal fistulas need surgery. Ask a colorectal surgeon about the type that suits you.' },
    ],
    sources: [nhsPage('conditions/anal-fissure', 'Anal fissure'), nhsPage('conditions/anal-fistula', 'Anal fistula'), SRC.nhmrc],
  },

  'recurring-fever-homeopathy-treatment': {
    serious: true,
    intro:
      'Fever is the body\'s response to infection. In Prayagraj, common causes include viral fever, dengue, malaria and typhoid, which need testing and specific treatment. Fever that keeps coming back or lasts more than a few days must be investigated.',
    whenToSeeDoctor: ['Fever lasting more than 3 days.', 'Fever that keeps coming back.', 'Fever with rash, body pain, vomiting or loose motions.'],
    redFlags: ['Bleeding gums, nose bleeds, black stools or severe tummy pain (possible severe dengue): emergency.', 'Confusion, fits, stiff neck or breathlessness.', 'Very little urine or unable to keep fluids down.'],
    diagnosis: ['Blood tests: blood count/platelets, dengue, malaria and typhoid tests as advised.'],
    standardCare: ['Paracetamol and fluids; avoid ibuprofen/aspirin if dengue is possible.', 'Antimalarials for malaria, antibiotics for typhoid.', 'Hospital care for severe illness.'],
    selfCare: ['Drink plenty of fluids.', 'Use mosquito nets and repellents.', 'Safe drinking water and food hygiene.'],
    homeopathyNote: `${EVIDENCE} Dengue, malaria and typhoid can be fatal without proper diagnosis and treatment.`,
    consultation: 'Please see a doctor for testing if you have fever for more than 3 days or any warning signs.',
    questions: ['Which tests do I need for this fever?', 'Which warning signs mean I should go to hospital?'],
    faqs: [{ question: 'Which painkiller is safe in dengue?', answer: 'Paracetamol is usually advised. Avoid ibuprofen and aspirin unless a doctor says otherwise, as they can increase bleeding risk.' }],
    sources: [nhsPage('conditions/fever-in-adults', 'Fever in adults'), nhsPage('conditions/dengue', 'Dengue'), nhsPage('conditions/malaria', 'Malaria'), nhsPage('conditions/typhoid-fever', 'Typhoid fever'), SRC.nhmrc],
  },

  'alopecia-areata-homeopathy-treatment': {
    intro:
      'Alopecia areata is an autoimmune condition where the immune system attacks hair follicles, causing round, smooth bald patches on the scalp or beard. It is not contagious. In many people the hair grows back on its own within a year, but patches can return. It is more common in people with thyroid disease or other autoimmune conditions.',
    whenToSeeDoctor: ['Round bald patches appear.', 'Patches are spreading or you are losing eyebrows or eyelashes.', 'Hair loss is affecting your wellbeing.'],
    redFlags: ['Scaly, red or pus-filled patches (possible fungal infection, especially in children).', 'Scarring, pain or burning on the scalp.'],
    diagnosis: ['Diagnosed by examining the patches.', 'Blood tests for thyroid and other autoimmune conditions sometimes.'],
    standardCare: ['Watchful waiting: hair often regrows without treatment.', 'Steroid creams or injections from a dermatologist.', 'Other treatments for extensive hair loss, discussed with a specialist.'],
    selfCare: ['Protect bald patches from sun.', 'Support groups and counselling can help with the emotional impact.'],
    homeopathyNote: `${EVIDENCE} Because hair often regrows on its own, it is hard to judge any treatment without proper studies.`,
    consultation: CONSULT,
    questions: ['Is this alopecia areata or a fungal infection?', 'Should I check my thyroid?', 'What treatments are available if it spreads?'],
    faqs: [{ question: 'Will my hair grow back?', answer: 'In many people with small patches, hair regrows within a year without treatment, though patches may come back.' }],
    sources: [nhsPage('conditions/hair-loss', 'Hair loss (includes alopecia areata)'), SRC.nhmrc],
  },
};

export function getConditionGuide(slug: string): ConditionGuide | undefined {
  return conditionGuides[slug];
}
