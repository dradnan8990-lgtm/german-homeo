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
  ['How do I know if my headache is a migraine?', 'Migraine is usually throbbing, often one-sided, worse with activity and comes with nausea or sensitivity to light and sound. Tension headache is a dull, pressing pain on both sides.'],
  ['How long does a migraine last?', 'Usually 4 to 72 hours without treatment.'],
  ['Which headache is an emergency?', 'A sudden "worst ever" headache, headache with fever and stiff neck, weakness, confusion, a fit, or after a head injury. Call 112.'],
]);
f('acidity-and-gas-difference', [
  ['Is burning in the chest acidity or gas?', 'Burning behind the breastbone is typical of acidity. Gas usually causes bloating and fullness. Chest pain with sweating or short breath may be the heart: call 112.'],
  ['What should I eat for acidity and gas?', 'Small, regular meals, less oily and spicy food, fewer fizzy drinks, and an early dinner.'],
  ['When should I see a doctor for acidity?', 'If swallowing is difficult, you lose weight, vomit, pass black stools, or symptoms last more than 2 to 3 weeks.'],
]);
f('stomach-ache-after-party-oily-food', [
  ['What should I eat after an upset stomach?', 'Light food such as khichdi, curd rice, banana or toast, with plenty of fluids.'],
  ['How long does a stomach upset last after a party?', 'Usually 24 to 48 hours.'],
  ['When is stomach pain after eating out serious?', 'Very bad or constant pain, blood in stool or vomit, high fever, or signs of loss of water from the body.'],
]);
f('fatty-liver-symptoms-and-grades', [
  ['Is grade 1 fatty liver serious?', 'It is usually mild and reversible with lifestyle change, but it is a warning sign to check sugar, cholesterol and weight.'],
  ['Can fatty liver be reversed?', 'Yes, in many people. Losing 7 to 10 percent of body weight, regular activity and avoiding alcohol reduce liver fat.'],
  ['Does an ultrasound show liver damage?', 'It shows fat, not scarring. A FibroScan or blood scores check for scarring.'],
]);
f('haddi-tod-bukhar-dengue-chikungunya-viral-fever', [
  ['What is haddi tod bukhar in English?', 'It usually refers to dengue ("break-bone fever") or chikungunya, both spread by Aedes mosquitoes.'],
  ['Which painkiller is safe in dengue?', 'Paracetamol as advised by a doctor. Avoid aspirin and ibuprofen.'],
  ['When is dengue dangerous?', 'Belly pain, long-lasting vomiting, bleeding, drowsiness or very little urine, often as the fever settles. Go to hospital.'],
]);
f('rheumatoid-arthritis-early-symptoms', [
  ['What are the first signs of rheumatoid arthritis?', 'Painful, swollen small joints of the hands or feet on both sides, with morning stiffness lasting more than 30 minutes.'],
  ['Which test confirms rheumatoid arthritis?', 'Blood tests such as rheumatoid factor and anti-CCP, with ESR or CRP, plus check-up by a rheumatologist.'],
  ['Can rheumatoid arthritis be controlled?', 'Yes. Early treatment with disease-modifying medicines controls it well in many people and prevents joint damage.'],
]);
f('types-of-cough-sounds', [
  ['What does a barking cough mean?', 'In young children it usually means croup, a viral infection of the voice box.'],
  ['When is a cough a sign of TB?', 'A cough lasting more than 2 weeks, mainly with fever, weight loss or night sweats, should be tested for tuberculosis.'],
  ['When should I worry about a cough?', 'Breathing trouble, coughing blood, chest pain, high fever, or a baby under 3 months with a cough.'],
]);
f('child-stomach-pain-when-to-worry', [
  ['What is the most common cause of tummy pain in children?', 'Constipation.'],
  ['How do I know if it is appendicitis?', 'Pain that starts near the belly button and moves to the lower right side, gets worse with movement, with fever or vomiting. See a doctor the same day.'],
  ['Can I give a stomach syrup?', 'Ask a doctor first. Painkillers and syrups can hide serious causes.'],
]);
f('why-do-babies-cry-at-night', [
  ['Why does my baby cry after feeding?', 'Wind, reflux, overtiredness or a growth spurt are common reasons. Burp the baby and hold them upright.'],
  ['When does colic stop?', 'Colic usually peaks around 6 weeks and settles by 3 to 4 months.'],
  ['When is a crying baby an emergency?', 'Fever in a baby under 3 months, a weak or high-pitched cry, floppiness, green vomit, or breathing trouble.'],
]);
f('hair-fall-reasons-in-male-and-female', [
  ['Which deficiency causes hair fall?', 'Low iron (ferritin), vitamin D and B12, and low protein intake are common contributors. Thyroid problems also cause hair fall.'],
  ['Is hair fall after fever normal?', 'Yes. Shedding often starts 2 to 3 months after a fever or illness and usually recovers.'],
  ['Which test should I do for hair fall?', 'Your doctor may suggest a blood count, ferritin, thyroid tests and vitamin levels.'],
]);
f('thyroid-symptoms-in-female', [
  ['Which test checks thyroid?', 'A TSH blood test, often with free T4.'],
  ['Can thyroid cause weight gain and hair fall?', 'Yes, an underactive thyroid often causes both.'],
  ['Can I stop thyroid tablets once TSH is normal?', 'No. A normal TSH usually means the dose is right. Do not stop without your doctor.'],
]);
f('ear-discharge-causes-and-treatment', [
  ['Should I put oil in a discharging ear?', 'No. Oil and home drops can worsen infection if the eardrum has a hole.'],
  ['Can ear discharge cause hearing loss?', 'Yes, repeated infections can damage the eardrum and middle ear.'],
  ['Which doctor should I see?', 'An ENT (ear, nose and throat) expert doctor.'],
]);
f('can-kidney-stone-pass-on-its-own', [
  ['What size kidney stone can pass on its own?', 'Stones under about 4 to 5 mm usually pass on their own.'],
  ['How long does a kidney stone take to pass?', 'Often days to a few weeks, depending on size and position.'],
  ['When is kidney stone pain an emergency?', 'With fever or chills, uncontrolled pain, long-lasting vomiting or very little urine.'],
]);
f('internal-and-external-piles-difference', [
  ['Which piles are painful?', 'External piles, mainly when a clot forms. Internal piles usually bleed without pain.'],
  ['Is bleeding from piles dangerous?', 'Bleeding should always be checked, because other causes such as polyps or cancer can look similar.'],
  ['What is the best diet for piles?', 'High fibre (fruit, vegetables, whole grains, isabgol) and enough water to keep stools soft.'],
]);
