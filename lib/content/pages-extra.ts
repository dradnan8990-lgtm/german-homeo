import type { Section } from '@/lib/content/types';

/**
 * Extra depth for the first 11 guides, merged by page id in lib/content/index.ts.
 * Kept separate so the original drafts stay readable. Same review status applies.
 */
export const EXTRA_SECTIONS: Record<string, Section[]> = {
  'EDU-001': [
    {
      heading: 'Homeopathy compared with conventional medicine',
      blocks: [
        { type: 'table', headers: ['', 'Homeopathy', 'Conventional (allopathic) medicine'], rows: [
          ['Main idea', '"Like cures like"; highly diluted remedies chosen for the whole person', 'Diagnosis of the disease, then treatment tested in clinical trials'],
          ['Evidence', 'No reliable evidence of effects beyond placebo for any condition (NHMRC 2015)', 'Varies by treatment; many treatments have strong trial evidence'],
          ['Regulation in India', 'National Commission for Homoeopathy (Ministry of Ayush)', 'National Medical Commission'],
          ['Typical consultation', 'Long, detailed history', 'Often shorter, focused on diagnosis and tests'],
          ['Emergencies', 'Not suitable', 'Essential'],
        ] },
      ],
    },
    {
      heading: 'Common words you may hear',
      blocks: [
        { type: 'ul', items: [
          'Potency (e.g. 30, 200): how many times a remedy has been diluted and shaken.',
          'Mother tincture (Q): the starting extract before dilution; it may contain active substances.',
          'Constitutional remedy: a remedy chosen on your overall personality and symptoms rather than one complaint.',
          'Aggravation: a claimed temporary worsening after a remedy. Worsening symptoms should always be checked by a doctor.',
        ] },
      ],
    },
  ],
  'EDU-002': [
    {
      heading: 'Why people feel better even when a remedy has no direct effect',
      blocks: [
        { type: 'ul', items: [
          'Natural course: many complaints (colds, some skin flares, back pain) improve on their own.',
          'Regression to the mean: people often seek help when symptoms are at their worst, so improvement is likely anyway.',
          'Placebo effects: expectation and care can change how symptoms feel, especially pain and nausea.',
          'The consultation itself: time, attention and lifestyle advice can genuinely help wellbeing.',
        ] },
        { type: 'p', text: 'These are real experiences, but they are different from a medicine treating a disease. That is why fair tests compare a treatment with a placebo.' },
      ],
    },
    {
      heading: 'How to read a homeopathy study or claim',
      blocks: [
        { type: 'ol', items: [
          'Was it compared with a placebo or another treatment?',
          'Were patients and researchers "blinded" (not knowing who got what)?',
          'How many people took part? Very small studies are unreliable.',
          'Was it repeated by independent researchers?',
          'Is it a systematic review of many studies, or a single report?',
        ] },
      ],
    },
  ],
  'CON-001': [
    {
      heading: 'How long does a first consultation take?',
      blocks: [
        { type: 'p', text: 'First homeopathic consultations are usually longer than a routine doctor visit because the doctor asks about your whole health history. Ask the clinic when you book how long to allow and what the fee covers.' },
      ],
    },
    {
      heading: 'What the doctor may ask you',
      blocks: [
        { type: 'table', headers: ['Topic', 'Examples'], rows: [
          ['Main complaint', 'When it started, what makes it better or worse, how often'],
          ['Other health problems', 'Diabetes, thyroid, BP, allergies, past operations'],
          ['Medicines', 'Every prescription, supplement and home remedy'],
          ['Lifestyle', 'Sleep, diet, stress, work, exercise, smoking, alcohol'],
          ['Women\'s health', 'Periods, pregnancy, breastfeeding'],
          ['Family history', 'Illnesses that run in the family'],
        ] },
      ],
    },
  ],
  'CON-002': [
    {
      heading: 'Bringing a child or an elderly relative',
      blocks: [
        { type: 'ul', items: [
          'Child: vaccination card, growth or birth records, and a note of feeding, sleep and recent illnesses.',
          'Elderly relative: a written list of all medicines with doses (or the strips), recent discharge summaries and any hearing or memory issues the doctor should know about.',
          'Bring someone who can help explain symptoms and remember advice.',
        ] },
      ],
    },
  ],
  'SYM-001': [
    {
      heading: 'Important numbers in India',
      blocks: [
        { type: 'table', headers: ['Service', 'Number'], rows: [
          ['National emergency', '112'],
          ['Ambulance', '108'],
          ['Tele MANAS (mental health support, free, 24x7)', '14416'],
        ] },
        { type: 'p', text: 'Save these in your phone. If someone is very unwell, call first and travel to the nearest hospital emergency department.' },
      ],
    },
  ],
  'EDU-003': [
    {
      heading: 'Medicines you must never stop on your own',
      blocks: [
        { type: 'ul', items: [
          'Insulin and diabetes tablets.',
          'Thyroid medicine (levothyroxine).',
          'Blood pressure and heart medicines, blood thinners.',
          'Asthma preventer inhalers.',
          'Epilepsy medicines.',
          'Antidepressants and other mental-health medicines.',
          'Antibiotics before the course is finished, and TB or HIV medicines.',
          'Steroids taken for more than a few weeks (stopping suddenly can be dangerous).',
        ] },
      ],
    },
    {
      heading: 'Tell every doctor everything you take',
      blocks: [
        { type: 'p', text: 'Some products sold as homeopathic or herbal, especially mother tinctures and combination products, may contain active ingredients or alcohol. Keep a written list of everything you take and show it to every doctor and pharmacist.' },
      ],
    },
  ],
  'CON-003': [
    {
      heading: 'Example: a two-week headache diary',
      blocks: [
        { type: 'table', headers: ['Date', 'Symptom (0–10)', 'Time / how long', 'Possible trigger', 'What you took', 'Helped?'], rows: [
          ['Mon 3', 'Headache 6', '4 pm, 3 hours', 'Skipped lunch, screen work', 'Paracetamol 500 mg', 'Partly'],
          ['Wed 5', 'Headache 4', 'Morning, 1 hour', 'Poor sleep', 'Nothing', 'Went away'],
          ['Sat 8', 'Headache 8 with nausea', 'Evening, 6 hours', 'Loud function', 'Paracetamol', 'No'],
        ] },
        { type: 'p', text: 'Patterns like these help any doctor understand your symptoms faster. Record what actually happened; do not try to guess the cause.' },
      ],
    },
  ],
};

export const EXTRA_FAQS: Record<string, Array<{ question: string; answer: string }>> = {
  'EDU-001': [
    { question: 'Is homeopathy legal and recognised in India?', answer: 'Yes. Homoeopathy is a recognised system of medicine in India, regulated by the National Commission for Homoeopathy under the Ministry of Ayush. Recognition by law is different from scientific evidence that it works.' },
    { question: 'Does homeopathy have side effects?', answer: 'Highly diluted remedies are unlikely to cause direct side effects, but some products are not highly diluted. The main risk is delaying effective treatment.' },
  ],
  'CON-001': [
    { question: 'Should I stop my other medicines before seeing a homeopath?', answer: 'No. Bring a list of all your medicines and keep taking them unless the doctor who prescribed them tells you otherwise.' },
  ],
  'SYM-001': [
    { question: 'Can I go to a homeopathic clinic in an emergency?', answer: 'No. For chest pain, stroke signs, severe breathlessness, heavy bleeding or loss of consciousness, call 112 or go straight to a hospital emergency department.' },
  ],
};
