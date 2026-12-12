import type { ContentPage, Section, Source } from '@/lib/content/types';
import { SRC } from '@/lib/content/sources';

/**
 * Medicine guides (seo/ai-search/MEDICINE_GUIDE_STANDARD.md).
 * Each guide keeps four kinds of statement apart: traditional homeopathic use,
 * research evidence, safety facts, and the doctor's view (empty until the doctor
 * writes or approves one). No reviewer is named until a real review happens.
 */

const D = '2026-12-12';
const src = (title: string, publisher: string, url: string): Source => ({ title, publisher, url, accessed: D });

const S = {
  arnicaMedline: src('Arnica', 'MedlinePlus, U.S. National Library of Medicine', 'https://medlineplus.gov/druginfo/natural/721.html'),
  arnicaReview: src('Efficacy of homeopathic arnica: a systematic review of placebo-controlled clinical trials (Arch Surg 1998)', 'PubMed', 'https://pubmed.ncbi.nlm.nih.gov/9820349/'),
  belladonnaMedline: src('Belladonna', 'MedlinePlus, U.S. National Library of Medicine', 'https://medlineplus.gov/druginfo/natural/531.html'),
  fdaTeething: src('Laboratory Analysis of Homeopathic Teething Tablets', 'U.S. Food and Drug Administration', 'https://www.fda.gov/drugs/information-drug-class/laboratory-analysis-homeopathic-teething-tablets'),
  poisonIvy: src('Poison ivy, oak, sumac', 'MedlinePlus Medical Encyclopedia', 'https://medlineplus.gov/ency/article/002886.htm'),
  gelsemium: src('Gelsemium sempervirens (Atlas of Poisonous Plants in Hong Kong)', 'Hospital Authority Toxicology Reference Laboratory, Hong Kong', 'https://www3.ha.org.hk/toxicplant/en/gelsemium_sempervirens.html'),
  thujone: src('Thujone and thujone-containing herbal medicinal and botanical products: toxicological assessment (Regul Toxicol Pharmacol 2013)', 'PubMed', 'https://pubmed.ncbi.nlm.nih.gov/23201408/'),
  pcimh: src('Pharmacopoeia Commission for Indian Medicine and Homoeopathy (publishes the Homoeopathic Pharmacopoeia of India)', 'Ministry of Ayush, Government of India', 'https://pcimh.gov.in/'),
};

const EVIDENCE_LINE =
  'Large reviews of homeopathy, such as the 2015 review by Australia\'s National Health and Medical Research Council, found no good-quality proof that homeopathic medicines work better than a dummy pill (placebo) for any health problem. Health agencies such as the NHS (UK) and NCCIH (USA) say the same.';

const POTENCY: Section = {
  heading: 'What do 6C, 30C and 200C mean?',
  blocks: [
    { type: 'p', text: 'Homeopathic medicines are made by mixing a starting substance with water or alcohol again and again. "C" means each step dilutes it 100 times. 6C is diluted 100 times, six times over. At 12C and above, it is very likely that not one molecule of the starting substance is left.' },
    { type: 'p', text: '"Q" or "mother tincture" is different. It is a strong liquid made straight from the plant, usually in alcohol. It is not diluted, so a poisonous plant stays poisonous in Q form.' },
  ],
};

const STANDARD_SAFETY = [
  'Do not stop or change any medicine your doctor gave you.',
  'Do not use homeopathy instead of hospital care for chest pain, breathing trouble, high fever in a baby, fits, heavy bleeding or a bad injury. Call 112 or go to hospital.',
  'Ask a doctor before giving any medicine to a baby, or using it when pregnant or breastfeeding.',
  'Mother tinctures (Q) contain alcohol. Keep them away from children.',
];

const NO_DOCTOR_VIEW: Section = {
  heading: 'Doctor\'s view',
  blocks: [{ type: 'p', text: 'This guide has not yet been checked by a doctor at the clinic. When Dr. Adnan Ahmad reviews it, their own comments will appear here with their name and the date.' }],
};

const RELATED = [
  'guides/what-is-homeopathy',
  'guides/homeopathic-medicine-safety-and-quality',
  'guides/homeopathy-evidence-and-limitations',
  'guides/homeopathy-with-prescribed-medicines',
  'guides/when-to-seek-urgent-medical-care',
];

interface Med {
  id: string;
  slug: string;
  name: string;
  title: string;
  h1: string;
  metaDescription: string;
  keyword: string;
  keywords: string[];
  summary: string;
  what: string[];
  source: string[];
  traditional: string[];
  research: string;
  safety: string[];
  myths: string[];
  faqs: { question: string; answer: string }[];
  sources: Source[];
  relatedMeds: string[];
}

function med(m: Med): ContentPage {
  return {
    author: 'German Homoeopathic Clinic editorial team',
    medicalReviewer: '',
    reviewedOn: '',
    publishedOn: D,
    updatedOn: D,
    nextReviewDue: '2027-12-12',
    status: 'awaiting-medical-review',
    indexable: true,
    route: 'guides',
    language: 'en',
    type: 'evidence',
    pillar: 'education-evidence',
    id: m.id,
    slug: m.slug,
    title: m.title,
    h1: m.h1,
    metaDescription: m.metaDescription,
    primaryKeyword: m.keyword,
    secondaryKeywords: m.keywords,
    clusterId: 'CL-MED-01',
    intent: 'Medicine information',
    funnelStage: 'Awareness',
    summary: m.summary,
    sections: [
      { heading: `What is ${m.name}?`, blocks: [{ type: 'p', text: m.what.join(' ') }] },
      { heading: `What is ${m.name} made from?`, blocks: [{ type: 'p', text: m.source.join(' ') }] },
      POTENCY,
      {
        heading: `What do homeopathy books say ${m.name} is used for?`,
        blocks: [
          { type: 'callout', tone: 'info', title: 'Traditional use, not proof', text: 'This section tells you what homeopathy books (called "materia medica") say. It does not mean the medicine has been proven to work for these problems.' },
          { type: 'ul', items: m.traditional },
        ],
      },
      { heading: `What does research show about ${m.name}?`, blocks: [{ type: 'p', text: m.research }, { type: 'p', text: EVIDENCE_LINE }] },
      { heading: `Is ${m.name} safe?`, blocks: [{ type: 'ul', items: [...m.safety, ...STANDARD_SAFETY] }] },
      { heading: `Common mistakes about ${m.name}`, blocks: [{ type: 'ul', items: m.myths }] },
      NO_DOCTOR_VIEW,
    ],
    faqs: m.faqs,
    sources: [...m.sources, SRC.nhmrc, SRC.nhs, SRC.nccih, S.pcimh],
    related: [...m.relatedMeds.map((s) => `guides/${s}`), ...RELATED],
    cta: 'consultation-guide',
  };
}

export const medicinePages: ContentPage[] = [
  med({
    id: 'MED-001',
    slug: 'arnica-montana-homeopathic-medicine',
    name: 'Arnica',
    title: 'Arnica Montana in Homeopathy: Uses, Safety, Evidence',
    h1: 'Arnica Montana in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Arnica montana is, how the homeopathic medicine is made, what it is used for in homeopathy, what research shows, and when it is not safe.',
    keyword: 'arnica homeopathic medicine',
    keywords: ['arnica montana 30', 'arnica 200 uses', 'arnica for bruises', 'arnica oil for hair', 'arnica side effects'],
    summary: 'Arnica montana is a yellow mountain flower from Europe. In homeopathy it is the most used medicine for bruises, sprains and muscle pain. A review of placebo-controlled trials found that homeopathic Arnica did not work better than a dummy pill. Arnica plant is poisonous if swallowed, so never take the undiluted plant, oil or mother tincture by mouth, and do not put it on broken skin.',
    what: ['Arnica montana (also called leopard\'s bane or mountain tobacco) is a plant of the daisy family. It grows in the mountains of Europe.', 'You can buy it as homeopathic pills (like Arnica 30C or 200C), as a mother tincture (Q), and as creams, gels and hair oils.'],
    source: ['Homeopathic Arnica is made from the whole fresh flowering plant, soaked in alcohol to make the mother tincture.', 'The mother tincture is then diluted many times to make pills and drops.'],
    traditional: ['Bruises and swelling after a fall or injury', 'Sore, tired muscles after hard work or exercise', 'Pain after dental work or surgery', 'Shock after an injury'],
    research: 'A 1998 review of placebo-controlled trials (published in Archives of Surgery) found that rigorous studies did not support the claim that homeopathic Arnica works better than a placebo. Arnica gel rubbed on the skin is a different, non-homeopathic product: MedlinePlus says it may help hand or knee arthritis pain, but there is no good proof for bruises.',
    safety: ['Arnica plant, oil and mother tincture are poisonous by mouth. They can cause vomiting, heart damage, bleeding and even death.', 'Do not put arnica gel or oil on broken skin or open wounds.', 'Avoid arnica during pregnancy and breastfeeding.', 'People allergic to daisies, marigolds or ragweed can get a skin allergy from arnica.', 'Stop arnica 2 weeks before surgery, and talk to your doctor if you take blood thinners.'],
    myths: ['"Natural means safe." Arnica plant is a poison when swallowed.', '"Arnica oil makes hair grow back." There is no good proof of this.', '"A higher number like 1M is stronger." In homeopathy, higher numbers are more diluted, not stronger chemically.'],
    faqs: [
      { question: 'What is Arnica 30 used for?', answer: 'Homeopathy books list it for bruises, sprains and sore muscles. Research has not shown it works better than a dummy pill.' },
      { question: 'Can I drink Arnica mother tincture?', answer: 'No. Arnica mother tincture is not diluted and the plant is poisonous by mouth. Do not swallow it.' },
      { question: 'Is arnica safe in pregnancy?', answer: 'MedlinePlus says to avoid arnica by mouth and on the skin during pregnancy and breastfeeding. Ask your doctor.' },
      { question: 'When should I see a doctor for a bruise or injury?', answer: 'Go to a doctor if you cannot move or put weight on the part, if there is a deformity, if swelling is large, or after any head injury.' },
    ],
    sources: [S.arnicaMedline, S.arnicaReview],
    relatedMeds: ['rhus-toxicodendron-homeopathic-medicine', 'bryonia-alba-homeopathic-medicine'],
  }),
  med({
    id: 'MED-002',
    slug: 'nux-vomica-homeopathic-medicine',
    name: 'Nux Vomica',
    title: 'Nux Vomica in Homeopathy: Uses, Safety, Evidence',
    h1: 'Nux Vomica in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Nux vomica is, why the raw seed is poisonous, what homeopathy books use it for, what research shows, and how to stay safe.',
    keyword: 'nux vomica homeopathic medicine',
    keywords: ['nux vomica 30 uses', 'nux vomica 200', 'nux vomica for acidity', 'nux vomica side effects', 'kuchla'],
    summary: 'Nux vomica is made from the seeds of the strychnine tree (kuchla in Hindi). The raw seeds contain strychnine, a strong poison. In homeopathy, Nux vomica is used for acidity, gas, constipation and hangover. There is no good-quality proof that homeopathic Nux vomica works better than a dummy pill. Never eat the seeds or take low-diluted forms without a doctor.',
    what: ['Nux vomica (Strychnos nux-vomica) is a tree that grows in India and South-East Asia. Its seed is called kuchla.', 'It is one of the most sold homeopathic medicines in India, as pills, drops and in mixed "combination" tonics.'],
    source: ['The homeopathic medicine is made from the dried seeds.', 'The seeds contain the alkaloids strychnine and brucine, which are poisonous to the nerves.'],
    traditional: ['Acidity, gas and indigestion after heavy food', 'Constipation with a feeling of not finishing', 'Hangover after alcohol', 'Irritability and poor sleep from stress'],
    research: 'There are no good-quality trials showing that homeopathic Nux vomica treats acidity, constipation or any other problem better than a placebo.',
    safety: ['Raw kuchla seed and strong (low-diluted) Nux vomica can cause strychnine poisoning: stiff muscles, painful spasms, fits and trouble breathing. This is an emergency.', 'Never use kuchla seed powder as a home remedy.', 'Ongoing acidity, vomiting blood, black stools, trouble swallowing or weight loss need a medical check-up, not self-treatment.'],
    myths: ['"Nux vomica is safe because it is homeopathic." Highly diluted pills contain almost nothing, but the raw seed and low dilutions can be dangerous.', '"It cures acidity from the root." No study shows this.', '"It helps you quit alcohol." There is no proof. Ask a doctor about real treatment for alcohol use.'],
    faqs: [
      { question: 'What is Nux vomica 30 used for?', answer: 'Homeopathy books list it for acidity, gas, constipation and hangover. Research has not shown it works better than a dummy pill.' },
      { question: 'Is Nux vomica poisonous?', answer: 'The raw seed is. It contains strychnine. Highly diluted homeopathic pills (like 30C) are very unlikely to contain any.' },
      { question: 'Can I take Nux vomica with my acidity tablets?', answer: 'Do not stop medicines your doctor gave you. Tell your doctor about every medicine you take.' },
      { question: 'When is acidity serious?', answer: 'See a doctor for chest pain, vomiting blood, black stools, trouble swallowing, weight loss, or acidity that does not settle in 2 weeks.' },
    ],
    sources: [],
    relatedMeds: ['sulphur-homeopathic-medicine', 'pulsatilla-homeopathic-medicine'],
  }),
  med({
    id: 'MED-003',
    slug: 'belladonna-homeopathic-medicine',
    name: 'Belladonna',
    title: 'Belladonna in Homeopathy: Uses, Safety, Evidence',
    h1: 'Belladonna in Homeopathy: What It Is and Why Safety Matters',
    metaDescription: 'What Belladonna is, why the plant is poisonous, the FDA teething tablet warning, what homeopathy uses it for, and what research shows.',
    keyword: 'belladonna homeopathic medicine',
    keywords: ['belladonna 30 uses', 'belladonna 200', 'belladonna for fever', 'belladonna side effects', 'deadly nightshade'],
    summary: 'Belladonna comes from deadly nightshade, a plant that contains atropine and is very poisonous. In homeopathy it is used for sudden fever, red face and throbbing headache. There is no good-quality proof it works better than a dummy pill. In the USA, the FDA found too much belladonna in some homeopathic teething tablets and warned parents not to use them. Fever in a baby needs a doctor.',
    what: ['Belladonna (Atropa belladonna) is called deadly nightshade. It is a bush with shiny black berries.', 'It is sold as homeopathic pills and drops, and is an ingredient in some mixed products, including teething products for babies.'],
    source: ['Homeopathic Belladonna is made from the whole plant at flowering time.', 'The plant contains atropine and related chemicals that block nerve signals. MedlinePlus says as few as 2 berries can kill a small child.'],
    traditional: ['Sudden high fever with a hot, red face', 'Throbbing headache', 'Sore throat that starts suddenly', 'Teething pain in babies'],
    research: 'There are no good-quality trials showing that homeopathic Belladonna treats fever, headache or any other problem better than a placebo.',
    safety: ['Belladonna poisoning causes a fast heartbeat, fever, dry mouth, blurred vision, confusion, fits and coma.', 'In 2017 the US FDA tested homeopathic teething tablets and found some contained far more belladonna than the label said. It linked these products to serious harm in babies.', 'Never give belladonna products to babies for teething.', 'A baby under 3 months with any fever, or any child who is very sleepy, has a fit or will not drink, needs a doctor now.'],
    myths: ['"Homeopathic means there is no plant in it." Low dilutions and poorly made products can contain real belladonna.', '"Belladonna brings fever down." There is no proof. Paracetamol at the right dose and finding the cause of fever is what matters.'],
    faqs: [
      { question: 'What is Belladonna 30 used for?', answer: 'Homeopathy books list it for sudden fever, red face and throbbing headache. Research has not shown it works better than a dummy pill.' },
      { question: 'Is Belladonna safe for babies?', answer: 'Do not give belladonna products to babies. The FDA found some teething tablets had unsafe amounts.' },
      { question: 'What should I do for fever in a child?', answer: 'Give fluids and see a doctor. Go to hospital fast if the child is under 3 months, has a fit, a rash that does not fade, or is very drowsy.' },
      { question: 'Is belladonna the same as atropine?', answer: 'Atropine is one of the chemicals in the belladonna plant. Doctors use measured atropine in hospitals. Raw plant amounts are not controlled.' },
    ],
    sources: [S.belladonnaMedline, S.fdaTeething],
    relatedMeds: ['gelsemium-homeopathic-medicine', 'bryonia-alba-homeopathic-medicine'],
  }),
  med({
    id: 'MED-004',
    slug: 'bryonia-alba-homeopathic-medicine',
    name: 'Bryonia',
    title: 'Bryonia Alba in Homeopathy: Uses, Safety, Evidence',
    h1: 'Bryonia Alba in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Bryonia alba is, how it is made, what homeopathy books use it for (dry cough, joint pain), what research shows, and safety.',
    keyword: 'bryonia homeopathic medicine',
    keywords: ['bryonia 30 uses', 'bryonia alba 200', 'bryonia for cough', 'bryonia for joint pain'],
    summary: 'Bryonia alba (white bryony) is a climbing plant whose root is poisonous when raw. In homeopathy it is used for dry cough, fever and joint pain that is worse with movement. There is no good-quality proof it works better than a dummy pill. A cough for more than 3 weeks, or joint pain with swelling, needs a doctor.',
    what: ['Bryonia alba is a climbing plant of the gourd family, found in Europe and West Asia.', 'It is sold as homeopathic pills and drops, alone or in cough and fever mixtures.'],
    source: ['The homeopathic medicine is made from the fresh root, collected before the plant flowers.', 'The raw root contains bitter chemicals (cucurbitacins) that cause strong vomiting and diarrhoea.'],
    traditional: ['Dry, painful cough that is worse when moving', 'Fever with great thirst', 'Joint pain that is better when lying still', 'Headache that is worse with movement'],
    research: 'There are no good-quality trials showing that homeopathic Bryonia treats cough, fever or joint pain better than a placebo.',
    safety: ['Never eat the raw root. It can cause severe vomiting, diarrhoea and dehydration.', 'A cough longer than 3 weeks can be tuberculosis (TB) and needs a sputum test.', 'Hot, red, swollen joints need a doctor soon.'],
    myths: ['"Bryonia cures pneumonia." Pneumonia needs a doctor and often antibiotics.', '"It is safe for everyone because it is diluted." Low dilutions and mixed products can still hold plant material.'],
    faqs: [
      { question: 'What is Bryonia 30 used for?', answer: 'Homeopathy books list it for dry cough, fever and joint pain worse with movement. Research has not shown it works better than a dummy pill.' },
      { question: 'When is a cough serious?', answer: 'See a doctor for a cough over 3 weeks, blood in phlegm, breathlessness, chest pain, weight loss or night sweats.' },
      { question: 'Can I take Bryonia with my cough syrup?', answer: 'Tell your doctor about every medicine you take. Do not stop prescribed medicines.' },
    ],
    sources: [],
    relatedMeds: ['belladonna-homeopathic-medicine', 'rhus-toxicodendron-homeopathic-medicine'],
  }),
  med({
    id: 'MED-005',
    slug: 'rhus-toxicodendron-homeopathic-medicine',
    name: 'Rhus Tox',
    title: 'Rhus Tox in Homeopathy: Uses, Safety, Evidence',
    h1: 'Rhus Toxicodendron (Rhus Tox) in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Rhus tox is (it comes from poison ivy), what homeopathy books use it for, what research shows about joint pain, and safety.',
    keyword: 'rhus tox homeopathic medicine',
    keywords: ['rhus tox 30 uses', 'rhus tox 200', 'rhus tox for joint pain', 'rhus tox for back pain'],
    summary: 'Rhus tox is made from poison ivy, a plant whose oil (urushiol) causes an itchy, blistering rash. In homeopathy it is used for stiff joints and back pain that feel better after moving. There is no good-quality proof it works better than a dummy pill. Joint pain with swelling, fever or a red hot joint needs a doctor.',
    what: ['Rhus toxicodendron (now called Toxicodendron pubescens) is poison ivy, a plant from North America.', 'It is sold as homeopathic pills, drops and in pain-relief mixtures.'],
    source: ['The medicine is made from the fresh leaves.', 'The plant oil, urushiol, is what causes the poison ivy rash. MedlinePlus explains that touching any part of the plant can cause it.'],
    traditional: ['Joint and muscle stiffness that is worse on first moving and better with movement', 'Back pain after lifting or getting wet', 'Sprains', 'Itchy blister rashes'],
    research: 'There are no good-quality trials showing that homeopathic Rhus tox treats joint pain, back pain or rashes better than a placebo.',
    safety: ['Mother tincture and creams with Rhus tox can cause a skin rash in people sensitive to poison ivy.', 'A sudden hot, red, swollen joint can be an infection or gout and needs a doctor the same day.', 'Back pain with weakness in the legs, or loss of bladder or bowel control, is an emergency.'],
    myths: ['"Rhus tox cures arthritis." No study shows this. Rheumatoid arthritis needs early treatment to protect the joints.', '"It has no side effects." Low dilutions and creams can cause skin reactions.'],
    faqs: [
      { question: 'What is Rhus tox 30 used for?', answer: 'Homeopathy books list it for stiff joints and back pain that ease with movement. Research has not shown it works better than a dummy pill.' },
      { question: 'Can Rhus tox replace my arthritis medicine?', answer: 'No. Do not stop medicines for rheumatoid arthritis. Delay can damage joints for life.' },
      { question: 'When is back pain an emergency?', answer: 'Go to hospital if back pain comes with leg weakness, numbness around the private parts, or loss of bladder or bowel control.' },
    ],
    sources: [S.poisonIvy],
    relatedMeds: ['arnica-montana-homeopathic-medicine', 'bryonia-alba-homeopathic-medicine'],
  }),
  med({
    id: 'MED-006',
    slug: 'pulsatilla-homeopathic-medicine',
    name: 'Pulsatilla',
    title: 'Pulsatilla in Homeopathy: Uses, Safety, Evidence',
    h1: 'Pulsatilla in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Pulsatilla is, how it is made, what homeopathy books use it for, what research shows, and safety for women and children.',
    keyword: 'pulsatilla homeopathic medicine',
    keywords: ['pulsatilla 30 uses', 'pulsatilla 200', 'pulsatilla for periods', 'pulsatilla for cold'],
    summary: 'Pulsatilla comes from the pasque flower, a plant that is irritating and harmful when fresh. In homeopathy it is used for colds with thick mucus, period problems and indigestion from rich food. There is no good-quality proof it works better than a dummy pill. Missed periods, very heavy bleeding or pelvic pain need a doctor.',
    what: ['Pulsatilla (Pulsatilla pratensis or nigricans) is the pasque flower, a purple flower from Europe.', 'It is sold as homeopathic pills and drops.'],
    source: ['The medicine is made from the whole fresh plant when it flowers.', 'The fresh plant contains an irritating chemical that can blister skin and upset the stomach.'],
    traditional: ['Colds with thick yellow-green mucus', 'Late, scanty or irregular periods', 'Indigestion after rich or fatty food', 'Moods that change quickly, weepiness'],
    research: 'There are no good-quality trials showing that homeopathic Pulsatilla treats period problems, colds or any other condition better than a placebo.',
    safety: ['Do not use the fresh plant or mother tincture by mouth.', 'Missed periods can mean pregnancy, thyroid problems or PCOS. Take a pregnancy test and see a doctor.', 'Very heavy bleeding, fainting or severe lower belly pain needs urgent care.'],
    myths: ['"Pulsatilla fixes PCOS." There is no proof. PCOS needs a proper check-up.', '"It is only for women." Homeopathy books describe it for anyone; the proof question is the same.'],
    faqs: [
      { question: 'What is Pulsatilla 30 used for?', answer: 'Homeopathy books list it for colds with thick mucus, irregular periods and indigestion. Research has not shown it works better than a dummy pill.' },
      { question: 'Can Pulsatilla bring on periods?', answer: 'There is no proof. If your period is late, take a pregnancy test and see a doctor.' },
      { question: 'Is Pulsatilla safe in pregnancy?', answer: 'Ask a doctor before taking any medicine in pregnancy.' },
    ],
    sources: [],
    relatedMeds: ['calcarea-carbonica-homeopathic-medicine', 'nux-vomica-homeopathic-medicine'],
  }),
  med({
    id: 'MED-007',
    slug: 'calcarea-carbonica-homeopathic-medicine',
    name: 'Calcarea Carb',
    title: 'Calcarea Carbonica in Homeopathy: Uses and Evidence',
    h1: 'Calcarea Carbonica (Calcarea Carb) in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Calcarea carbonica is (oyster shell calcium), what homeopathy uses it for, what research shows, and why it is not a calcium supplement.',
    keyword: 'calcarea carb homeopathic medicine',
    keywords: ['calcarea carb 30 uses', 'calcarea carb 200', 'calcarea carb for children', 'calcarea carb for weight'],
    summary: 'Calcarea carbonica is made from the inner layer of oyster shells, which is mostly calcium carbonate (chalk). In homeopathy it is used for slow growth in children, tiredness and weight gain. There is no good-quality proof it works better than a dummy pill. Diluted Calcarea carb does not give your body calcium.',
    what: ['Calcarea carbonica (also called Calcarea ostrearum) is calcium carbonate taken from oyster shells.', 'It is one of the oldest homeopathic medicines and is sold as pills and drops.'],
    source: ['It is made from the soft white middle layer of oyster shells.', 'Because it is not a plant, it is not made as a mother tincture. It is ground with milk sugar and then diluted.'],
    traditional: ['Children who are slow to walk or teethe', 'Tiredness, feeling cold, sweating on the head', 'Weight gain', 'Anxiety'],
    research: 'There are no good-quality trials showing that homeopathic Calcarea carbonica treats any condition better than a placebo.',
    safety: ['Calcarea carb 30C is not a calcium supplement. It contains almost no calcium. If a doctor says you need calcium or vitamin D, take what they prescribe.', 'A child who is slow to walk, talk or grow needs a check-up with a child doctor.', 'Tiredness and weight gain can be from low thyroid, anaemia or diabetes. Simple blood tests can find these.'],
    myths: ['"Calcarea carb makes bones strong." Diluted pills do not add calcium.', '"It helps you lose weight." There is no proof.'],
    faqs: [
      { question: 'What is Calcarea carb used for?', answer: 'Homeopathy books list it for slow growth in children, tiredness and weight gain. Research has not shown it works better than a dummy pill.' },
      { question: 'Is Calcarea carb the same as a calcium tablet?', answer: 'No. Calcium tablets give measured calcium. Calcarea carb 30C is diluted so much that almost no calcium is left.' },
      { question: 'Which tests help if I always feel tired?', answer: 'A doctor may check blood count (Hb), thyroid (TSH), sugar and vitamin levels.' },
    ],
    sources: [],
    relatedMeds: ['sulphur-homeopathic-medicine', 'pulsatilla-homeopathic-medicine'],
  }),
  med({
    id: 'MED-008',
    slug: 'sulphur-homeopathic-medicine',
    name: 'Sulphur',
    title: 'Sulphur in Homeopathy: Uses, Safety, Evidence',
    h1: 'Sulphur in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What homeopathic Sulphur is, what homeopathy books use it for (itchy skin), what research shows, and when a skin problem needs a doctor.',
    keyword: 'sulphur homeopathic medicine',
    keywords: ['sulphur 30 uses', 'sulphur 200', 'sulphur for skin', 'sulphur for itching'],
    summary: 'Homeopathic Sulphur is made from the yellow element sulphur. In homeopathy it is one of the most used medicines for itchy skin, eczema and burning feelings. There is no good-quality proof it works better than a dummy pill. A rash that spreads fast, blisters, or comes with fever needs a doctor.',
    what: ['Sulphur is a yellow mineral. Skin creams and soaps with real sulphur are used in normal medicine for acne and scabies.', 'Homeopathic Sulphur pills are a different product: very diluted and taken by mouth.'],
    source: ['Pure sulphur powder is ground with milk sugar and then diluted many times.'],
    traditional: ['Itchy, dry skin that is worse with heat and washing', 'Eczema', 'Burning feelings in the feet or stomach', 'Morning diarrhoea'],
    research: 'There are no good-quality trials showing that homeopathic Sulphur treats eczema or any other skin problem better than a placebo.',
    safety: ['Itching that spreads to family members, worse at night, may be scabies. It needs proper treatment for the whole family.', 'Ringworm (fungal infection) is very common in India and needs antifungal treatment.', 'Some homeopaths say skin should "get worse before it gets better". Do not ignore a rash that is spreading, oozing or painful.'],
    myths: ['"Sulphur pushes illness out through the skin." There is no proof of this.', '"Steroid creams are always bad, so use homeopathy only." Some skin conditions need a doctor\'s cream. Ask a skin doctor.'],
    faqs: [
      { question: 'What is Sulphur 30 used for?', answer: 'Homeopathy books list it for itchy skin and eczema. Research has not shown it works better than a dummy pill.' },
      { question: 'Can Sulphur cure ringworm or scabies?', answer: 'No proof. Ringworm needs antifungal medicine and scabies needs anti-scabies treatment for the whole family.' },
      { question: 'When should I see a doctor for a rash?', answer: 'See a doctor for a rash with fever, blisters, pus, fast spreading, or any rash in a baby.' },
    ],
    sources: [],
    relatedMeds: ['calcarea-carbonica-homeopathic-medicine', 'thuja-occidentalis-homeopathic-medicine'],
  }),
  med({
    id: 'MED-009',
    slug: 'gelsemium-homeopathic-medicine',
    name: 'Gelsemium',
    title: 'Gelsemium in Homeopathy: Uses, Safety, Evidence',
    h1: 'Gelsemium in Homeopathy: What It Is and Why the Plant Is Dangerous',
    metaDescription: 'What Gelsemium is, why the yellow jasmine plant is poisonous, what homeopathy uses it for (flu, exam fear), what research shows, and safety.',
    keyword: 'gelsemium homeopathic medicine',
    keywords: ['gelsemium 30 uses', 'gelsemium 200', 'gelsemium for anxiety', 'gelsemium for flu'],
    summary: 'Gelsemium is made from yellow jasmine, a climbing plant that is poisonous in every part. In homeopathy it is used for flu with weakness and for exam or stage fear. There is no good-quality proof it works better than a dummy pill. Never use the plant or mother tincture by mouth.',
    what: ['Gelsemium sempervirens (yellow jasmine or Carolina jasmine) is a climbing plant from North America. It is not the same as the jasmine (chameli) used in India.', 'It is sold as homeopathic pills and drops, and in flu and anxiety mixtures.'],
    source: ['The medicine is made from the fresh root.', 'The whole plant contains gelsemine and related alkaloids. The Hong Kong Hospital Authority lists poisoning signs such as dizziness, blurred vision, weakness, fits and breathing failure.'],
    traditional: ['Flu with heavy, droopy eyelids, weakness and shivering', 'Fear before exams, interviews or speaking in public', 'Headache at the back of the head'],
    research: 'There are no good-quality trials showing that homeopathic Gelsemium treats flu or anxiety better than a placebo.',
    safety: ['Every part of the plant is poisonous. Do not use mother tincture or low dilutions without a doctor.', 'Anxiety that stops you from working, sleeping or eating is a real health problem. Tele MANAS (14416) gives free mental health help in India.', 'Flu with breathlessness, chest pain or confusion needs urgent care.'],
    myths: ['"It is just jasmine flower." It is a different, poisonous plant.', '"Gelsemium cures anxiety." There is no proof. Talking therapy and medicines from a doctor have good proof.'],
    faqs: [
      { question: 'What is Gelsemium 30 used for?', answer: 'Homeopathy books list it for flu with weakness and for exam or stage fear. Research has not shown it works better than a dummy pill.' },
      { question: 'Is Gelsemium poisonous?', answer: 'The plant is. Highly diluted pills (like 30C) are very unlikely to contain any.' },
      { question: 'Where can I get help for anxiety in India?', answer: 'Call Tele MANAS at 14416 or 1-800-891-4416 (free, 24 hours), or see a doctor.' },
    ],
    sources: [S.gelsemium, SRC.teleManas],
    relatedMeds: ['belladonna-homeopathic-medicine', 'nux-vomica-homeopathic-medicine'],
  }),
  med({
    id: 'MED-010',
    slug: 'thuja-occidentalis-homeopathic-medicine',
    name: 'Thuja',
    title: 'Thuja in Homeopathy: Uses, Safety, Evidence',
    h1: 'Thuja Occidentalis in Homeopathy: What It Is and What Research Shows',
    metaDescription: 'What Thuja is, why its oil can be harmful, what homeopathy books use it for (warts), what research shows, and when to see a doctor.',
    keyword: 'thuja homeopathic medicine',
    keywords: ['thuja 30 uses', 'thuja 200', 'thuja for warts', 'thuja mother tincture', 'thuja q'],
    summary: 'Thuja comes from the white cedar tree. Its oil contains thujone, which can harm the nerves and cause fits in large amounts. In homeopathy, Thuja pills and mother tincture are used for warts and skin growths. There is no good-quality proof it works better than a dummy pill. Any skin growth that changes, bleeds or grows fast needs a doctor.',
    what: ['Thuja occidentalis (white cedar or arborvitae) is an evergreen tree from North America, often grown in Indian gardens.', 'It is sold as pills, drops, mother tincture (Thuja Q) and ointments.'],
    source: ['The medicine is made from fresh young twigs and leaves.', 'These contain thujone. A 2013 toxicology review found thujone can cause fits at high doses.'],
    traditional: ['Warts and skin tags', 'Oily skin', 'Problems after vaccination (an old homeopathic belief, not supported by evidence)'],
    research: 'There are no good-quality trials showing that homeopathic Thuja removes warts better than a placebo. Many warts go away on their own within 1 to 2 years, which can make any remedy look like it worked.',
    safety: ['Do not swallow Thuja mother tincture. Thujone can harm the nerves.', 'Do not use it in pregnancy.', 'A mole or growth that changes colour or shape, bleeds, itches or grows fast must be checked by a doctor.', 'Warts on the private parts need a doctor\'s check.'],
    myths: ['"Thuja removes the bad effects of vaccines." There is no proof, and vaccines are safe and important.', '"Applying Thuja Q burns off warts safely." It can irritate skin. A doctor has proven ways to remove warts.'],
    faqs: [
      { question: 'What is Thuja 30 used for?', answer: 'Homeopathy books list it for warts and skin tags. Research has not shown it works better than a dummy pill.' },
      { question: 'Can I put Thuja Q on a wart?', answer: 'It can irritate the skin and has no proven benefit. Ask a skin doctor about wart treatment.' },
      { question: 'Is Thuja safe for children?', answer: 'Do not give mother tincture to children. Ask a doctor before giving any medicine.' },
    ],
    sources: [S.thujone],
    relatedMeds: ['sulphur-homeopathic-medicine', 'calcarea-carbonica-homeopathic-medicine'],
  }),
];
