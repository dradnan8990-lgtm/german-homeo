import type { DeepContent } from './deep-types';

const PRAYAGRAJ_KIDS = 'Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj (Allahabad) sees children with their parents. Bring vaccination and growth records, and go to a hospital first if any warning sign is present.';
const PRAYAGRAJ_PREG = 'Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj (Allahabad) will work alongside your obstetrician, never instead of antenatal care. Bring your antenatal card and scan reports.';

/** Depth for pregnancy, breastfeeding and children posts. */
export const deepFamily: Record<string, DeepContent> = {
  'is-homeopathy-safe-during-pregnancy': {
    sections: `## Antenatal care you should not miss
- At least the visits and scans your obstetrician recommends, including the anomaly scan around 18 to 20 weeks.
- Blood pressure and urine checks at every visit.
- Blood tests for anaemia, blood group, sugar, thyroid and infections.
- Iron, folic acid and calcium as prescribed.
- Tetanus-diphtheria vaccination as advised.

## Questions to ask before taking any product in pregnancy
- What is in it, and is it a high dilution, a low potency or a tincture?
- Does it contain alcohol?
- Has my obstetrician agreed?
- What exactly is it for, and when will we review it?`,
    faqs: [
      { question: 'Can I take homeopathic medicine during pregnancy?', answer: 'Tell your obstetrician first. Highly diluted globules are unlikely to harm the baby directly, but tinctures, low potencies and alcohol-based liquids need care, and nothing should delay antenatal care.' },
      { question: 'Is homeopathy safe in the first trimester?', answer: 'The first trimester is when the baby\'s organs form, so take extra care with any product. Avoid tinctures and herbal combinations unless your doctor specifically advises them.' },
      { question: 'Where can I consult during pregnancy in Prayagraj?', answer: PRAYAGRAJ_PREG },
    ],
  },
  'homeopathy-for-pregnancy-nausea': {
    sections: `## Food ideas that many women tolerate
Plain toast, khakhra, rusk, puffed rice, bananas, coconut water, lemon water, small portions of khichdi, and cold foods if hot food smells trigger nausea. Eat something small before getting out of bed.

## Your iron tablets
Iron can worsen nausea for some women. Do not stop it; ask your doctor whether you can take it at night or after food, or switch to another form.`,
    faqs: [
      { question: 'When does morning sickness stop?', answer: 'For most women it improves between 12 and 20 weeks. A small number have symptoms for longer.' },
      { question: 'Does homeopathy help morning sickness?', answer: 'Evidence is limited. If you choose it, tell your obstetrician and avoid alcohol-based liquids. Safe anti-sickness medicines are available if needed.' },
      { question: 'When is vomiting in pregnancy dangerous?', answer: 'See a doctor urgently if you cannot keep fluids down for 24 hours, pass very little dark urine, feel faint, lose weight, or vomit blood.' },
    ],
  },
  'homeopathy-pregnancy-heartburn-and-constipation': {
    sections: `## Why these problems are common in pregnancy
Pregnancy hormones relax the valve at the top of the stomach and slow the bowel. Later, the growing baby presses on the stomach. Iron tablets can add to constipation.

## Piles in pregnancy
Constipation and pressure from the baby make piles common, especially in the third trimester. Soft stools, not straining, and warm sitz baths help. Ask your doctor before using any cream.`,
    faqs: [
      { question: 'Which antacid is safe in pregnancy?', answer: 'Some antacids are considered safe in pregnancy, but ask your obstetrician which one and how much to take.' },
      { question: 'Is isabgol safe in pregnancy?', answer: 'Fibre supplements such as isabgol are commonly used in pregnancy. Take with plenty of water and confirm with your doctor.' },
      { question: 'Where can I consult in Prayagraj during pregnancy?', answer: PRAYAGRAJ_PREG },
    ],
  },
  'homeopathy-pregnancy-headache': {
    sections: `## Check your blood pressure
If you have a home blood pressure machine, a reading of 140/90 or more in pregnancy needs a same-day call to your doctor or hospital, especially with headache or swelling.

## Medicines to avoid without advice
Some common painkillers are not recommended in pregnancy, especially in the third trimester. Ask your doctor which painkiller is safe for you.`,
    faqs: [
      { question: 'Is headache in pregnancy normal?', answer: 'Mild headaches are common, especially early in pregnancy. A severe headache, or headache with vision changes, swelling or pain under the ribs after 20 weeks, can be pre-eclampsia and needs urgent care.' },
      { question: 'Can I use homeopathy for headache in pregnancy?', answer: 'Only for ordinary headaches, after telling your obstetrician, and never to manage headaches with warning signs.' },
      { question: 'What blood pressure is too high in pregnancy?', answer: 'A reading of 140/90 or more needs prompt medical advice. Severe readings with symptoms need hospital care.' },
    ],
  },
  'arnica-during-pregnancy-and-birth': {
    sections: `## Healing well after birth
- Rest, good food and fluids.
- Keep stitches clean and dry; change pads often.
- Warm sitz baths can soothe soreness.
- Take pain relief your doctor recommends.
- Attend your postnatal check.`,
    faqs: [
      { question: 'Is homeopathic arnica safe in pregnancy?', answer: 'Highly diluted arnica contains almost none of the plant, but always tell your obstetrician. Avoid arnica tincture and low potencies by mouth, and do not apply arnica cream to broken skin.' },
      { question: 'Does arnica reduce bruising after birth?', answer: 'Evidence that it helps is limited.' },
      { question: 'What are warning signs after childbirth?', answer: 'Heavy bleeding, fever, severe pain, foul-smelling discharge, a painful swollen leg, chest pain or breathlessness need urgent medical care.' },
    ],
  },
  'homeopathy-while-breastfeeding': {
    sections: `## Common breastfeeding problems and who helps
- Sore or cracked nipples: often a latch problem; a lactation counsellor or nurse can help.
- Engorgement: feed often, and use warm compresses before and cool compresses after feeds.
- Low supply worries: frequent feeding and good latch matter most; check baby's weight and wet nappies.
- Mastitis: a red, painful area with fever needs a doctor.`,
    faqs: [
      { question: 'Can I take homeopathic medicine while breastfeeding?', answer: 'Highly diluted globules are unlikely to pass anything significant into milk. Take care with tinctures, low potencies and alcohol-based liquids, and tell your and your baby\'s doctor.' },
      { question: 'Should I stop breastfeeding if I have mastitis?', answer: 'Usually no. Continuing to feed or express helps clear the blockage. See a doctor, as antibiotics may be needed.' },
      { question: 'Is there help for breastfeeding problems in Prayagraj?', answer: 'Ask your obstetrician or a lactation counsellor at your hospital. Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj can also advise and refer you.' },
    ],
  },
  'is-homeopathy-safe-for-babies-and-kids': {
    sections: `## Giving globules safely to a child
- Use the dose the doctor prescribed; more is not better.
- For babies, globules can be crushed between two clean spoons or dissolved in a little clean water, if your doctor agrees.
- Never give honey to babies under one year, including with medicine.
- Store bottles high up, locked if possible.

## Vaccinations
Homeopathy does not replace vaccines. Follow the national immunisation schedule; vaccines are free at government centres.`,
    faqs: [
      { question: 'Is homeopathy safe for newborns?', answer: 'Newborns can become seriously ill quickly. Any newborn with fever, poor feeding, unusual sleepiness or breathing difficulty must see a doctor urgently. Do not use any remedy in place of medical care.' },
      { question: 'Can homeopathy replace vaccines?', answer: 'No. There is no evidence that homeopathic products protect against infectious diseases. Follow the national immunisation schedule.' },
      { question: 'Can I bring my child to a homeopathic doctor in Prayagraj?', answer: PRAYAGRAJ_KIDS },
    ],
  },
  'homeopathy-for-childrens-cough': {
    sections: `## Coughs in children that need special attention
- Barking cough with noisy breathing (croup), often at night.
- Coughing fits ending in a whoop or vomiting (possible whooping cough).
- Wheeze or a tight chest (possible asthma or bronchiolitis in babies).
- Cough after choking on a small object: go to hospital, even if the child seems fine.`,
    faqs: [
      { question: 'Are cough syrups safe for young children?', answer: 'Many over-the-counter cough and cold syrups are not recommended for young children. Ask your child\'s doctor before giving any.' },
      { question: 'Does homeopathy help a child\'s cough?', answer: 'Evidence is weak. Most coughs from colds settle with fluids, rest and time. Watch for warning signs.' },
      { question: 'When should a child with cough see a doctor in Prayagraj?', answer: `For breathing difficulty, high fever, a cough lasting more than three weeks or a child who seems very unwell. ${PRAYAGRAJ_KIDS}` },
    ],
  },
  'homeopathic-fever-medicine-for-children': {
    sections: `## How to take a child's temperature
A digital thermometer under the arm is safe and simple for children. Hold it in place until it beeps. A temperature of 38°C (100.4°F) or more is a fever.

## Fever in India: causes to rule out
Dengue, malaria, typhoid, urinary infection and pneumonia are common causes of fever in children. Your doctor may advise blood or urine tests, especially if fever lasts more than two days.`,
    faqs: [
      { question: 'What temperature is dangerous for a child?', answer: 'Any fever of 38°C or more in a baby under 3 months needs urgent care. In older children, how they look and behave matters more than the number.' },
      { question: 'Can homeopathy bring down a child\'s fever?', answer: 'There is no reliable evidence that it does. Find the cause, give fluids, and use paracetamol at the correct dose if a doctor has advised it.' },
      { question: 'Should I sponge my child with cold water?', answer: 'No. Cold water can cause shivering, which raises body temperature. Lukewarm sponging is sometimes used for comfort, but medicine and fluids matter more.' },
    ],
  },
  'homeopathy-for-children-constipation': {
    sections: `## How much milk is too much?
For children over one year, more than about 500 ml of milk a day can fill them up, reduce appetite for fibre-rich foods and contribute to constipation and low iron.`,
    faqs: [
      { question: 'How often should a child pass stool?', answer: 'It varies. Many children go once a day to every other day. Hard, painful stools or going less than three times a week suggest constipation.' },
      { question: 'Can homeopathy help constipation in children?', answer: 'Evidence is limited. Fluids, fibre, toilet routines and, if needed, safe stool softeners advised by a doctor help most children.' },
      { question: 'When should I take my child to a doctor for constipation?', answer: 'If it started in the first weeks of life, or with blood in stool, swollen tummy, vomiting, weight loss, soiling, or if it lasts more than two weeks despite home care.' },
    ],
  },
  'homeopathy-for-teething': {
    sections: `## When teeth usually appear
Most babies get their first tooth between 6 and 10 months, though it can be earlier or later. All 20 milk teeth usually arrive by about 3 years. Start cleaning teeth with a soft brush as soon as the first tooth appears.`,
    faqs: [
      { question: 'Are homeopathic teething tablets safe?', answer: 'The US FDA warned against homeopathic teething tablets and gels in 2016–2017 after some were found to contain inconsistent amounts of belladonna. Avoid them unless your doctor recommends a specific product.' },
      { question: 'Does teething cause fever or diarrhoea?', answer: 'No. Teething may cause a very slight rise in temperature at most. Fever or diarrhoea in a teething baby has another cause and should be checked.' },
      { question: 'What helps teething pain?', answer: 'A chilled teething ring, gently rubbing the gums with a clean finger, and cuddles. Ask your doctor before using any medicine.' },
    ],
  },
  'homeopathy-for-children-sleep': {
    sections: `## How much sleep children need (including naps)
- Babies 4 to 12 months: about 12 to 16 hours.
- Toddlers 1 to 2 years: about 11 to 14 hours.
- Children 3 to 5 years: about 10 to 13 hours.
- Children 6 to 12 years: about 9 to 12 hours.
- Teenagers: about 8 to 10 hours.`,
    faqs: [
      { question: 'Is homeopathy safe for children\'s sleep problems?', answer: 'Highly diluted globules are low-risk, but evidence they help sleep is limited. Consistent routines work better.' },
      { question: 'Why does my child wake up at night?', answer: 'Common reasons include hunger in babies, irregular routines, screens before bed, fears, illness, teething and snoring.' },
      { question: 'When should I worry about my child\'s snoring?', answer: 'Loud snoring with pauses in breathing, gasping, or daytime sleepiness and behaviour problems should be checked by a doctor.' },
    ],
  },
  'homeopathy-for-childrens-eczema': {
    sections: `## Food allergy and eczema
Some children with severe eczema also have food allergies, but cutting out foods without testing can harm growth. Talk to a doctor before removing milk, eggs, wheat or other foods from your child's diet.`,
    faqs: [
      { question: 'Can homeopathy cure eczema in children?', answer: 'There is no reliable evidence that it does. Regular moisturising and treatment of flares as advised by a doctor are the proven steps.' },
      { question: 'Are steroid creams safe for children with eczema?', answer: 'When used as prescribed, for the right time and on the right areas, mild steroid creams are safe and effective for eczema flares.' },
      { question: 'Will my child grow out of eczema?', answer: 'Many children improve as they grow older, though some continue to have dry, sensitive skin.' },
    ],
  },
  'homeopathy-for-childrens-allergy': {
    sections: `## If your child has a severe allergy
- Ask your doctor for a written allergy action plan.
- Tell the school and caregivers.
- Read food labels carefully.
- Your doctor may prescribe an adrenaline auto-injector and show you how to use it.`,
    faqs: [
      { question: 'Can homeopathy treat food allergy?', answer: 'No. There is no evidence that homeopathy treats food allergy. Avoiding the trigger and having an emergency plan are essential.' },
      { question: 'What are signs of a severe allergic reaction?', answer: 'Swelling of lips or tongue, difficulty breathing, wheeze, hoarse voice, collapse or repeated vomiting after a food or sting. Call 112 immediately.' },
      { question: 'Can I consult about my child\'s allergies in Prayagraj?', answer: PRAYAGRAJ_KIDS },
    ],
  },
};
