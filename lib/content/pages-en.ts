import type { ContentPage } from '@/lib/content/types';
import { SRC } from '@/lib/content/sources';

/**
 * English patient guides. Drafted with AI assistance from the cited sources.
 * Status 'awaiting-medical-review': they render only in development/preview and are
 * excluded from the sitemap until Dr Adnan Ahmad reviews and approves each one.
 */

const COMMON = {
  route: 'guides' as const,
  language: 'en' as const,
  author: 'German Homoeopathic Clinic editorial team',
  medicalReviewer: '',
  reviewedOn: '',
  publishedOn: '',
  updatedOn: '2026-12-10',
  nextReviewDue: '',
};

export const englishGuides: ContentPage[] = [
  {
    ...COMMON,
    id: 'EDU-001',
    slug: 'what-is-homeopathy',
    type: 'evidence',
    pillar: 'education-evidence',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'What Is Homeopathy? A Simple, Honest Guide',
    h1: 'What Is Homeopathy?',
    metaDescription: 'A plain-language guide to homeopathy: where it comes from, how a consultation works, what the research says, and when you need other medical care.',
    primaryKeyword: 'what is homeopathy',
    secondaryKeywords: ['homeopathy meaning', 'homoeopathy', 'how does homeopathy work', 'homeopathy kya hai'],
    clusterId: 'CL-EDU-01',
    intent: 'Condition informational / education',
    funnelStage: 'Awareness',
    summary:
      'Homeopathy is a system of medicine developed in Germany in the late 1700s. It uses highly diluted substances chosen for each person. In India it is a recognised system regulated by the National Commission for Homoeopathy. Large scientific reviews have not found reliable evidence that it works better than placebo for any health condition, so it should never replace urgent or proven treatment.',
    sections: [
      {
        heading: 'Where homeopathy comes from',
        blocks: [
          { type: 'p', text: 'Homeopathy was developed by Samuel Hahnemann, a German physician, around the end of the 18th century. It is based on two ideas: "like cures like" (a substance that causes symptoms in a healthy person is used, in very small amounts, for similar symptoms) and that repeated dilution makes a remedy stronger.' },
          { type: 'p', text: 'Many homeopathic remedies are diluted so much that little or none of the original substance is left. This is one reason scientists question how they could work.' },
        ],
      },
      {
        heading: 'Homeopathy in India',
        blocks: [
          { type: 'p', text: 'In India, homeopathy is one of the AYUSH systems. Homoeopathic practitioners must be registered, and education and professional conduct are regulated by the National Commission for Homoeopathy (NCH) under the Ministry of Ayush.' },
          { type: 'p', text: 'A registered homoeopathic doctor usually holds a BHMS degree (Bachelor of Homoeopathic Medicine and Surgery). You can ask any doctor for their qualification and registration number.' },
        ],
      },
      {
        heading: 'What the scientific evidence says',
        blocks: [
          { type: 'p', text: 'In 2015 Australia\'s National Health and Medical Research Council reviewed the research and concluded there are no health conditions for which there is reliable evidence that homeopathy is effective. The UK NHS and the US National Center for Complementary and Integrative Health give similar summaries.' },
          { type: 'p', text: 'Some people say they feel better after homeopathic consultations. Possible reasons include the long, personal consultation, natural recovery over time, and the placebo effect. These benefits are real for some people, but they are different from a medicine treating the disease itself.' },
          { type: 'callout', tone: 'warning', title: 'Important', text: 'Do not use homeopathy instead of treatment that has been shown to work, especially for serious, long-term or worsening illness, and never stop a prescribed medicine without speaking to the doctor who prescribed it.' },
        ],
      },
      {
        heading: 'Is homeopathy safe?',
        blocks: [
          { type: 'p', text: 'Highly diluted remedies are unlikely to cause direct harm. The bigger risk is delay: using homeopathy instead of getting a diagnosis or proven treatment. Some products sold as "homeopathic" are not highly diluted and may contain active ingredients, so always tell your doctor about everything you take.' },
        ],
      },
      {
        heading: 'Who might choose a homeopathic consultation?',
        blocks: [
          { type: 'ul', items: [
            'People who want a long, detailed conversation about their health.',
            'People with minor, self-limiting complaints who also have access to regular medical care.',
            'People who want to discuss homeopathy alongside — not instead of — treatment from their regular doctor.',
          ] },
        ],
      },
    ],
    faqs: [
      { question: 'Is homeopathy the same as herbal medicine?', answer: 'No. Herbal medicines contain measurable amounts of plant substances. Homeopathic remedies are usually highly diluted.' },
      { question: 'Can I take homeopathy with my regular medicines?', answer: 'Tell both doctors about everything you take. Do not stop or change prescribed medicine on your own.' },
      { question: 'Is homeopathy legal in India?', answer: 'Yes. It is a recognised system, and practitioners must be registered with the relevant homoeopathy register.' },
    ],
    sources: [SRC.nhmrc, SRC.nhs, SRC.nccih, SRC.nch, SRC.ayush],
    related: ['guides/homeopathy-evidence-and-limitations', 'guides/first-homeopathy-consultation', 'hi/homeopathy-kya-hai'],
    translations: { hi: 'hi/homeopathy-kya-hai' },
    cta: 'consultation-guide',
  },
  {
    ...COMMON,
    id: 'EDU-002',
    slug: 'homeopathy-evidence-and-limitations',
    type: 'evidence',
    pillar: 'education-evidence',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'Homeopathy: Evidence, Limitations and Safe Use',
    h1: 'Homeopathy: What the Proof Says, and What It Cannot Do',
    metaDescription: 'What major health bodies say about the evidence for homeopathy, its limitations, and how to use it safely alongside proven medical care.',
    primaryKeyword: 'homeopathy evidence',
    secondaryKeywords: ['is homeopathy effective', 'homeopathy limitations', 'homeopathy placebo', 'homeopathy side effects'],
    clusterId: 'CL-EDU-02',
    intent: 'Evidence and safety research',
    funnelStage: 'Option evaluation',
    summary:
      'Major reviews, including Australia\'s NHMRC (2015), found no reliable evidence that homeopathy is effective for any health condition. Homeopathy should not be used for serious or emergency conditions, and should not replace proven treatment. If you choose it, keep your regular doctor involved.',
    sections: [
      {
        heading: 'What major health bodies say',
        blocks: [
          { type: 'table', headers: ['Organisation', 'Summary of position'], rows: [
            ['NHMRC, Australia (2015)', 'No health conditions with reliable evidence that homeopathy is effective. Warns against delaying proven treatment.'],
            ['NHS, United Kingdom', 'No good-quality evidence that homeopathy is effective for any health condition.'],
            ['NCCIH, United States', 'Little evidence that homeopathy is effective for any specific condition; some products may contain active ingredients.'],
            ['Ministry of Ayush / NCH, India', 'Recognises and regulates homoeopathy as a system of medicine and its practitioners.'],
          ] },
          { type: 'p', text: 'These positions differ because some bodies assess clinical trial evidence while others regulate a recognised profession. Both facts can be true at the same time.' },
        ],
      },
      {
        heading: 'Known limitations',
        blocks: [
          { type: 'ul', items: [
            'Homeopathy cannot treat emergencies such as heart attack, stroke, severe breathing problems or serious injury.',
            'It is not a substitute for insulin, thyroid medicine, blood pressure medicine, antibiotics for serious infections, cancer treatment or vaccination.',
            'Improvement after a consultation may be due to natural recovery or the placebo effect.',
            'No treatment, including homeopathy, can guarantee results.',
          ] },
        ],
      },
      {
        heading: 'How to use homeopathy more safely',
        blocks: [
          { type: 'ol', items: [
            'Get a proper diagnosis first, especially for new, severe or lasting symptoms.',
            'Keep taking prescribed medicines unless the prescribing doctor changes them.',
            'Tell all your doctors what you are taking.',
            'Set a review point: if symptoms do not improve or get worse, see a medical doctor.',
            'Seek urgent care for warning signs — see our urgent care guide.',
          ] },
        ],
      },
    ],
    sources: [SRC.nhmrc, SRC.nhs, SRC.nccih, SRC.nch],
    related: ['guides/what-is-homeopathy', 'guides/when-to-seek-urgent-medical-care', 'guides/homeopathy-with-prescribed-medicines'],
    cta: 'consultation-guide',
  },
  {
    ...COMMON,
    id: 'CON-001',
    slug: 'first-homeopathy-consultation',
    type: 'consultation-guide',
    pillar: 'consultation',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'Your First Homeopathy Consultation: What to Expect',
    h1: 'What Happens at Your First Homeopathy Consultation',
    metaDescription: 'Step-by-step guide to a first homeopathic consultation at German Homoeopathic Clinic, Prayagraj: what the doctor asks, what to bring and what happens next.',
    primaryKeyword: 'first homeopathy consultation',
    secondaryKeywords: ['homeopathy consultation process', 'what does a homeopathic doctor ask', 'pehli consultation mein kya hota hai'],
    clusterId: 'CL-CON-01',
    intent: 'Consultation preparation',
    funnelStage: 'Appointment intent',
    summary:
      'A first homeopathic consultation is usually longer than a normal doctor visit. The doctor asks about your main problem, other symptoms, medical history, medicines, reports, sleep, diet and daily life. Bring your reports and a list of your medicines. You should also be told when you need tests or another doctor.',
    sections: [
      {
        heading: 'Before the visit',
        blocks: [
          { type: 'ul', items: [
            'Contact the clinic to ask about availability and timings.',
            'Write down your main problem, when it started and what makes it better or worse.',
            'Collect your recent reports, prescriptions and a list of all medicines and supplements.',
          ] },
        ],
      },
      {
        heading: 'During the consultation',
        blocks: [
          { type: 'p', text: 'The doctor will ask detailed questions. Common topics include:' },
          { type: 'ul', items: [
            'Your main complaint: what, where, since when, how often, how severe.',
            'Past illnesses, operations and family health history.',
            'Current medicines, allergies and test results.',
            'Sleep, appetite, digestion, stress and daily routine.',
          ] },
          { type: 'p', text: 'You can ask questions too. It is reasonable to ask what to expect, how long before a review, what the costs are and what to do if things get worse.' },
        ],
      },
      {
        heading: 'After the consultation',
        blocks: [
          { type: 'ul', items: [
            'Follow the instructions you were given and note any changes in a symptom diary.',
            'Keep taking medicines prescribed by your other doctors.',
            'Go to a hospital or call 112 if you develop warning signs.',
          ] },
        ],
      },
      {
        heading: 'Questions to ask the doctor',
        blocks: [
          { type: 'ul', items: [
            'What is your qualification and registration number?',
            'Do I need any tests or a specialist opinion first?',
            'When should I see improvement, and what if I do not?',
            'Is this safe with my current medicines?',
            'What are the consultation and medicine charges?',
          ] },
        ],
      },
    ],
    sources: [SRC.medlineCheckup, SRC.telemed],
    related: ['guides/what-to-bring-to-your-appointment', 'guides/symptom-diary', 'guides/how-to-choose-a-homeopathic-doctor'],
    cta: 'appointment',
  },
  {
    ...COMMON,
    id: 'CON-002',
    slug: 'what-to-bring-to-your-appointment',
    type: 'preparation-guide',
    pillar: 'consultation',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'What to Bring to Your Doctor Appointment: Checklist',
    h1: 'What to Bring to Your Appointment',
    metaDescription: 'A simple checklist of reports, medicines and notes to bring to your consultation so the doctor gets a complete picture of your health.',
    primaryKeyword: 'what to bring to doctor appointment',
    secondaryKeywords: ['medical reports to carry', 'doctor ke paas kaun si reports le jaayein'],
    clusterId: 'CL-CON-02',
    intent: 'Consultation preparation',
    funnelStage: 'Appointment intent',
    summary: 'Bring a photo ID, all recent test reports, current prescriptions, the actual medicine strips or bottles, a short written symptom history and your questions. This helps the doctor avoid unsafe combinations and repeat tests.',
    sections: [
      {
        heading: 'Checklist',
        blocks: [
          { type: 'ul', items: [
            'Recent blood tests, scans, X-rays and discharge summaries (latest first).',
            'Current prescriptions from all doctors.',
            'Medicine strips or bottles, including supplements and home remedies.',
            'A short timeline of your symptoms (see the symptom diary guide).',
            'Your list of questions.',
            'For a child: vaccination card and growth records if available.',
          ] },
        ],
      },
      {
        heading: 'Why it matters',
        blocks: [
          { type: 'p', text: 'Reports show what has already been checked. The medicine list helps the doctor avoid interactions and duplication. A written timeline saves time and makes it less likely that something important is forgotten.' },
        ],
      },
    ],
    sources: [SRC.medlineCheckup],
    related: ['guides/first-homeopathy-consultation', 'guides/symptom-diary'],
    cta: 'appointment',
  },
  {
    ...COMMON,
    id: 'SYM-001',
    slug: 'when-to-seek-urgent-medical-care',
    type: 'symptom-question',
    pillar: 'symptoms',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'When to Go to Hospital Immediately: Warning Signs',
    h1: 'Warning Signs That Need Urgent Medical Care',
    metaDescription: 'Symptoms that need emergency care now, not a homeopathy appointment: chest pain, stroke signs, breathing problems, heavy bleeding and more. Call 112.',
    primaryKeyword: 'when to go to hospital emergency',
    secondaryKeywords: ['emergency warning signs', 'kab turant hospital jaana chahiye', 'red flag symptoms'],
    clusterId: 'CL-SYM-01',
    intent: 'Symptom informational (safety)',
    funnelStage: 'Problem understanding',
    summary: 'Call 112 or go to the nearest hospital emergency department straight away for chest pain, signs of stroke, severe difficulty breathing, fainting, heavy bleeding, a seizure, severe allergic reaction, severe injury or thoughts of harming yourself. Do not wait for a clinic appointment.',
    sections: [
      {
        heading: 'Go to emergency now if you notice',
        blocks: [
          { type: 'callout', tone: 'danger', title: 'Emergency: call 112', text: 'These symptoms need hospital care immediately. Do not wait for a clinic or online consultation.' },
          { type: 'ul', items: [
            'Chest pain, pressure or tightness, especially spreading to the arm, jaw or back, or with sweating or breathlessness.',
            'Stroke signs (FAST): Face drooping, Arm weakness, Speech difficulty — Time to call 112.',
            'Severe difficulty breathing, lips turning blue, or cannot speak in full sentences.',
            'Fainting, confusion, or a seizure (fit).',
            'Heavy bleeding that does not stop, or vomiting/coughing blood.',
            'Severe allergic reaction: swelling of face or throat, trouble breathing.',
            'Sudden, severe headache — "the worst ever".',
            'Severe abdominal pain, especially with fever or vomiting.',
            'Thoughts of harming yourself or others.',
          ] },
        ],
      },
      {
        heading: 'Children: get urgent help if a child',
        blocks: [
          { type: 'ul', items: [
            'Is very drowsy, floppy or hard to wake.',
            'Is breathing fast or with effort, or making grunting sounds.',
            'Has a fever under 3 months of age, or a rash that does not fade when pressed.',
            'Is not feeding or passing very little urine.',
          ] },
        ],
      },
      {
        heading: 'See a doctor soon (within a day or two) if',
        blocks: [
          { type: 'ul', items: [
            'Fever lasts more than 3 days.',
            'Unexplained weight loss, a new lump, or blood in stool or urine.',
            'Symptoms keep getting worse despite treatment.',
          ] },
        ],
      },
    ],
    sources: [SRC.nhsAE, SRC.nhsStroke, SRC.nhsHeart],
    related: ['hi/turant-hospital-kab-jaayein', 'guides/homeopathy-evidence-and-limitations'],
    translations: { hi: 'hi/turant-hospital-kab-jaayein' },
    cta: 'none',
  },
  {
    ...COMMON,
    id: 'BLG-001',
    slug: 'how-to-choose-a-homeopathic-doctor',
    type: 'comparison',
    pillar: 'clinic-doctor',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'Best Homeopathic Doctor in Prayagraj (Allahabad)? 10 Checks Before You Choose',
    h1: 'Looking for the Best Homeopathic Doctor in Prayagraj (Allahabad)? How to Choose',
    metaDescription: 'Searching for the best homeopathy doctor in Allahabad or Prayagraj? Use these 10 checks: registration, qualification, honest claims, clear fees, reviews and willingness to refer.',
    primaryKeyword: 'best homeopathic doctor in prayagraj',
    secondaryKeywords: ['best homeopathy doctor in allahabad', 'top homeopathic doctor prayagraj', 'top 10 homeopathy doctor allahabad', 'how to choose homeopathic doctor', 'good homeopathic doctor near me', 'experienced homeopathic doctor allahabad', 'questions to ask homeopath'],
    clusterId: 'CL-LOC-03',
    intent: 'Doctor comparison',
    funnelStage: 'Doctor/clinic selection',
    summary: 'There is no official ranking of the "best" or "top 10" homeopathic doctors in Prayagraj (Allahabad). The best doctor for you is one who is registered, shows a real qualification, explains fees clearly, avoids promises of "permanent cure", asks for your reports and medicines, and tells you when you need another doctor. Use online ratings to find names, then check these points yourself.',
    sections: [
      {
        heading: 'Is there an official "best homeopathy doctor in Allahabad" list?',
        blocks: [
          { type: 'p', text: 'No. Government bodies do not rank doctors. "Best", "top 3", "top 5" or "top 10" lists online are made by directories, advertisers or individual websites using their own rules, and some listings are paid. A doctor calling themselves "the best" is a marketing claim, not a qualification.' },
          { type: 'p', text: 'That does not make the search useless. It means "best" should mean best for you: safe, honest, qualified and easy to reach. The checks below help you judge that.' },
        ],
      },
      {
        heading: '10 checks before you choose a homeopathic doctor in Prayagraj',
        blocks: [
          { type: 'ol', items: [
            'Registration: ask for the registration number and the register (State Board / Central Register of Homoeopathy).',
            'Qualification: BHMS (Bachelor of Homoeopathic Medicine and Surgery) or higher, from a recognised college.',
            'Real experience: years in practice should be something the doctor can show, not just a number on a banner.',
            'Honest claims: no "100% cure", "permanent cure", "no side effects" or "no surgery ever".',
            'Asks about everything you take: prescriptions, supplements and reports.',
            'Never tells you to stop insulin, thyroid, blood pressure, asthma or other prescribed medicine.',
            'Tells you when you need tests, a specialist or a hospital.',
            'Clear fees for consultation and medicines, explained before you start.',
            'Easy to reach: clinic address, timings and a working phone number you can verify.',
            'Reviews on independent platforms (for example Google Maps), read for detail rather than star count alone.',
          ] },
        ],
      },
      {
        heading: 'Checklist table',
        blocks: [
          { type: 'table', headers: ['Check', 'Why it matters', 'How to check'], rows: [
            ['Registration', 'Only registered practitioners may practise', 'Ask for the registration number and register name'],
            ['Qualification', 'BHMS is the standard degree', 'Certificate displayed in clinic or on request'],
            ['Honest claims', 'Promises of guaranteed or permanent cure are a red flag', 'Read the website and listen to how options are explained'],
            ['Asks about your medicines', 'Avoids unsafe changes to your treatment', 'Do they ask for reports and prescriptions?'],
            ['Refers when needed', 'Serious conditions need medical care', 'Ask: "When would you send me to another doctor?"'],
            ['Clear fees', 'Avoids surprises', 'Ask for consultation and medicine charges upfront'],
          ] },
        ],
      },
      {
        heading: 'Red flags',
        blocks: [
          { type: 'ul', items: [
            '"100% cure", "permanent cure" or "no side effects ever" claims.',
            'Advice to stop insulin, thyroid, blood pressure or other prescribed medicine.',
            'Pressure to pay for long packages upfront.',
            'Refusal to share qualification or registration details.',
          ] },
        ],
      },
      {
        heading: 'About "best doctor" and "top 10" lists',
        blocks: [
          { type: 'p', text: 'Many "top 10" lists are paid directories or ranked by their own rules. Use them to find names, then check registration, read independent reviews and judge the consultation yourself.' },
        ],
      },
      {
        heading: 'Allahabad or Prayagraj: are they the same?',
        blocks: [
          { type: 'p', text: 'Yes. The city was officially renamed Prayagraj in 2018, but many people still search for "Allahabad". A doctor "in Allahabad" and "in Prayagraj" is in the same city. Check the exact clinic address and locality (for example Dhoomanganj, Mundera or Kareli) before you travel.' },
        ],
      },
      {
        heading: 'Questions to ask at your first visit',
        blocks: [
          { type: 'ul', items: [
            'What is your qualification and registration number?',
            'What can a homeopathic consultation realistically help with in my case, and what can it not do?',
            'Do I need any tests or another doctor first?',
            'How will we know if this is not working, and what happens then?',
            'What are the fees for consultation, medicines and follow-ups?',
          ] },
        ],
      },
    ],
    faqs: [
      { question: 'Who is the best homeopathic doctor in Allahabad?', answer: 'There is no official ranking. The right doctor for you is registered, qualified, honest about what homeopathy can and cannot do, asks about your medicines and reports, and refers you when needed. Use the 10 checks on this page.' },
      { question: 'Are "top 10 homeopathy doctors in Prayagraj" lists reliable?', answer: 'They can help you find names, but they are made by directories or websites using their own rules, and some are paid. Check registration and independent reviews yourself.' },
      { question: 'How do I check a homeopathic doctor\'s registration?', answer: 'Ask the doctor for their registration number and which register it is on (State Board or Central Register of Homoeopathy). The National Commission for Homoeopathy regulates homoeopathic practice in India.' },
      { question: 'Is a homeopathic doctor near me better?', answer: 'Being close helps with follow-ups, but safety and honesty matter more. Choose the nearest doctor who also passes the checks above.' },
    ],
    sources: [SRC.nch, SRC.nhmrc, SRC.medlineEvaluate],
    related: ['guides/first-homeopathy-consultation', 'guides/homeopathy-evidence-and-limitations'],
    translations: { 'hi-Latn': 'guides/homeopathy-doctor-kaise-chune' },
    cta: 'appointment',
  },
  {
    ...COMMON,
    id: 'EDU-003',
    slug: 'homeopathy-with-prescribed-medicines',
    type: 'evidence',
    pillar: 'education-evidence',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'Can I Take Homeopathy With My Prescribed Medicines?',
    h1: 'Homeopathy and Your Prescribed Medicines',
    metaDescription: 'Why you should not stop prescribed medicines when starting homeopathy, and how to keep all your doctors informed.',
    primaryKeyword: 'homeopathy with allopathy together',
    secondaryKeywords: ['can i take homeopathy and allopathy together', 'homeopathy aur allopathy ek saath'],
    clusterId: 'CL-EDU-03',
    intent: 'Evidence and safety research',
    funnelStage: 'Option evaluation',
    summary: 'Do not stop or reduce prescribed medicines such as insulin, thyroid, blood pressure, epilepsy, asthma or heart medicines because you start homeopathy. Tell every doctor what you take, and let the prescribing doctor decide any change.',
    sections: [
      {
        heading: 'The safe rule',
        blocks: [
          { type: 'callout', tone: 'warning', text: 'Only the doctor who prescribed a medicine should change or stop it. Stopping some medicines suddenly can be dangerous.' },
          { type: 'ul', items: [
            'Bring a full list of medicines to every consultation.',
            'Tell your regular doctor about any homeopathic or herbal products.',
            'Keep follow-up tests (for example blood sugar or thyroid tests) as advised by your regular doctor.',
          ] },
        ],
      },
    ],
    sources: [SRC.nccih, SRC.nhs],
    related: ['guides/homeopathy-evidence-and-limitations', 'guides/what-to-bring-to-your-appointment'],
    cta: 'consultation-guide',
  },
  {
    ...COMMON,
    id: 'CON-003',
    slug: 'symptom-diary',
    type: 'preparation-guide',
    pillar: 'consultation',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'How to Keep a Symptom Diary Before Your Consultation',
    h1: 'How to Keep a Symptom Diary',
    metaDescription: 'A simple daily template to track symptoms, triggers, sleep, food and medicines so your doctor can understand your problem clearly.',
    primaryKeyword: 'symptom diary',
    secondaryKeywords: ['health diary template', 'symptom timeline before doctor visit'],
    clusterId: 'CL-CON-03',
    intent: 'Follow-up and care',
    funnelStage: 'Existing patient support',
    summary: 'Note each day: the symptom, its severity from 0 to 10, time of day, possible triggers, food, sleep, stress and any medicine taken. Bring two to four weeks of notes to your appointment.',
    sections: [
      {
        heading: 'Daily template',
        blocks: [
          { type: 'table', headers: ['Date', 'Symptom', 'Severity (0–10)', 'Time / duration', 'Possible trigger', 'Medicines taken', 'Notes'], rows: [
            ['10 Dec', 'Headache', '6', 'Evening, 3 hours', 'Skipped lunch', 'Paracetamol 500 mg', 'Better after sleep'],
          ] },
        ],
      },
      {
        heading: 'Tips',
        blocks: [
          { type: 'ul', items: [
            'Write at the same time each day.',
            'Keep it short. A phone notes app works well.',
            'Record good days too — they help show patterns.',
            'Do not use the diary to delay care if warning signs appear.',
          ] },
        ],
      },
    ],
    sources: [SRC.medlineCheckup],
    related: ['guides/first-homeopathy-consultation', 'guides/what-to-bring-to-your-appointment'],
    cta: 'appointment',
  },
];
