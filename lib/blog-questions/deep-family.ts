import type { DeepContent } from './deep-types';

const PRAYAGRAJ_KIDS = 'Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj (Allahabad) sees children with their parents. Bring the vaccine card and weight record. If you see any danger sign, go to a hospital first.';
const PRAYAGRAJ_PREG = 'Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj (Allahabad) will work along with your pregnancy doctor, never instead of your pregnancy check-ups. Bring your pregnancy card and scan reports.';

/** Extra sections and FAQs for pregnancy, breastfeeding and children posts. Simple English. */
export const deepFamily: Record<string, DeepContent> = {
  'is-homeopathy-safe-during-pregnancy': {
    sections: `## Pregnancy check-ups you should not miss
- All the visits and scans your pregnancy doctor asks for, including the big scan at about 18 to 20 weeks.
- Blood pressure and urine checks at every visit.
- Blood tests for low blood, blood group, sugar, thyroid and infections.
- Iron, folic acid and calcium tablets as your doctor says.
- The vaccines your doctor advises.

## Questions to ask before you take any product while pregnant
- What is in it? Is it highly watered down, a low strength, or a tincture?
- Does it have alcohol?
- Has my pregnancy doctor said it is OK?
- What exactly is it for, and when will we check if it is helping?`,
    faqs: [
      { question: 'Can I take homeopathic medicine while pregnant?', answer: 'Tell your pregnancy doctor first. Highly watered-down sugar balls are not likely to harm the baby directly. But tinctures, low strengths and liquids with alcohol need care. Nothing should make you miss pregnancy check-ups.' },
      { question: 'Is homeopathy safe in the first 3 months of pregnancy?', answer: 'This is when the baby\'s body parts form. So take extra care with any product. Do not take tinctures or herbal mixes unless your doctor tells you to.' },
      { question: 'Where can I see a doctor while pregnant in Prayagraj?', answer: PRAYAGRAJ_PREG },
    ],
  },
  'homeopathy-for-pregnancy-nausea': {
    sections: `## Foods many women can keep down
Plain toast, khakhra, rusk, puffed rice, bananas, coconut water, lemon water, small plates of khichdi, and cold foods if the smell of hot food makes you sick. Eat something small before you get out of bed.

## Your iron tablets
Iron can make some women feel more sick. Do not stop it. Ask your doctor if you can take it at night, after food, or in another form.`,
    faqs: [
      { question: 'When does morning sickness stop?', answer: 'For most women, it gets better between 12 and 20 weeks. A few women feel sick for longer.' },
      { question: 'Does homeopathy help morning sickness?', answer: 'The proof is small. If you choose it, tell your pregnancy doctor. Do not take liquids with alcohol. There are safe medicines for sickness if you need them.' },
      { question: 'When is vomiting in pregnancy dangerous?', answer: 'See a doctor right away if you cannot keep water down for 24 hours, pass very little dark urine, feel faint, lose weight, or vomit blood.' },
    ],
  },
  'homeopathy-pregnancy-heartburn-and-constipation': {
    sections: `## Why these problems are common in pregnancy
Pregnancy changes in the body loosen the top of the stomach and slow down the gut. Later, the growing baby presses on the stomach. Iron tablets can also cause hard stools.

## Piles in pregnancy
Hard stools and the weight of the baby make piles common, mainly in the last 3 months. Soft stools, not pushing hard, and sitting in warm water help. Ask your doctor before you use any cream.`,
    faqs: [
      { question: 'Which acid medicine is safe in pregnancy?', answer: 'Some acid medicines are safe in pregnancy. Ask your pregnancy doctor which one, and how much to take.' },
      { question: 'Is isabgol safe in pregnancy?', answer: 'Fibre like isabgol is often used in pregnancy. Take it with lots of water, and check with your doctor first.' },
      { question: 'Where can I see a doctor in Prayagraj while pregnant?', answer: PRAYAGRAJ_PREG },
    ],
  },
  'homeopathy-pregnancy-headache': {
    sections: `## Check your blood pressure
If you have a blood pressure machine at home, a reading of 140/90 or more in pregnancy means you should call your doctor or hospital the same day. This is more urgent if you also have a headache or swelling.

## Medicines to avoid without advice
Some common painkillers are not safe in pregnancy, mainly in the last 3 months. Ask your doctor which painkiller is safe for you.`,
    faqs: [
      { question: 'Is headache in pregnancy normal?', answer: 'Mild headaches are common, mainly early in pregnancy. After 20 weeks, a very bad headache, or a headache with eyesight changes, swelling or pain under the ribs, can be a sign of high blood pressure. It needs urgent care.' },
      { question: 'Can I use homeopathy for headache in pregnancy?', answer: 'Only for normal headaches, after telling your pregnancy doctor. Never use it for a headache with danger signs.' },
      { question: 'What blood pressure is too high in pregnancy?', answer: 'A reading of 140/90 or more needs a doctor soon. Very high readings with other signs need hospital care.' },
    ],
  },
  'arnica-during-pregnancy-and-birth': {
    sections: `## Healing well after birth
- Rest, eat well and drink lots of water.
- Keep stitches clean and dry. Change pads often.
- Sitting in warm water can ease soreness.
- Take the pain relief your doctor suggests.
- Go to your check-up after the birth.`,
    faqs: [
      { question: 'Is homeopathic arnica safe in pregnancy?', answer: 'Highly watered-down arnica has almost none of the plant left. But always tell your pregnancy doctor. Do not take arnica tincture or low strengths by mouth. Do not put arnica cream on broken skin.' },
      { question: 'Does arnica help bruises after birth?', answer: 'There is little proof that it helps.' },
      { question: 'What are the danger signs after giving birth?', answer: 'Heavy bleeding, fever, very bad pain, a bad-smelling discharge, a painful swollen leg, chest pain or short breath. These need care right away.' },
    ],
  },
  'homeopathy-while-breastfeeding': {
    sections: `## Common breastfeeding problems and who can help
- Sore or cracked nipples: often the baby is not latching well. A breastfeeding counsellor or nurse can help.
- Breasts too full and hard: feed often. Use warm cloths before feeds and cool cloths after.
- Worry about low milk: feeding often and a good latch matter most. Check your baby's weight and wet nappies.
- A red, painful part of the breast with fever: see a doctor.`,
    faqs: [
      { question: 'Can I take homeopathic medicine while breastfeeding?', answer: 'Highly watered-down sugar balls are not likely to pass anything that matters into milk. Be careful with tinctures, low strengths and liquids with alcohol. Tell your doctor and your baby\'s doctor.' },
      { question: 'Should I stop breastfeeding if my breast is red and painful?', answer: 'Usually no. Feeding or pumping helps clear the blockage. See a doctor, because you may need antibiotics.' },
      { question: 'Can I get help with breastfeeding in Prayagraj?', answer: 'Ask your pregnancy doctor or a breastfeeding counsellor at your hospital. Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj can also give advice and send you to the right person.' },
    ],
  },
  'is-homeopathy-safe-for-babies-and-kids': {
    sections: `## Giving sugar balls safely to a child
- Give the dose the doctor said. More is not better.
- For babies, you can crush sugar balls between two clean spoons, or melt them in a little clean water, if your doctor says it is OK.
- Never give honey to babies under 1 year, not even with medicine.
- Keep bottles up high, and locked if you can.

## Vaccines
Homeopathy cannot take the place of vaccines. Follow the government vaccine schedule. Vaccines are free at government centres.`,
    faqs: [
      { question: 'Is homeopathy safe for newborn babies?', answer: 'Newborn babies can get very sick very fast. Any newborn with fever, poor feeding, too much sleepiness or trouble breathing must see a doctor right away. Do not use any medicine at home instead of a doctor.' },
      { question: 'Can homeopathy take the place of vaccines?', answer: 'No. There is no proof that homeopathic products protect against infections. Follow the government vaccine schedule.' },
      { question: 'Can I bring my child to a homeopathy doctor in Prayagraj?', answer: PRAYAGRAJ_KIDS },
    ],
  },
  'homeopathy-for-childrens-cough': {
    sections: `## Coughs in children that need extra care
- A barking cough with noisy breathing (croup), often at night.
- Coughing fits that end in a "whoop" sound or vomiting. This may be whooping cough.
- Wheezing or a tight chest. This may be asthma, or a chest infection in babies.
- A cough after choking on something small. Go to hospital, even if your child seems fine.`,
    faqs: [
      { question: 'Are cough syrups safe for young children?', answer: 'Many cough and cold syrups sold in shops are not right for young children. Ask your child\'s doctor before giving any.' },
      { question: 'Does homeopathy help a child\'s cough?', answer: 'The proof is weak. Most coughs from colds get better with drinks, rest and time. Watch for danger signs.' },
      { question: 'When should a child with cough see a doctor in Prayagraj?', answer: `For trouble breathing, a high fever, a cough that lasts more than 3 weeks, or a child who seems very unwell. ${PRAYAGRAJ_KIDS}` },
    ],
  },
  'homeopathic-fever-medicine-for-children': {
    sections: `## How to check a child's temperature
A digital thermometer under the arm is safe and easy for children. Hold it in place until it beeps. A temperature of 38°C (100.4°F) or more is a fever.

## Causes of fever in India to check for
Dengue, malaria, typhoid, urine infection and pneumonia are common causes of fever in children. Your doctor may ask for blood or urine tests, mainly if the fever lasts more than 2 days.`,
    faqs: [
      { question: 'What temperature is dangerous for a child?', answer: 'Any fever of 38°C or more in a baby under 3 months needs care right away. In older children, how they look and act matters more than the number.' },
      { question: 'Can homeopathy bring down a child\'s fever?', answer: 'There is no strong proof that it does. Find the cause, give lots of drinks, and give paracetamol in the right dose if a doctor has said so.' },
      { question: 'Should I wipe my child with cold water?', answer: 'No. Cold water can make your child shiver, and this raises body heat. Some people use warm-water wiping for comfort. But medicine and drinks matter more.' },
    ],
  },
  'homeopathy-for-children-constipation': {
    sections: `## How much milk is too much?
For children over 1 year, more than about 2 glasses (500 ml) of milk a day can fill them up. Then they eat less fibre-rich food. This can cause hard stools and low iron.`,
    faqs: [
      { question: 'How often should a child pass stool?', answer: 'It is different for each child. Many children go once a day or every other day. Hard, painful stools, or going less than 3 times a week, may mean constipation.' },
      { question: 'Can homeopathy help constipation in children?', answer: 'The proof is small. Water, fibre, a toilet routine and, if needed, a safe stool softener from a doctor help most children.' },
      { question: 'When should I take my child to a doctor for constipation?', answer: 'If it started in the first weeks of life. Or if there is blood in the stool, a swollen stomach, vomiting, weight loss, or dirty underwear. Or if it lasts more than 2 weeks even with home care.' },
    ],
  },
  'homeopathy-for-teething': {
    sections: `## When teeth usually come
Most babies get their first tooth between 6 and 10 months. Some get it earlier or later. All 20 milk teeth usually come by about age 3. Start cleaning teeth with a soft brush as soon as the first tooth comes.`,
    faqs: [
      { question: 'Are homeopathic teething tablets safe?', answer: 'In 2016 and 2017, the US medicine agency (FDA) warned against homeopathic teething tablets and gels. Some had wrong amounts of belladonna, a poisonous plant. Do not use them unless your doctor suggests one.' },
      { question: 'Does teething cause fever or loose motions?', answer: 'No. Teething may cause a very small rise in temperature at most. Fever or loose motions in a teething baby have another cause. Get it checked.' },
      { question: 'What helps teething pain?', answer: 'A cold teething ring, gently rubbing the gums with a clean finger, and cuddles. Ask your doctor before using any medicine.' },
    ],
  },
  'homeopathy-for-children-sleep': {
    sections: `## How much sleep children need (with naps)
- Babies 4 to 12 months: about 12 to 16 hours.
- Children 1 to 2 years: about 11 to 14 hours.
- Children 3 to 5 years: about 10 to 13 hours.
- Children 6 to 12 years: about 9 to 12 hours.
- Teenagers: about 8 to 10 hours.`,
    faqs: [
      { question: 'Is homeopathy safe for children\'s sleep problems?', answer: 'Highly watered-down sugar balls are low-risk. But there is little proof that they help sleep. A regular routine works better.' },
      { question: 'Why does my child wake up at night?', answer: 'Common reasons are hunger in babies, no fixed routine, screens before bed, fears, illness, new teeth and snoring.' },
      { question: 'When should I worry about my child\'s snoring?', answer: 'A doctor should check loud snoring with pauses in breathing or gasping, or a child who is sleepy in the day or has behaviour problems.' },
    ],
  },
  'homeopathy-for-childrens-eczema': {
    sections: `## Food allergy and eczema
Some children with bad eczema also have food allergies. But cutting out foods without tests can harm your child's growth. Talk to a doctor before you stop milk, eggs, wheat or other foods.`,
    faqs: [
      { question: 'Can homeopathy cure eczema in children?', answer: 'There is no strong proof that it does. Using cream every day, and treating bad patches as your doctor says, are the proven steps.' },
      { question: 'Are steroid creams safe for children with eczema?', answer: 'Yes, when used as your doctor says, for the right time and on the right areas. Mild steroid creams are safe and work well for bad patches.' },
      { question: 'Will my child grow out of eczema?', answer: 'Many children get better as they grow older. Some still have dry, easily bothered skin.' },
    ],
  },
  'homeopathy-for-childrens-allergy': {
    sections: `## If your child has a very bad allergy
- Ask your doctor for a written plan of what to do in an allergy emergency.
- Tell the school and anyone who looks after your child.
- Read food labels carefully.
- Your doctor may give you an emergency allergy injection pen and show you how to use it.`,
    faqs: [
      { question: 'Can homeopathy treat food allergy?', answer: 'No. There is no proof that homeopathy treats food allergy. Staying away from the food and having an emergency plan are needed.' },
      { question: 'What are the signs of a very bad allergic reaction?', answer: 'Swollen lips or tongue, trouble breathing, wheezing, a croaky voice, collapsing, or vomiting again and again after a food or sting. Call 112 right away.' },
      { question: 'Can I see a doctor about my child\'s allergies in Prayagraj?', answer: PRAYAGRAJ_KIDS },
    ],
  },
};
