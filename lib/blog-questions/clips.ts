import type { DeepContent } from './deep-types';

/** A clip from Dr Adnan Ahmad's YouTube channel shown inside a blog post. */
export type Clip = { id: string; label: string; short?: boolean };

const S = (id: string, label: string): Clip => ({ id, label, short: true });
const V = (id: string, label: string): Clip => ({ id, label });

/** Blog slug → clips (Shorts are vertical, videos 16:9). Topic-matched, not original titles. */
export const POST_CLIPS: Record<string, Clip[]> = {
  // posts written from the videos
  'migraine-vs-headache-difference': [S('wzfncSPfShE', 'Migraine or headache? (Short)')],
  'acidity-and-gas-difference': [S('84RdgzMB1Jk', 'Acidity vs gas (Short)')],
  'stomach-ache-after-party-oily-food': [S('rkmVhZI8Bu8', 'Upset stomach after a party (Short)')],
  'fatty-liver-symptoms-and-grades': [V('9tO9QrQ5NGo', 'Fatty liver grades 1, 2 and 3'), S('lyFeSnbzodo', 'Fatty liver signs (Short)')],
  'haddi-tod-bukhar-dengue-chikungunya-viral-fever': [V('3Kc3H-feZVY', 'Haddi tod bukhar: viral fever, dengue, chikungunya'), V('ijWXAtEUsu8', 'Chikungunya: spread and symptoms'), S('8H_52qzt6sQ', 'Viral fever (Short)')],
  'rheumatoid-arthritis-early-symptoms': [V('a7cl6tRi-Y4', 'Rheumatoid arthritis symptoms'), S('jli91SouEYw', 'Rheumatoid arthritis (Short)')],
  'types-of-cough-sounds': [V('ML6tZcbaf80', 'Know your cough: cough sounds explained'), S('njukNTU28p8', 'Know your cough (Short)')],
  'child-stomach-pain-when-to-worry': [S('qsXZ8eyhC40', 'Child with stomach pain (Short)')],
  'why-do-babies-cry-at-night': [V('LEim68UfqMM', 'Why babies and toddlers cry at night'), S('XOcmfVMxJoI', 'Baby crying all night (Short)')],
  'hair-fall-reasons-in-male-and-female': [V('2dUJ-88QUHU', 'Hair fall in men: causes'), V('ZEXEHNid-aA', 'Hair loss in women: thyroid, iron, hormones'), S('2qb2TAeZeww', 'Hair fall is a warning (Short)')],
  'thyroid-symptoms-in-female': [S('hOiB-DQpBcU', 'How thyroid problems start (Short)')],
  'ear-discharge-causes-and-treatment': [S('6cStr2vlGm8', 'Ear discharge and hearing (Short)')],
  'can-kidney-stone-pass-on-its-own': [V('8tCKOzF2PGU', 'Can a kidney stone pass in one day?')],
  'internal-and-external-piles-difference': [V('nZOir_Hyq1U', 'Piles: external vs internal')],
  // existing posts on the same topics
  'homeopathy-for-headache-and-migraine': [S('wzfncSPfShE', 'Migraine or headache? (Short)')],
  'homeopathy-for-acidity-and-acid-reflux': [S('84RdgzMB1Jk', 'Acidity vs gas (Short)')],
  'homeopathy-for-fatty-liver': [V('9tO9QrQ5NGo', 'Fatty liver grades 1, 2 and 3'), S('lyFeSnbzodo', 'Fatty liver signs (Short)')],
  'can-homeopathy-cure-arthritis': [V('L3zBgrs0mKQ', 'Arthritis: types and symptoms')],
  'gathiya-rheumatoid-arthritis-homeopathy': [V('a7cl6tRi-Y4', 'रूमेटॉइड आर्थराइटिस के लक्षण'), S('jli91SouEYw', 'Rheumatoid arthritis (Short)')],
  'homeopathy-for-cold-and-cough': [V('ML6tZcbaf80', 'Know your cough: cough sounds explained')],
  'homeopathy-for-dry-cough': [S('njukNTU28p8', 'Know your cough (Short)')],
  'homeopathy-for-childrens-cough': [V('ML6tZcbaf80', 'Know your cough: cough sounds explained')],
  'homeopathy-for-allergic-rhinitis': [V('6clRfU8dFgc', 'Allergic rhinitis: symptoms')],
  'homeopathy-for-children-sleep': [V('LEim68UfqMM', 'Why babies and toddlers cry at night')],
  'does-homeopathy-work-for-hair-regrowth': [V('2dUJ-88QUHU', 'Hair fall in men: causes'), S('2qb2TAeZeww', 'Hair fall is a warning (Short)')],
  'homeopathic-fever-medicine-for-children': [S('8H_52qzt6sQ', 'Viral fever (Short)')],
};

/** FAQs for the video-based posts. */
export const DEEP_VIDEO: Record<string, DeepContent> = {};
const f = (slug: string, items: Array<[string, string]>) => {
  DEEP_VIDEO[slug] = { sections: '', faqs: items.map(([question, answer]) => ({ question, answer })) };
};
f('migraine-vs-headache-difference', [
  ['How do I know if my headache is a migraine?', 'A migraine is usually a throbbing pain, often on one side. It gets worse when you move. You may feel sick, and light and noise bother you. A normal headache is a dull, pressing pain on both sides.'],
  ['How long does a migraine last?', 'Usually 4 hours to 3 days without treatment.'],
  ['Which headache is an emergency?', 'A sudden, very bad headache (the worst ever), or a headache with fever and a stiff neck, weakness, confusion, a fit, or after hitting your head. Call 112.'],
]);
f('acidity-and-gas-difference', [
  ['Is burning in the chest acidity or gas?', 'Burning in the middle of the chest is usually acidity. Gas usually makes you feel full and swollen. Chest pain with sweating or short breath may be your heart. Call 112.'],
  ['What should I eat for acidity and gas?', 'Small meals at regular times, less oily and spicy food, fewer fizzy drinks, and an early dinner.'],
  ['When should I see a doctor for acidity?', 'If it is hard to swallow, you lose weight, vomit, pass black stools, or it lasts more than 2 to 3 weeks.'],
]);
f('stomach-ache-after-party-oily-food', [
  ['What should I eat after an upset stomach?', 'Light food like khichdi, curd rice, banana or toast, with lots of water.'],
  ['How long does a stomach upset last after a party?', 'Usually 1 to 2 days.'],
  ['When is stomach pain after eating out serious?', 'Very bad pain or pain that does not stop, blood in stool or vomit, high fever, or signs of losing too much water.'],
]);
f('fatty-liver-symptoms-and-grades', [
  ['Is grade 1 fatty liver serious?', 'It is usually mild and can go away with healthy habits. But it is a sign to check your sugar, cholesterol and weight.'],
  ['Can fatty liver be reversed?', 'Yes, in many people. If you are overweight, losing 7 to 10 kg out of every 100 kg, moving every day and not drinking alcohol cut liver fat.'],
  ['Does an ultrasound show liver damage?', 'It shows fat, not scarring. A FibroScan or blood tests check for scarring.'],
]);
f('haddi-tod-bukhar-dengue-chikungunya-viral-fever', [
  ['What is haddi tod bukhar in English?', 'It usually means dengue ("break-bone fever") or chikungunya. Both are spread by mosquito bites.'],
  ['Which painkiller is safe in dengue?', 'Paracetamol, as your doctor says. Do not take aspirin or ibuprofen.'],
  ['When is dengue dangerous?', 'Stomach pain, vomiting that does not stop, bleeding, being very sleepy, or very little urine. These often come as the fever goes down. Go to hospital.'],
]);
f('rheumatoid-arthritis-early-symptoms', [
  ['What are the first signs of rheumatoid arthritis?', 'Painful, swollen small joints of the hands or feet on both sides, and stiff joints in the morning for more than 30 minutes.'],
  ['Which test confirms rheumatoid arthritis?', 'Blood tests like rheumatoid factor and anti-CCP, and a check-up by a joint expert (rheumatologist).'],
  ['Can rheumatoid arthritis be controlled?', 'Yes. Special medicines started early keep it under control in many people and stop joint damage.'],
]);
f('types-of-cough-sounds', [
  ['What does a barking cough mean?', 'In young children, it usually means croup. This is a virus in the voice box.'],
  ['When is a cough a sign of TB?', 'A cough for more than 2 weeks should be tested for TB, mainly with fever, weight loss or night sweats.'],
  ['When should I worry about a cough?', 'Trouble breathing, coughing blood, chest pain, high fever, or a baby under 3 months with a cough.'],
]);
f('child-stomach-pain-when-to-worry', [
  ['What is the most common cause of tummy pain in children?', 'Hard stools (constipation).'],
  ['How do I know if it is appendicitis?', 'Pain that starts near the belly button and moves to the lower right side. It gets worse when the child moves, and may come with fever or vomiting. See a doctor the same day.'],
  ['Can I give a stomach syrup?', 'Ask a doctor first. Painkillers and syrups can hide a serious problem.'],
]);
f('why-do-babies-cry-at-night', [
  ['Why does my baby cry after feeding?', 'Trapped wind, milk coming back up, being too tired, or a growth spurt are common reasons. Burp the baby and hold them upright.'],
  ['When does colic stop?', 'Colic is usually worst at about 6 weeks. It usually stops by 3 to 4 months.'],
  ['When is a crying baby an emergency?', 'Fever in a baby under 3 months, a weak or high-pitched cry, a floppy baby, green vomit, or trouble breathing.'],
]);
f('hair-fall-reasons-in-male-and-female', [
  ['Which deficiency causes hair fall?', 'Low iron, low vitamin D or B12, and not eating enough protein are common causes. Thyroid problems also cause hair fall.'],
  ['Is hair fall after fever normal?', 'Yes. Hair often starts to fall 2 to 3 months after a fever or illness. It usually gets better.'],
  ['Which test should I do for hair fall?', 'Your doctor may check your blood count, iron, thyroid and vitamins.'],
]);
f('thyroid-symptoms-in-female', [
  ['Which test checks thyroid?', 'A TSH blood test, often with T4.'],
  ['Can thyroid cause weight gain and hair fall?', 'Yes. A slow thyroid often causes both.'],
  ['Can I stop thyroid tablets once TSH is normal?', 'No. A normal TSH usually means your dose is right. Do not stop without asking your doctor.'],
]);
f('ear-discharge-causes-and-treatment', [
  ['Should I put oil in a discharging ear?', 'No. Oil and home drops can make the infection worse if there is a hole in the eardrum.'],
  ['Can ear discharge cause hearing loss?', 'Yes. Infections that keep coming back can damage the eardrum and the inside of the ear.'],
  ['Which doctor should I see?', 'An ENT (ear, nose and throat) doctor.'],
]);
f('can-kidney-stone-pass-on-its-own', [
  ['What size kidney stone can pass on its own?', 'Stones smaller than 4 to 5 mm usually pass on their own.'],
  ['How long does a kidney stone take to pass?', 'Often a few days to a few weeks. It depends on the size and where the stone is.'],
  ['When is kidney stone pain an emergency?', 'If you have fever or chills, pain that medicine does not control, vomiting that does not stop, or very little urine.'],
]);
f('internal-and-external-piles-difference', [
  ['Which piles are painful?', 'Outside piles, mainly when a blood clot forms. Inside piles usually bleed with no pain.'],
  ['Is bleeding from piles dangerous?', 'Always get bleeding checked. Other causes, like small growths or cancer, can look the same.'],
  ['What is the best diet for piles?', 'Lots of fibre (fruit, vegetables, whole grains, isabgol) and enough water to keep stools soft.'],
]);
