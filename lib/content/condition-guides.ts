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
 * Writing rules: simple English (about a 5th-grade reading level), short sentences,
 * no cure claims, no timelines, no named remedies, homeopathy described as an option
 * some people choose alongside standard care.
 */
import type { Source, TreatmentOption } from '@/lib/content/types';
import { SRC, nhsPage } from '@/lib/content/sources';

export interface ConditionGuide {
  /** 2 to 4 sentences that answer the main question. When missing, the first two sentences of intro are used. */
  shortAnswer?: string;
  intro: string;
  /** Rated treatment rows. When missing, standardCare rows show as "Not rated yet". */
  treatments?: TreatmentOption[];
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
  'Big reviews of studies (from Australia, the UK and the USA) did not find strong proof that homeopathy works better than a sugar pill for any health problem.';

const CONSULT =
  'At a homeopathy visit, the doctor asks about your problem, what makes it worse, your sleep, food, stress, other illnesses and every medicine you take. He looks at your reports. He tells you what the visit can and cannot do. If you need tests or another doctor, you will be told. Keep taking the medicines your doctor gave you.';

export const conditionGuides: Record<string, ConditionGuide> = {
  'hair-fall-homeopathy-treatment-allahabad': {
    intro:
      'Losing 50 to 100 hairs a day is normal. Worry if your hair gets thin, your parting gets wider, your hairline moves back, or you see bald patches. Common causes are hair loss that runs in the family, stress or illness a few months before, low iron, thyroid problems, body changes after having a baby or with PCOS, tight hairstyles and some medicines. Many kinds of hair fall stop on their own once the cause is fixed.',
    whenToSeeDoctor: [
      'Hair is falling out suddenly, in clumps or in round patches.',
      'You also feel very tired or cold, your weight changes, or your periods are irregular. This may be a thyroid, iron or hormone problem.',
      'Your scalp is itchy, scaly, red, painful or has pus.',
      'Hair fall started after a new medicine.',
      'It is hurting your confidence or making you feel low.',
    ],
    redFlags: [
      'Patches with scars, pain or burning on the scalp.',
      'Hair loss with fever, weight loss or a rash on the body.',
      'Hair loss in a child with scaly patches. This may be a fungus that needs treatment.',
    ],
    diagnosis: [
      'Questions: when it started, family history, recent illness, stress, food, pregnancy and medicines.',
      'A look at your scalp, and a gentle pull on the hair.',
      'Blood tests a doctor may ask for: blood count and iron, thyroid (TSH), vitamin D or B12, and hormone tests if periods are irregular.',
    ],
    standardCare: [
      'Treating the cause, like iron tablets for low iron or thyroid medicine for a slow thyroid.',
      'For pattern hair loss, a skin doctor may talk about approved treatments like minoxidil.',
      'Antifungal medicine for scalp fungus. Steroid treatment for some patchy hair loss.',
      'Hair that falls after stress or illness often grows back on its own within months.',
    ],
    selfCare: [
      'Eat regular, healthy meals with enough protein, iron-rich foods (dal, green leafy vegetables, chana) and fruit.',
      'Avoid tight hairstyles, harsh chemicals and very hot styling tools.',
      'Be careful of products that promise your hair will grow back.',
    ],
    homeopathyNote:
      `${EVIDENCE} No strong studies show that homeopathic medicines grow hair back. Some people choose a homeopathy visit to talk about stress, food and general health. If you do, also get the blood tests above, so a problem like low iron or thyroid disease is not missed.`,
    consultation: CONSULT,
    questions: [
      'Could my hair fall be from iron, thyroid or hormones? Which tests do I need?',
      'Is this pattern hair loss, or hair fall that will stop?',
      'Could any of my medicines be causing it?',
      'When should I see a skin doctor?',
    ],
    faqs: [
      { question: 'How much hair fall is normal?', answer: 'Most people lose about 50 to 100 hairs a day. See a doctor if your hair is getting thin, you have patches, or a lot of hair falls suddenly.' },
      { question: 'Can homeopathy stop hair fall for good?', answer: 'No strong proof shows that homeopathy stops or reverses hair loss. Hair fall has many causes. Some, like low iron, thyroid problems or fungus, need their own treatment. Ask about blood tests.' },
      { question: 'Does stress cause hair fall?', answer: 'Yes. Stress, a high fever, an operation or having a baby can cause heavy hair fall 2 to 3 months later. It usually gets better over a few months.' },
      { question: 'Which tests help with hair fall?', answer: 'A doctor may check your blood count, iron, thyroid, and sometimes vitamins or hormones, based on your story.' },
    ],
    sources: [nhsPage('conditions/hair-loss', 'Hair loss'), SRC.nhs, SRC.nhmrc],
  },

  'piles-treatment-homeopathy-allahabad': {
    intro:
      'Piles (bawasir) are swollen veins in and around the back passage. They are very common. They often come from hard stools, pushing hard, pregnancy, lifting heavy things and sitting for long hours. Many piles get better on their own, or with simple changes like more fibre and water. A doctor should always check bleeding from the back passage, because it can have other causes.',
    whenToSeeDoctor: [
      'Any bleeding from the back passage that is new or keeps coming back.',
      'No change after about 7 days of home care.',
      'A lump that keeps coming out or hurts.',
      'A change in toilet habits (looser, harder, or more often) for 3 weeks or more.',
    ],
    redFlags: [
      'Heavy bleeding, blood clots, or bleeding that does not stop. Get help fast.',
      'Dark, sticky or very dark red stools.',
      'Very bad pain with a hard, swollen lump. This may be a blood clot.',
      'Bleeding with weight loss, tiredness or stomach pain, mainly if you are over 40 or bowel cancer runs in your family.',
    ],
    diagnosis: [
      'Questions about your problem, toilet habits and food.',
      'A check of the area. A doctor may gently check inside.',
      'Sometimes a camera test to look inside and check for other causes of bleeding.',
    ],
    standardCare: [
      'More fibre, more water and not pushing hard are the first steps.',
      'Creams and stool softeners from a chemist or doctor, for short-term relief.',
      'For piles that keep coming back: banding, an injection or other hospital procedures.',
      'An operation is a choice for big or long-lasting piles. A surgeon can explain the risks and benefits.',
    ],
    selfCare: [
      'Eat more fibre: whole grains, dal, vegetables, fruit (papaya, guava). Drink lots of water.',
      'Go to the toilet when you need to. Do not push hard or sit for long. No phone in the toilet.',
      'Sitting in warm water can ease pain.',
      'Keep active. Avoid lifting heavy things while it is bad.',
    ],
    homeopathyNote:
      `${EVIDENCE} There is no good proof that homeopathy shrinks piles or replaces procedures a surgeon suggests. Food and toilet habits make a real difference, and a visit can be a chance to go through them in detail. Do not wait to see a doctor about bleeding.`,
    consultation: CONSULT,
    questions: [
      'Is this surely piles, or could the bleeding come from something else?',
      'Do I need a camera test (colonoscopy)?',
      'What grade are my piles, and what are all my choices?',
      'Which creams or stool softeners are safe for me (and in pregnancy)?',
    ],
    faqs: [
      { question: 'Can piles go away without treatment?', answer: 'Yes. Many mild piles get better in a few days with more fibre, water and not pushing hard. Get piles that keep coming back or bleed checked.' },
      { question: 'Can homeopathy cure piles without an operation?', answer: 'There is no strong proof that homeopathy cures piles or replaces procedures. Many people never need an operation because home care works. If a surgeon suggests one, talk it through before you decide.' },
      { question: 'Is bleeding from piles dangerous?', answer: 'Bright red blood on toilet paper is common with piles. But bleeding can also come from a fissure, a small growth or bowel cancer. Always get new or repeated bleeding checked.' },
      { question: 'What should I eat if I have piles?', answer: 'High-fibre foods like whole wheat, dal, vegetables and fruit, and lots of water. Eating less very spicy or fried food helps some people feel better.' },
    ],
    sources: [nhsPage('conditions/piles-haemorrhoids', 'Piles (haemorrhoids)'), nhsPage('conditions/bleeding-from-the-bottom-rectal-bleeding', 'Bleeding from the bottom (rectal bleeding)'), SRC.nhmrc],
  },

  'skin-disease-eczema-psoriasis-homeopathy-treatment': {
    intro:
      'Eczema and psoriasis are long-term skin problems that come and go. Eczema makes skin dry, itchy and cracked. It is common in children and in people with asthma or nose allergy. Psoriasis makes raised, scaly patches, often on the elbows, knees and scalp. It is linked to the body\'s defence system. You cannot catch either one. Neither can be cured, but both can usually be kept well under control.',
    whenToSeeDoctor: [
      'Itching or rash is affecting your sleep, work or school.',
      'Skin is not getting better with cream.',
      'You think it might be psoriasis, mainly with joint pain or swelling.',
      'A baby or young child has a rash.',
    ],
    redFlags: [
      'Skin is hot, swollen, wet, crusty or painful. This may be an infection.',
      'Painful blisters in groups with fever. Get care the same day.',
      'Red skin over most of the body, or feeling unwell with a rash.',
    ],
    diagnosis: [
      'Usually the doctor looks at your skin and asks about your problem and what sets it off.',
      'Sometimes an allergy patch test, or a small skin sample if it is not clear what it is.',
    ],
    standardCare: [
      'Moisturising creams used a lot, every day, even when the skin is clear.',
      'Steroid creams or other calming creams for bad patches, as your doctor says.',
      'For psoriasis: creams, light therapy, and tablets or injections for bad cases, from a skin doctor.',
      'Antibiotics if the skin gets infected.',
    ],
    selfCare: [
      'Use a soap-free wash. Avoid hot water and harsh soaps.',
      'Keep nails short. Wear soft cotton clothes.',
      'Write down what sets it off (stress, sweat, some cloth, weather).',
      'Do not suddenly stop creams your doctor gave you without asking.',
    ],
    homeopathyNote:
      `${EVIDENCE} Studies of homeopathy for eczema did not show a clear benefit. Some people use a homeopathy visit to talk about triggers and stress. Keep using your creams and your doctor\'s treatment. See a doctor quickly if the skin looks infected.`,
    consultation: CONSULT,
    questions: [
      'Is this eczema, psoriasis or something else, like a fungus?',
      'How do I use my moisturiser and steroid cream safely?',
      'Do I need allergy tests?',
      'My joints hurt too. Could it be linked to psoriasis?',
    ],
    faqs: [
      { question: 'Can eczema or psoriasis be cured for good?', answer: 'There is no cure that lasts forever. But most people can keep it well under control with daily skin care and treatment for bad patches.' },
      { question: 'Are steroid creams safe?', answer: 'Yes, when used as your doctor says, for the right length of time. Ask your doctor how much to use and where.' },
      { question: 'Can I catch psoriasis?', answer: 'No. You cannot catch psoriasis or eczema from another person.' },
      { question: 'Does homeopathy help eczema?', answer: 'Studies did not show a clear benefit. If you choose it, keep using your creams and your doctor\'s treatment.' },
    ],
    sources: [nhsPage('conditions/atopic-eczema', 'Atopic eczema'), nhsPage('conditions/psoriasis', 'Psoriasis'), SRC.nhmrc],
  },

  'kidney-stone-homeopathy-treatment': {
    serious: true,
    intro:
      'Kidney stones are hard lumps that form in the kidneys. Small stones often pass out in the urine. Bigger stones can block the urine tube and cause very bad pain, infection or kidney damage. A doctor needs to check kidney stones, usually with a scan.',
    whenToSeeDoctor: [
      'Pain in the side, back or groin that comes and goes.',
      'Blood in the urine, or pain when passing urine.',
      'You had stones before and the pain is back.',
    ],
    redFlags: [
      'Very bad pain with fever, shivering or vomiting. Go to hospital the same day. The kidney may be blocked and infected.',
      'You cannot pass urine.',
      'Pain so bad you cannot keep still.',
    ],
    diagnosis: [
      'Urine test and kidney blood tests.',
      'Ultrasound or CT scan to see the size and place of the stone.',
    ],
    standardCare: [
      'Pain relief, lots of water, and sometimes a medicine to help a small stone pass.',
      'Procedures to break or remove big stones or stones that block the urine.',
      'Advice to stop new stones, based on a test of your stone.',
    ],
    selfCare: [
      'Drink enough water through the day so your urine stays pale, mainly in summer.',
      'Eat less salty food. Follow food advice for your type of stone.',
    ],
    homeopathyNote:
      `${EVIDENCE} There is no strong proof that homeopathic medicines melt or flush out kidney stones. A blocked kidney can be damaged fast. So do not delay scans or a visit to a urine expert.`,
    consultation:
      'If you have kidney stone signs, see a doctor for a scan first. A homeopathy visit cannot take the place of care from a urine expert (urologist).',
    questions: ['How big is the stone, and where is it?', 'Will it pass on its own?', 'What can I do to stop more stones?'],
    faqs: [
      { question: 'Can homeopathy melt kidney stones?', answer: 'No strong proof shows that homeopathy melts kidney stones. The size and place of the stone decide the treatment. Ask a urine expert.' },
      { question: 'When is kidney stone pain an emergency?', answer: 'Pain with fever or shivering, vomiting, or not being able to pass urine needs hospital care the same day.' },
    ],
    sources: [nhsPage('conditions/kidney-stones', 'Kidney stones'), SRC.nhmrc],
  },

  'pcos-thyroid-homeopathy-treatment': {
    serious: true,
    intro:
      'PCOS affects how the ovaries work. It can cause irregular periods, pimples, extra hair and trouble getting pregnant. Thyroid problems (a slow or fast thyroid) affect energy, weight, periods and mood. These are two different problems. Both need blood tests to find them. Thyroid problems usually need medicine for a long time.',
    whenToSeeDoctor: [
      'Irregular, very heavy or missed periods.',
      'Weight gain or loss without knowing why, tiredness, or feeling too cold or too hot.',
      'Trouble getting pregnant.',
      'Extra hair on the face or body, or pimples as an adult.',
    ],
    redFlags: [
      'Very heavy bleeding with dizziness.',
      'Fast heartbeat, shaking and weight loss. This may be a fast thyroid.',
      'A lump in the neck that is growing, or trouble swallowing.',
    ],
    diagnosis: [
      'Blood tests: thyroid (TSH, T4), hormones and blood sugar.',
      'An ultrasound of the lower stomach for PCOS.',
    ],
    standardCare: [
      'Slow thyroid: a thyroid tablet every day, with regular blood tests. Do not stop it.',
      'PCOS: weight control, exercise, medicines to make periods regular or help with pregnancy, and treatment for pimples or extra hair.',
    ],
    selfCare: ['Moving every day and eating healthy meals help PCOS.', 'Take your thyroid tablet as your doctor says, and go for your blood tests.'],
    homeopathyNote:
      `${EVIDENCE} Homeopathy cannot take the place of thyroid tablets. Stopping them can be harmful. For PCOS, healthy habits and medical treatment have the best proof.`,
    consultation:
      'Please see a doctor, or a women\'s doctor or hormone expert, to find the problem and treat it. Keep taking your thyroid tablets.',
    questions: ['What do my thyroid and hormone results mean?', 'What are my choices for regular periods or getting pregnant?', 'How often should I test my thyroid?'],
    faqs: [
      { question: 'Can homeopathy cure thyroid problems?', answer: 'No. A slow thyroid usually needs a thyroid tablet for life. Never stop it without your doctor.' },
      { question: 'Can PCOS be cured?', answer: 'There is no cure. But healthy habits and medical treatment can control the signs.' },
    ],
    sources: [nhsPage('conditions/polycystic-ovary-syndrome-pcos', 'Polycystic ovary syndrome'), nhsPage('conditions/underactive-thyroid-hypothyroidism', 'Underactive thyroid'), SRC.nhmrc],
  },

  'dandruff-homeopathy-treatment': {
    intro:
      'Dandruff is common and harmless. The scalp sheds small white or grey flakes, sometimes with itching. It is linked to a yeast that lives on the skin, and to oily skin. It does not come from being dirty, and you cannot catch it. It comes and goes, and usually gets better with a dandruff shampoo.',
    whenToSeeDoctor: [
      'Dandruff does not get better after a month of using a dandruff shampoo.',
      'The scalp is very red, swollen, sore or wet.',
      'Flaky patches spread to the face, eyebrows, ears or chest.',
    ],
    redFlags: ['Patches of hair loss with scales. This may be a fungus, mainly in children.', 'Thick, silver patches. This may be psoriasis on the scalp.'],
    diagnosis: ['Usually the doctor just looks at your scalp.', 'A doctor may check for psoriasis, eczema or fungus.'],
    standardCare: [
      'Dandruff shampoos with zinc pyrithione, salicylic acid, selenium sulphide or ketoconazole.',
      'Stronger shampoos or lotions from a doctor if shop products do not work.',
    ],
    selfCare: ['Use the dandruff shampoo as the label says. Leave it on for a few minutes before you rinse.', 'Do not put heavy oil on an itchy, flaky scalp if it makes it worse.', 'Sleep well and manage stress. Both can make it flare.'],
    homeopathyNote: `${EVIDENCE} Dandruff shampoos have good proof and are usually the easiest first step.`,
    consultation: CONSULT,
    questions: ['Is this dandruff, scalp psoriasis or a fungus?', 'Which shampoo should I use, and how often?'],
    faqs: [
      { question: 'Does dandruff cause hair fall?', answer: 'Dandruff itself does not usually cause hair loss. But scratching and some scalp problems can. See a doctor if you have patches of hair loss.' },
      { question: 'Can dandruff be cured for good?', answer: 'Dandruff often comes back. But you can usually keep it under control by using a dandruff shampoo regularly.' },
    ],
    sources: [nhsPage('conditions/dandruff', 'Dandruff'), SRC.nhmrc],
  },

  'acne-homeopathy-treatment': {
    intro:
      'Acne causes pimples, blackheads, whiteheads and sometimes painful lumps on the face, back and chest. It is very common in teenagers. It can also go on into adult life or start later, for example with PCOS. Pimples do not come from dirt. There are treatments that work, and treating early helps stop scars.',
    whenToSeeDoctor: [
      'Products from the chemist have not helped after 2 to 3 months.',
      'Pimples are painful or deep, or leave scars or dark marks.',
      'Pimples are making you feel low or less sure of yourself.',
      'Pimples come with irregular periods or extra hair. This may be PCOS.',
    ],
    redFlags: ['Big, painful lumps that may leave scars.', 'Feeling very low or worried because of your skin.'],
    diagnosis: ['The doctor looks at your skin.', 'Hormone tests if PCOS or another hormone problem is likely.'],
    standardCare: [
      'Creams or gels like benzoyl peroxide or retinoids.',
      'Antibiotic tablets or creams for a short time.',
      'Hormone treatment for some women.',
      'For very bad pimples, a strong tablet from a skin doctor, with regular checks.',
    ],
    selfCare: ['Wash gently twice a day. Do not scrub.', 'Do not squeeze pimples. It can cause scars.', 'Use products that do not block pores.', 'Give a new treatment at least 6 to 8 weeks.'],
    homeopathyNote: `${EVIDENCE} There are many proven treatments for pimples. Waiting too long can leave scars.`,
    consultation: CONSULT,
    questions: ['Which treatment suits my type of pimples?', 'Could my pimples be from hormones?', 'How do I stop scars?'],
    faqs: [
      { question: 'Does food cause pimples?', answer: 'The proof is mixed. Some people find that sweet food makes pimples worse. Healthy food is wise, but pimples mostly come from hormones and the skin itself.' },
      { question: 'Can pimple marks be removed?', answer: 'Dark marks often fade over months. Scars may need treatment from a skin doctor. Treating pimples early is the best way to stop scars.' },
    ],
    sources: [nhsPage('conditions/acne', 'Acne'), SRC.nhmrc],
  },

  'migraine-headache-homeopathy-treatment': {
    intro:
      'Most headaches are not serious. A tension headache feels like a tight band around the head. A migraine is a strong, throbbing headache, often on one side. You may feel sick, and light or noise may bother you. Some people see flashing lights first. Migraine can often be controlled by finding what sets it off and using the right treatment.',
    whenToSeeDoctor: [
      'Headaches come often (several days a month) or are getting worse.',
      'You need painkillers on more than 2 to 3 days a week. This can cause more headaches.',
      'Headaches started after age 50, or the pattern has changed.',
    ],
    redFlags: [
      'A sudden, very bad headache, the worst ever, like being hit. This is an emergency.',
      'A headache with fever, a stiff neck, a rash, confusion or sleepiness.',
      'A headache with weakness, numbness, slurred speech or loss of eyesight. This may be a stroke.',
      'A headache after hitting your head.',
    ],
    diagnosis: ['The doctor learns most from your story. A headache diary helps.', 'Blood pressure and eye check.', 'Scans only if there are danger signs.'],
    standardCare: [
      'Painkillers (paracetamol, ibuprofen) or special migraine medicines, taken early in an attack.',
      'Medicines to prevent migraine if attacks come often.',
      'Cutting down painkillers, with a doctor\'s help, if they are causing more headaches.',
    ],
    selfCare: ['Keep a headache diary (sleep, food, screen time, stress, periods).', 'Eat, drink water and sleep at regular times.', 'Have less tea and coffee, and use fewer painkillers.'],
    homeopathyNote: `${EVIDENCE} Studies of homeopathy for migraine did not show a clear benefit. Telling the doctor your full story and keeping a headache diary help, whatever care you choose.`,
    consultation: CONSULT,
    questions: ['Is this migraine or a tension headache?', 'Am I taking too many painkillers?', 'Do I need medicine to prevent attacks?'],
    faqs: [
      { question: 'When is a headache an emergency?', answer: 'A sudden, very bad headache, or a headache with fever and a stiff neck, confusion, weakness, slurred speech, or after hitting your head. Call 112.' },
      { question: 'Can migraine be cured?', answer: 'There is no cure. But many people have fewer attacks when they avoid what sets them off and use the right treatment.' },
    ],
    sources: [nhsPage('conditions/migraine', 'Migraine'), nhsPage('conditions/headaches', 'Headaches'), SRC.nhsStroke, SRC.nhmrc],
  },

  'diabetes-support-homeopathy-treatment': {
    serious: true,
    intro:
      'Type 2 diabetes is a long-term problem where blood sugar is too high. Over time, it can harm the eyes, kidneys, nerves, heart and feet. It is treated with food changes, exercise, weight control and medicines, including insulin when needed. Good control greatly lowers the risk of these problems.',
    whenToSeeDoctor: ['Feeling very thirsty, passing urine often, tiredness, weight loss, blurry eyes or cuts that heal slowly.', 'Diabetes in your family. Ask about a blood sugar test.'],
    redFlags: ['Very high or very low sugar with confusion, sleepiness or fainting. This is an emergency.', 'Vomiting, deep fast breathing, or breath that smells fruity.', 'A foot wound that is red, swollen or black.'],
    diagnosis: ['HbA1c and fasting blood sugar tests.'],
    standardCare: ['Food and exercise changes.', 'Diabetes tablets, and insulin when needed.', 'Regular checks of eyes, kidneys, feet, blood pressure and cholesterol.'],
    selfCare: ['Take your medicines every day as your doctor says.', 'Check your feet every day.', 'Go to all your check-ups.'],
    homeopathyNote: `${EVIDENCE} Homeopathy does not lower blood sugar. It must never take the place of diabetes medicines or insulin. Stopping them can be dangerous.`,
    consultation: 'Please manage diabetes with your doctor. Do not stop or cut down diabetes medicine or insulin.',
    questions: ['What should my HbA1c number be?', 'How often do I need eye, kidney and foot checks?'],
    faqs: [{ question: 'Can homeopathy cure diabetes?', answer: 'No. Diabetes needs care from a doctor. Never stop diabetes medicines or insulin.' }],
    sources: [nhsPage('conditions/type-2-diabetes', 'Type 2 diabetes'), SRC.nhmrc],
  },

  'asthma-allergy-homeopathy-treatment': {
    serious: true,
    intro:
      'Asthma is a long-term lung problem. It causes wheezing, short breath, a tight chest and cough. An asthma attack can kill. It is controlled with inhalers. Nose allergy causes sneezing, a blocked or runny nose and itchy eyes. It often comes with asthma.',
    whenToSeeDoctor: ['Wheezing, coughing at night, or short breath when you move.', 'Using your quick-relief inhaler more than 3 times a week.', 'Allergy that allergy tablets or nose sprays do not control.'],
    redFlags: ['So short of breath you cannot talk, eat or sleep. Call 112.', 'Lips or face turning blue or grey.', 'Your quick-relief inhaler is not helping.'],
    diagnosis: ['Breathing tests.', 'Allergy tests if needed.'],
    standardCare: ['A daily inhaler to prevent attacks, and a quick-relief inhaler, both used the right way.', 'A written asthma plan.', 'Allergy tablets and steroid nose sprays for nose allergy.'],
    selfCare: ['Use your daily inhaler every day, even when you feel well.', 'Stay away from smoke and things that set off your asthma.', 'Ask a nurse or doctor to check how you use your inhaler.'],
    homeopathyNote: `${EVIDENCE} Homeopathy cannot take the place of inhalers. Stopping your daily inhaler can lead to a serious attack.`,
    consultation: 'Please manage asthma with your doctor, and keep using your inhalers.',
    questions: ['Am I using my inhaler the right way?', 'What is my asthma plan?'],
    faqs: [{ question: 'Can homeopathy treat asthma?', answer: 'There is no strong proof. Asthma attacks can kill. Keep using the inhalers your doctor gave you.' }],
    sources: [nhsPage('conditions/asthma', 'Asthma'), nhsPage('conditions/allergic-rhinitis', 'Allergic rhinitis'), SRC.nhmrc],
  },

  'joint-pain-arthritis-homeopathy-treatment': {
    intro:
      'Joint pain is very common. Wear-and-tear arthritis (osteoarthritis) usually affects the knees, hips and hands, and gets more common with age. In rheumatoid arthritis, the body attacks its own joints. The joints become painful, swollen and stiff, mainly in the morning. It needs early treatment from a joint expert to stop joint damage. Gout causes sudden, very painful swelling, often in the big toe.',
    whenToSeeDoctor: [
      'Joint pain that lasts more than a few weeks.',
      'Joints are swollen, warm, or stiff for more than 30 minutes in the morning.',
      'Pain is stopping you from working, walking or sleeping.',
    ],
    redFlags: ['A hot, red, swollen joint with fever. Get care the same day. This may be a joint infection.', 'Joint pain after an injury, with a bent joint or not being able to stand on it.'],
    diagnosis: ['A check of your joints.', 'Blood tests (like swelling tests, rheumatoid factor, uric acid).', 'X-rays or scans.'],
    standardCare: [
      'Exercise and physiotherapy. These have strong proof for wear-and-tear arthritis.',
      'Losing weight if you are overweight, to take load off the knees and hips.',
      'Painkillers, and pain-relief gels or tablets.',
      'Special medicines for rheumatoid arthritis, started early by a joint expert.',
    ],
    selfCare: ['Stay active with gentle exercise (walking, cycling, swimming).', 'Use hot or cold packs.', 'Wear shoes that support your feet.'],
    homeopathyNote: `${EVIDENCE} Rheumatoid arthritis needs early treatment from a joint expert to stop lasting joint damage. Do not delay it.`,
    consultation: CONSULT,
    questions: ['Is this wear-and-tear arthritis, rheumatoid arthritis or gout?', 'Which exercises are safe for me?', 'Do I need to see a joint expert?'],
    faqs: [
      { question: 'Can arthritis be cured?', answer: 'Wear-and-tear arthritis cannot be reversed. But exercise, weight control and pain relief help a lot. Rheumatoid arthritis can often be kept well under control with early treatment.' },
      { question: 'Is exercise safe with joint pain?', answer: 'Yes, for most people. Gentle, regular exercise is one of the best treatments for wear-and-tear arthritis. A physiotherapist can guide you.' },
    ],
    sources: [nhsPage('conditions/arthritis', 'Arthritis'), nhsPage('conditions/osteoarthritis', 'Osteoarthritis'), nhsPage('conditions/rheumatoid-arthritis', 'Rheumatoid arthritis'), SRC.nhmrc],
  },

  'digestive-issues-homeopathy-treatment': {
    intro:
      'Acidity, a swollen stomach, gas and hard stools are very common. They are often linked to meal times, spicy or oily food, stress, smoking and some medicines like painkillers. IBS causes long-term stomach pain, swelling and changes in toilet habits. Most stomach problems get better with changes in food and daily habits.',
    whenToSeeDoctor: ['Problems on most days for 3 weeks or more.', 'Acidity that keeps coming back even after changes.', 'A change in toilet habits for 3 weeks or more.'],
    redFlags: [
      'Trouble swallowing, or food getting stuck.',
      'Vomiting blood or something like coffee grounds, or black sticky stools. This is an emergency.',
      'Weight loss without trying, or a lump in the stomach.',
      'Being over 55 with new acidity that does not go away.',
      'Very bad stomach pain that does not go away.',
    ],
    diagnosis: ['Questions and a check-up.', 'Blood tests, stool tests (like for H. pylori), and sometimes a camera test of the stomach.'],
    standardCare: ['Acid medicines for a short time.', 'Treatment for the H. pylori germ if it is found.', 'For IBS: food changes, the right amount of fibre, and medicines for the signs.'],
    selfCare: ['Eat smaller meals at regular times. Do not eat late at night.', 'Eat less very spicy and oily food. Have less tea, coffee and alcohol, and stop smoking.', 'Drink enough water. Add fibre slowly for hard stools.', 'Keep a diary of food and how you feel.'],
    homeopathyNote: `${EVIDENCE} Warning signs like weight loss, vomiting blood or trouble swallowing need tests quickly.`,
    consultation: CONSULT,
    questions: ['Could this be acidity, a stomach sore, IBS or something else?', 'Do I need a camera test or an H. pylori test?', 'Could my painkillers be causing this?'],
    faqs: [
      { question: 'Is acidity every day serious?', answer: 'Often it comes from food and daily habits. But a doctor should check problems on most days for 3 weeks, or any warning sign.' },
      { question: 'What helps gas and a swollen stomach?', answer: 'Eating slowly, smaller meals, moving every day and noticing which foods upset you help many people. Get it checked if it does not go away.' },
    ],
    sources: [nhsPage('conditions/indigestion', 'Indigestion'), nhsPage('conditions/heartburn-and-acid-reflux', 'Heartburn and acid reflux'), nhsPage('conditions/irritable-bowel-syndrome-ibs', 'Irritable bowel syndrome'), nhsPage('conditions/constipation', 'Constipation'), SRC.nhmrc],
  },

  'depression-anxiety-homeopathy-treatment': {
    serious: true,
    intro:
      'Anxiety and depression are common, and they can be treated. Anxiety can cause worry all the time, restlessness, a racing heart and poor sleep. Depression causes low mood, no interest in things, tiredness and sometimes thoughts of hurting yourself. Talking therapy and, when needed, medicines have good proof.',
    whenToSeeDoctor: ['Low mood or worry on most days for 2 weeks or more.', 'Problems with sleep, hunger, work or family.'],
    redFlags: ['Thoughts of ending your life or hurting yourself. Call 112 now, or Tele-MANAS on 14416 (free, any time).', 'Hearing voices, or feeling cut off from what is real.'],
    diagnosis: ['A talk with a doctor or mental health expert. They may use a short set of questions.', 'Sometimes blood tests, like for thyroid.'],
    standardCare: ['Talking therapy, like CBT.', 'Medicines for low mood when they are right for you.', 'Support from family and local services.'],
    selfCare: ['Talk to someone you trust.', 'Sleep at regular times, move every day, and get daylight.', 'Stay away from alcohol and drugs.'],
    homeopathyNote: `${EVIDENCE} Do not stop medicines for low mood or other mental health problems without your doctor.`,
    consultation: 'Please talk to a doctor, psychiatrist or psychologist. Tele-MANAS (14416) gives free help in many languages.',
    questions: ['What treatment choices do I have?', 'How long will treatment take?'],
    faqs: [{ question: 'Where can I get help right now?', answer: 'In an emergency, call 112. For mental health help, call Tele-MANAS on 14416 (free, any time of day).' }],
    sources: [nhsPage('conditions/generalised-anxiety-disorder', 'Generalised anxiety disorder'), nhsPage('mental-health/conditions/depression-in-adults', 'Depression in adults'), SRC.teleManas, SRC.nhmrc],
  },

  'weight-management-homeopathy-treatment': {
    intro:
      'Being overweight raises the risk of diabetes, high blood pressure, joint pain and heart disease. Your weight depends on food, exercise, sleep, stress, family, some medicines and problems like a slow thyroid or PCOS. Losing even a little weight can help your health. There is no quick, safe "magic" answer.',
    whenToSeeDoctor: ['You are overweight (or have a big waist) and have other health problems.', 'Weight gain or loss without knowing why.', 'You want a safe plan to lose weight.'],
    redFlags: ['Fast weight loss without knowing why.', 'Weight gain with swollen legs or short breath.'],
    diagnosis: ['Weight, height and waist size.', 'Blood pressure, blood sugar, cholesterol and thyroid tests.'],
    standardCare: ['Healthy food in the right amounts, and more exercise.', 'A planned weight-loss programme.', 'Medicines or an operation for some people with very high weight.'],
    selfCare: ['Small, steady changes: smaller plates, less sugar and fried food, more vegetables and dal.', 'At least 30 minutes of brisk walking, 5 days a week.', 'Good sleep.'],
    homeopathyNote: `${EVIDENCE} Be careful of any product that promises fast weight loss.`,
    consultation: CONSULT,
    questions: ['Should I be tested for thyroid, diabetes or PCOS?', 'What is a weight goal I can really reach?'],
    faqs: [{ question: 'Can homeopathy help me lose weight?', answer: 'There is no strong proof. Changes in food, exercise and sleep have the best proof.' }],
    sources: [nhsPage('conditions/obesity', 'Obesity'), SRC.nhmrc],
  },

  'urinary-problems-homeopathy-treatment': {
    intro:
      'Urine problems include burning when passing urine, needing to go often or suddenly, leaking, and trouble passing urine. Urine infections (UTIs) are common, mainly in women. They usually need antibiotics. In men, trouble passing urine can come from a large prostate.',
    whenToSeeDoctor: ['Burning or pain when passing urine.', 'Needing to pass urine more often, at night, or suddenly.', 'A weak flow or trouble starting (men).', 'Leaking urine.'],
    redFlags: [
      'Fever, shivering, and back or side pain with urine problems. This may be a kidney infection. Get care the same day.',
      'Blood in the urine.',
      'Not able to pass urine at all. This is an emergency.',
      'Urine problems in a pregnant woman, a child or a man.',
    ],
    diagnosis: ['Urine test.', 'Ultrasound, blood tests or a prostate check if needed.'],
    standardCare: ['Antibiotics for urine infections, as your doctor says.', 'Exercises to make the pelvic muscles stronger, for leaking.', 'Medicines or procedures for a large prostate.'],
    selfCare: ['Drink enough water.', 'Do not hold in urine for long.', 'Finish the full course of any antibiotics.'],
    homeopathyNote: `${EVIDENCE} Urine infections can spread to the kidneys. If you have signs, do not delay a urine test and antibiotics.`,
    consultation: CONSULT,
    questions: ['Do I have an infection? Should my urine be tested in a lab?', 'Why do I keep getting urine infections?'],
    faqs: [{ question: 'Can a urine infection go away on its own?', answer: 'Mild ones sometimes do. But many need antibiotics. Fever, back pain, or signs in pregnant women, children or men need a doctor quickly.' }],
    sources: [nhsPage('conditions/urinary-tract-infections-utis', 'Urinary tract infections'), nhsPage('conditions/cystitis', 'Cystitis'), SRC.nhmrc],
  },

  'liver-issues-homeopathy-treatment': {
    serious: true,
    intro:
      'Liver disease includes fatty liver, liver virus infections (hepatitis) and damage from alcohol. Early liver disease often causes no signs. It is usually found on blood tests or an ultrasound. Some liver problems can lead to bad liver damage, so a doctor needs to follow them.',
    whenToSeeDoctor: ['Liver tests that are not normal, or fatty liver on an ultrasound.', 'Tiredness, poor hunger, or pain under the right ribs.'],
    redFlags: ['Yellow eyes or skin (jaundice).', 'Vomiting blood or black stools. This is an emergency.', 'A swollen stomach, confusion or being very sleepy.'],
    diagnosis: ['Liver blood tests, hepatitis tests, ultrasound or FibroScan.'],
    standardCare: ['Weight loss and no alcohol for fatty liver.', 'Medicines for hepatitis B or C.', 'Check-ups with a liver expert.'],
    selfCare: ['Do not drink alcohol.', 'Keep a healthy weight and move every day.', 'Be careful with supplements and herbal products. Some can harm the liver.'],
    homeopathyNote: `${EVIDENCE} Liver disease needs tests and check-ups with a liver expert.`,
    consultation: 'Please see a doctor or liver expert about your liver test results or yellow eyes.',
    questions: ['Why are my liver tests not normal?', 'Do I need a hepatitis test or a FibroScan?'],
    faqs: [{ question: 'Is fatty liver serious?', answer: 'It is common and often goes away with weight loss and no alcohol. But it can get worse. Keep seeing your doctor.' }],
    sources: [nhsPage('conditions/liver-disease', 'Liver disease'), nhsPage('conditions/non-alcoholic-fatty-liver-disease', 'Non-alcoholic fatty liver disease'), SRC.nhmrc],
  },

  'sinus-homeopathy-treatment': {
    intro:
      'Sinusitis is swelling inside the spaces around the nose, usually after a cold. It causes a blocked nose, pain or pressure in the face, thick mucus and less sense of smell. Most of the time it gets better on its own in 2 to 3 weeks. Nose allergy can cause a long-lasting blocked or runny nose and sneezing too.',
    whenToSeeDoctor: ['It lasts more than 10 days, or keeps coming back.', 'Very bad pain, or it is getting worse.', 'A blocked nose most of the time for 12 weeks or more.'],
    redFlags: ['Swelling or redness around the eyes, or changes in eyesight. This is an emergency.', 'A very bad headache, stiff neck or confusion.', 'High fever.'],
    diagnosis: ['Usually from your signs and a check-up.', 'An ENT doctor may look inside your nose or ask for a scan if it lasts a long time.'],
    standardCare: ['Painkillers, salt-water nose washes and steam.', 'Steroid nose sprays for long-lasting problems or allergy.', 'Antibiotics only for some germ infections.'],
    selfCare: ['Salt-water nose washes.', 'Rest and lots of drinks.', 'Stay away from smoke and dust.'],
    homeopathyNote: `${EVIDENCE} Most sinus problems get better on their own. See a doctor right away for eye swelling or a very bad headache.`,
    consultation: CONSULT,
    questions: ['Is this sinus or nose allergy?', 'How do I use a nose spray the right way?', 'Do I need to see an ENT doctor?'],
    faqs: [{ question: 'Do I need antibiotics for sinus?', answer: 'Usually not. Most sinus problems come from a virus and clear in 2 to 3 weeks. A doctor will tell you if you need antibiotics.' }],
    sources: [nhsPage('conditions/sinusitis-sinus-infection', 'Sinusitis'), nhsPage('conditions/allergic-rhinitis', 'Allergic rhinitis'), SRC.nhmrc],
  },

  'child-diseases-homeopathy-treatment': {
    serious: true,
    intro:
      'Children often get colds, coughs, ear infections, upset stomachs and rashes. Most are mild and get better on their own. But children, mainly babies, can get very sick very fast. So it is important to know the danger signs and to give all the vaccines on time.',
    whenToSeeDoctor: ['A baby under 3 months with a temperature of 38°C or more.', 'Fever for more than 3 days.', 'Not feeding or drinking well, or fewer wet nappies.', 'You are worried.'],
    redFlags: [
      'Trouble breathing, grunting, or the skin between the ribs sucking in. This is an emergency.',
      'A floppy child who is very sleepy or hard to wake.',
      'A rash that does not fade when you press a glass on it. This is an emergency.',
      'Fits, blue lips, or signs of losing too much water.',
    ],
    diagnosis: ['A check-up by a doctor or child doctor. Tests depend on the illness.'],
    standardCare: ['Paracetamol or ibuprofen for pain or fever (the right dose for age and weight).', 'Drinks and rest.', 'Antibiotics or other treatment when needed.', 'All the regular vaccines.'],
    selfCare: ['Give lots of drinks.', 'Give the right dose of fever medicine.', 'Keep vaccines up to date.'],
    homeopathyNote: `${EVIDENCE} Never delay a doctor for a sick child.`,
    consultation: 'Please take a sick child to a doctor or child doctor. In an emergency, call 112.',
    questions: ['Which danger signs mean I should come back?', 'Are my child\'s vaccines up to date?'],
    faqs: [{ question: 'When is fever in a child an emergency?', answer: 'Fever in a baby under 3 months, or any child with trouble breathing, a rash that does not fade, floppiness, fits or signs of losing too much water, needs care right away.' }],
    sources: [nhsPage('conditions/fever-in-children', 'Fever in children'), SRC.nhsAE, SRC.nhmrc],
  },

  'sexual-health-homeopathy-treatment': {
    serious: true,
    intro:
      'Sexual health problems, like trouble with erections, low desire or pain during sex, are common. They can be linked to stress, relationship problems, diabetes, heart disease, hormones or medicines. Talk openly with a doctor about them, because some causes are important to find.',
    whenToSeeDoctor: ['Erection problems for several weeks.', 'Pain, discharge, sores or lumps in the private parts.', 'Low desire that is affecting your life.'],
    redFlags: ['An erection that lasts more than 4 hours. This is an emergency.', 'Sudden, very bad pain in the testicles. This is an emergency.', 'Sores or discharge. This may be an infection passed through sex.'],
    diagnosis: ['Questions and a check-up.', 'Tests for diabetes, cholesterol, hormones or infections.'],
    standardCare: ['Treating the main cause (diabetes, blood pressure, medicines).', 'Approved medicines for erection problems.', 'Counselling or sex therapy.', 'Tests and treatment for infections passed through sex.'],
    selfCare: ['Stop smoking, drink less alcohol, and exercise regularly.', 'Do not buy unchecked "sex power" products online.'],
    homeopathyNote: `${EVIDENCE} Erection problems can be an early sign of heart disease or diabetes. So get checked.`,
    consultation: 'Please see a doctor (a urine expert, a women\'s doctor or a sexual health clinic) for a check-up.',
    questions: ['Could this be linked to diabetes, my heart or my medicines?', 'Which treatments are safe for me?'],
    faqs: [{ question: 'Are "sex power" products safe?', answer: 'Many unchecked products have hidden drugs in them. These can be dangerous, mainly with heart medicines. Talk to a doctor.' }],
    sources: [nhsPage('conditions/erectile-dysfunction', 'Erectile dysfunction'), SRC.nhmrc],
  },

  'fissure-fistula-homeopathy-treatment': {
    intro:
      'An anal fissure is a small cut in the skin of the back passage. It causes sharp pain when you pass stool, and sometimes bright red blood. Most heal in a few weeks with softer stools. An anal fistula is a small tunnel from inside the gut to the skin near the back passage. It usually comes after a boil. It causes pus and pain, and usually needs an operation to heal.',
    whenToSeeDoctor: ['Pain when passing stool for more than a few days.', 'Bleeding from the back passage.', 'Pus, or a painful swelling near the back passage.'],
    redFlags: ['A painful, swollen, hot lump with fever. This may be a boil. Get care the same day.', 'Heavy bleeding or black stools.', 'Bleeding with weight loss or a change in toilet habits.'],
    diagnosis: ['A check of the area.', 'For a fistula: an MRI scan, or a check while you are asleep, to see the tunnel.'],
    standardCare: ['Fissure: fibre, water, stool softeners, and creams from a doctor that relax the muscle.', 'Old fissure: treatment from a specialist.', 'Fistula: an operation is the usual treatment. It rarely heals without one.'],
    selfCare: ['Keep stools soft: fibre, water, and no pushing hard.', 'Sit in warm water.', 'Keep the area clean and dry.'],
    homeopathyNote: `${EVIDENCE} A fistula usually needs an operation. A boil needs to be drained quickly. Talk about your choices with a surgeon.`,
    consultation: CONSULT,
    questions: ['Is this a fissure, piles or a fistula?', 'Do I need to see a surgeon or have an MRI?'],
    faqs: [
      { question: 'Will a fissure heal on its own?', answer: 'Most fissures heal in a few weeks with softer stools and creams. Fissures that last a long time may need a specialist.' },
      { question: 'Can a fistula heal without an operation?', answer: 'Rarely. Most fistulas need an operation. Ask a surgeon which type suits you.' },
    ],
    sources: [nhsPage('conditions/anal-fissure', 'Anal fissure'), nhsPage('conditions/anal-fistula', 'Anal fistula'), SRC.nhmrc],
  },

  'recurring-fever-homeopathy-treatment': {
    serious: true,
    intro:
      'Fever is how the body fights infection. In Prayagraj, common causes are viral fever, dengue, malaria and typhoid. These need tests and the right treatment. Fever that keeps coming back, or lasts more than a few days, must be checked.',
    whenToSeeDoctor: ['Fever for more than 3 days.', 'Fever that keeps coming back.', 'Fever with a rash, body pain, vomiting or loose motions.'],
    redFlags: ['Bleeding gums, nose bleeds, black stools or very bad stomach pain. This may be bad dengue. It is an emergency.', 'Confusion, fits, a stiff neck or short breath.', 'Very little urine, or not able to keep water down.'],
    diagnosis: ['Blood tests: blood count and platelets, and dengue, malaria and typhoid tests as your doctor says.'],
    standardCare: ['Paracetamol and lots of drinks. Avoid ibuprofen and aspirin if it could be dengue.', 'Malaria medicine for malaria, antibiotics for typhoid.', 'Hospital care for bad illness.'],
    selfCare: ['Drink lots of water.', 'Use mosquito nets and mosquito creams.', 'Drink safe water and eat clean food.'],
    homeopathyNote: `${EVIDENCE} Dengue, malaria and typhoid can kill without proper tests and treatment.`,
    consultation: 'Please see a doctor for tests if you have fever for more than 3 days, or any danger sign.',
    questions: ['Which tests do I need for this fever?', 'Which danger signs mean I should go to hospital?'],
    faqs: [{ question: 'Which painkiller is safe in dengue?', answer: 'Paracetamol is usually advised. Do not take ibuprofen or aspirin unless a doctor says so. They can cause bleeding.' }],
    sources: [nhsPage('conditions/fever-in-adults', 'Fever in adults'), nhsPage('conditions/dengue', 'Dengue'), nhsPage('conditions/malaria', 'Malaria'), nhsPage('conditions/typhoid-fever', 'Typhoid fever'), SRC.nhmrc],
  },

  'alopecia-areata-homeopathy-treatment': {
    intro:
      'In alopecia areata, the body\'s defence system attacks the hair roots by mistake. This makes round, smooth bald patches on the scalp or beard. You cannot catch it. In many people, the hair grows back on its own within a year, but patches can come back. It is more common in people with thyroid disease or similar problems.',
    whenToSeeDoctor: ['Round bald patches show up.', 'Patches are spreading, or you are losing eyebrows or eyelashes.', 'Hair loss is making you feel low.'],
    redFlags: ['Scaly, red or pus-filled patches. This may be a fungus, mainly in children.', 'Scars, pain or burning on the scalp.'],
    diagnosis: ['The doctor looks at the patches.', 'Sometimes blood tests for thyroid and similar problems.'],
    standardCare: ['Waiting and watching: hair often grows back without treatment.', 'Steroid creams or injections from a skin doctor.', 'Other treatments for big hair loss, talked through with a specialist.'],
    selfCare: ['Protect bald patches from the sun.', 'Support groups and counselling can help with how you feel.'],
    homeopathyNote: `${EVIDENCE} Hair often grows back on its own. So it is hard to judge any treatment without proper studies.`,
    consultation: CONSULT,
    questions: ['Is this alopecia areata or a fungus?', 'Should I check my thyroid?', 'What treatments are there if it spreads?'],
    faqs: [{ question: 'Will my hair grow back?', answer: 'In many people with small patches, hair grows back within a year without treatment. But patches may come back.' }],
    sources: [nhsPage('conditions/hair-loss', 'Hair loss (includes alopecia areata)'), SRC.nhmrc],
  },
};

export function getConditionGuide(slug: string): ConditionGuide | undefined {
  return conditionGuides[slug];
}
