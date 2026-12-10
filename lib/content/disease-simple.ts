/**
 * Simple-English layer for the parts of the legacy disease pages (lib/diseases.ts) that are
 * still shown: page title, hero heading and line, signs list and causes list.
 * Written at about a 5th-grade reading level. No cure claims, no timelines, no medicine names.
 */
export interface DiseaseSimple {
  metaTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  symptoms: string[];
  causes: string[];
}

export const diseaseSimple: Record<string, DiseaseSimple> = {
  'hair-fall-homeopathy-treatment-allahabad': {
    metaTitle: 'Hair Fall: Causes, Tests and Homeopathy | Dr Adnan Ahmad, Prayagraj',
    heroTitle: 'Hair Fall: Causes, Tests and Homeopathy Visit',
    heroSubtitle: 'Find out why your hair is falling, which tests help, and when to see a doctor. Clinic in Prayagraj (Allahabad).',
    symptoms: ['Losing more than 100 hairs a day', 'Thin hair or bald patches on the scalp', 'Hairline moving back', 'Hair getting thin and weak', 'Hair fall with an itchy scalp or dandruff', 'Hair falling out in clumps or round patches'],
    causes: ['Low iron, vitamin D or B12, or not enough protein', 'Thyroid problems or PCOS', 'Stress, or an illness or fever a few months before', 'Scalp infection or dandruff', 'Hair loss that runs in the family', 'Harsh chemicals, hot tools and tight hairstyles', 'Body changes after having a baby'],
  },
  'piles-treatment-homeopathy-allahabad': {
    metaTitle: 'Piles (Bawasir): Signs, Care and Homeopathy | Prayagraj',
    heroTitle: 'Piles (Bawasir): Signs, Care and Homeopathy Visit in Prayagraj',
    heroSubtitle: 'Piles, fissure and fistula: when to see a doctor, and what happens at a visit.',
    symptoms: ['Bright red blood when you pass stool', 'Pain, burning or itching at the back passage', 'A lump that comes out at the back passage', 'Pushing hard to pass stool', 'Feeling you have not fully emptied', 'Mucus coming out'],
    causes: ['Hard stools or loose motions for a long time', 'Pressure during pregnancy', 'Not enough fibre or water', 'Sitting or standing for long hours', 'Lifting heavy things', 'Piles in the family', 'Extra body weight'],
  },
  'skin-disease-eczema-psoriasis-homeopathy-treatment': {
    metaTitle: 'Eczema and Psoriasis: Signs, Triggers and Homeopathy | Prayagraj',
    heroTitle: 'Eczema and Psoriasis: Signs, Triggers and Homeopathy Visit',
    heroSubtitle: 'Eczema, psoriasis and itchy rashes: what makes them worse, and good skin care.',
    symptoms: ['Red, itchy patches on the skin', 'Skin that is scaly, peeling or cracked', 'Blisters or wet, oozing skin (eczema)', 'Raised patches with silver scales (psoriasis)', 'Itching that is worse at night', 'Burning skin', 'Joint pain with a skin rash'],
    causes: ['The body\'s defence system acting up', 'Allergy to things around you', 'Stress', 'Skin problems that run in the family', 'Soaps, chemicals and perfumes', 'Dry, cold weather', 'Body changes, like during pregnancy'],
  },
  'kidney-stone-homeopathy-treatment': {
    metaTitle: 'Kidney Stone (Pathri): Signs, Danger Signs and Care | Prayagraj',
    heroTitle: 'Kidney Stone (Pathri): Signs, Danger Signs and Care',
    heroSubtitle: 'Very bad pain, fever or blood in the urine needs a doctor quickly.',
    symptoms: ['Very bad pain in the back or side that comes and goes', 'Pain that spreads to the groin', 'Blood in the urine', 'Feeling sick and vomiting', 'Passing urine often, or pain when passing urine', 'Cloudy or bad-smelling urine', 'Fever (if there is an infection)'],
    causes: ['Not drinking enough water', 'Too much salt, meat or sugar', 'Too much of some minerals in the urine', 'Stones in the family', 'Some health problems, like urine infections', 'Not moving enough', 'Some medicines'],
  },
  'pcos-thyroid-homeopathy-treatment': {
    metaTitle: 'PCOS and Thyroid: Signs, Tests and Homeopathy | Prayagraj',
    heroTitle: 'PCOS and Thyroid: Signs, Tests and Homeopathy Visit',
    heroSubtitle: 'Irregular periods, weight change and thyroid: which tests help, and what to ask your doctor.',
    symptoms: ['Irregular or missed periods (PCOS)', 'Weight gain, mostly around the stomach', 'Extra facial hair and pimples', 'Hair fall and thin hair', 'Tiredness and slow thinking (thyroid)', 'Feeling too cold or too hot', 'Trouble getting pregnant', 'Mood changes and feeling low'],
    causes: ['The body not using insulin well (PCOS)', 'The body\'s defence system attacking the thyroid', 'PCOS or thyroid problems in the family', 'Extra weight and not moving enough', 'Stress and poor sleep'],
  },
  'dandruff-homeopathy-treatment': {
    metaTitle: 'Dandruff: Causes, Scalp Care and Homeopathy | Prayagraj',
    heroTitle: 'Dandruff: Causes, Scalp Care and Homeopathy Visit',
    heroSubtitle: 'Itchy, flaky scalp: simple scalp care, and when to see a doctor. Clinic in Prayagraj (Allahabad).',
    symptoms: ['White or yellow flakes on the scalp', 'Itchy scalp', 'Oily scalp with flakes', 'Red scalp', 'Hair fall with dandruff'],
    causes: ['A yeast that lives on the scalp growing too much', 'Dry scalp', 'An oily, flaky skin problem (seborrhoeic dermatitis)', 'Not washing hair often enough', 'Stress', 'Cold, dry weather'],
  },
  'acne-homeopathy-treatment': {
    metaTitle: 'Pimples (Acne): Causes, Care and Homeopathy | Prayagraj',
    heroTitle: 'Pimples (Acne): Causes, Care and Homeopathy Visit',
    heroSubtitle: 'Pimples, deep lumps and scars: when to see a skin doctor.',
    symptoms: ['Pimples, blackheads and whiteheads on the face', 'Deep, painful lumps', 'Pimples on the chest or back', 'Marks and scars after pimples', 'Oily skin'],
    causes: ['Body changes in the teenage years, or PCOS', 'Heavy creams and make-up that block pores', 'Picking and squeezing pimples', 'Stress', 'For some people, a lot of sugar or milk', 'Some medicines'],
  },
  'migraine-headache-homeopathy-treatment': {
    metaTitle: 'Migraine and Headache: Causes, Danger Signs and Homeopathy | Prayagraj',
    heroTitle: 'Migraine and Headache: Causes, Danger Signs and Homeopathy Visit',
    heroSubtitle: 'Migraine, tension headache and sinus headache: what sets them off, and when to go to hospital.',
    symptoms: ['A throbbing headache, often on one side', 'Feeling sick and vomiting', 'Light and noise bother you', 'Flashing lights or zigzag lines before the pain', 'Pain that lasts 4 hours to 3 days', 'A stiff neck'],
    causes: ['Body changes, mostly in women around periods', 'Stress', 'Some foods and drinks for some people', 'Too little or too much sleep', 'Skipped meals', 'Not drinking enough water'],
  },
  'diabetes-support-homeopathy-treatment': {
    metaTitle: 'Diabetes: Basic Facts and Why Regular Care Matters | Prayagraj',
    heroTitle: 'Diabetes: Basic Facts and Why Regular Care Matters',
    heroSubtitle: 'Never stop insulin or diabetes medicine. Stay with your diabetes doctor.',
    symptoms: ['Feeling very thirsty and passing urine often', 'Losing weight without trying', 'Tiredness', 'Cuts and wounds that heal slowly', 'Blurry eyes', 'Tingling or numb hands and feet'],
    causes: ['Type 1: the body stops making insulin', 'Type 2: the body does not use insulin well', 'Extra weight and not moving enough', 'Diabetes in the family', 'PCOS'],
  },
  'asthma-allergy-homeopathy-treatment': {
    metaTitle: 'Asthma and Allergy: Signs, Triggers and Emergency Signs | Prayagraj',
    heroTitle: 'Asthma and Allergy: Signs, Triggers and Emergency Signs',
    heroSubtitle: 'Asthma, nose allergy and dust allergy: what sets them off, and when to get help fast.',
    symptoms: ['Wheezing and short breath', 'A tight chest', 'Coughing at night', 'Sneezing from allergy', 'Skin allergy along with breathing problems', 'Problems set off by dust, pollen or pet hair'],
    causes: ['Asthma or allergy in the family', 'Dust, pollen, mould and pet hair', 'Smoke and dirty air', 'Colds and chest infections', 'Stress', 'Exercise, for some people'],
  },
  'joint-pain-arthritis-homeopathy-treatment': {
    metaTitle: 'Joint Pain and Arthritis: Causes, Care and Homeopathy | Prayagraj',
    heroTitle: 'Joint Pain and Arthritis (Gathiya): Causes and Care',
    heroSubtitle: 'Rheumatoid arthritis, wear-and-tear arthritis, gout and back-to-leg pain.',
    symptoms: ['Pain and stiffness in the joints', 'Swelling and redness', 'Stiff joints in the morning', 'Joints that do not move fully', 'Bent or changed joints (in later stages)', 'Pain from the back down the leg'],
    causes: ['The body attacking its own joints (rheumatoid arthritis)', 'Wear and tear with age', 'Too much uric acid (gout)', 'Old injuries', 'Extra body weight', 'Arthritis in the family'],
  },
  'digestive-issues-homeopathy-treatment': {
    metaTitle: 'Gas, Acidity and IBS: Causes, Warning Signs and Homeopathy | Prayagraj',
    heroTitle: 'Gas, Acidity and IBS: Causes, Warning Signs and Homeopathy Visit',
    heroSubtitle: 'Gas, acidity, IBS, hard stools and a swollen stomach.',
    symptoms: ['Acidity and burning in the chest that keep coming back', 'A swollen stomach and gas', 'Toilet habits that keep changing (IBS)', 'Feeling sick', 'Hard stools and loose motions that come and go', 'Stomach cramps'],
    causes: ['Oily, spicy and packet foods', 'Stress and worry', 'A stomach germ called H. pylori', 'Foods that do not suit you', 'Not moving enough', 'Eating at odd times'],
  },
  'depression-anxiety-homeopathy-treatment': {
    metaTitle: 'Depression and Anxiety: When and Where to Get Help | Prayagraj',
    heroTitle: 'Depression and Anxiety: When and Where to Get Help',
    heroSubtitle: 'Worry, panic attacks, low mood and poor sleep. Help is there, and it works.',
    symptoms: ['Feeling sad or hopeless for a long time', 'Worry and panic attacks', 'Trouble sleeping', 'Tiredness and no interest in things', 'Staying away from people', 'Getting angry easily', 'Body signs of worry, like a racing heart and sweating'],
    causes: ['Long-lasting stress', 'A very upsetting event', 'Body changes, like thyroid problems', 'Low mood in the family', 'Feeling alone'],
  },
  'weight-management-homeopathy-treatment': {
    metaTitle: 'Weight Problems: Tests, Food and Habits | Prayagraj',
    heroTitle: 'Weight Problems: Tests, Food and Healthy Habits',
    heroSubtitle: 'Too much or too little weight: tests to check, food tips, and talking to your doctor.',
    symptoms: ['Gaining weight without knowing why', 'Trouble losing weight even with diet', 'Being underweight with poor hunger', 'Swelling from water in the body', 'Weight gain with hormone problems', 'Eating when upset or stressed'],
    causes: ['Thyroid problems', 'PCOS', 'Stress', 'Not moving enough', 'Too much sugar, fried and packet food', 'Some medicines'],
  },
  'urinary-problems-homeopathy-treatment': {
    metaTitle: 'Urine Problems (UTI): Signs and Warning Signs | Prayagraj',
    heroTitle: 'Urine Problems (UTI): Signs and Warning Signs',
    heroSubtitle: 'Burning urine, leaking urine and prostate problems.',
    symptoms: ['Burning when passing urine', 'Needing to pass urine often', 'Feeling the bladder is not empty', 'Blood in the urine', 'Pain in the lower stomach', 'Bed-wetting (children)'],
    causes: ['Germs in the urine tube', 'Not drinking enough water', 'Body changes after periods stop', 'Problems in the shape of the urine system', 'A large prostate in older men', 'Diabetes'],
  },
  'liver-issues-homeopathy-treatment': {
    metaTitle: 'Liver Health: Fatty Liver and Liver Tests | Prayagraj',
    heroTitle: 'Liver Health: Fatty Liver and Liver Tests',
    heroSubtitle: 'Fatty liver, liver tests and hepatitis: what to ask your doctor.',
    symptoms: ['Tiredness and weakness', 'Pain under the right ribs', 'High liver test results (SGOT, SGPT)', 'Yellow skin or eyes (jaundice)', 'A swollen stomach', 'Poor hunger'],
    causes: ['Extra weight and unhealthy food', 'Drinking alcohol', 'Liver virus infections (hepatitis)', 'Some medicines and herbal products', 'Diabetes and high cholesterol', 'The body attacking its own liver'],
  },
  'sinus-homeopathy-treatment': {
    metaTitle: 'Sinusitis: Signs, Care and Homeopathy | Prayagraj',
    heroTitle: 'Sinusitis: Signs, Care and Homeopathy Visit',
    heroSubtitle: 'Long-lasting sinus, growths in the nose (polyps) and sinus headache.',
    symptoms: ['A blocked or runny nose', 'Headache or pressure in the face', 'Mucus dripping down the throat', 'Less sense of smell', 'Sneezing again and again', 'Blocked nose in the morning'],
    causes: ['Allergy', 'A bent nose wall', 'Colds that keep coming back', 'Small growths in the nose (polyps)', 'Smoke, dust and dirty air'],
  },
  'child-diseases-homeopathy-treatment': {
    metaTitle: 'Child Health: Common Problems and Danger Signs | Prayagraj',
    heroTitle: 'Child Health: Common Problems and Danger Signs',
    heroSubtitle: 'High fever, trouble breathing or a very sleepy child? See a doctor right away.',
    symptoms: ['Sore throats that keep coming back', 'Colds again and again', 'Snoring', 'Bed-wetting', 'Very active and cannot sit still', 'Poor hunger or slow growth', 'Ear infections'],
    causes: ['Colds and germs passed around at school', 'Not eating enough healthy food', 'Allergy', 'Problems that run in the family', 'Smoke and dirty air'],
  },
  'sexual-health-homeopathy-treatment': {
    metaTitle: 'Sexual Health Problems in Men: Causes and Private Help | Prayagraj',
    heroTitle: 'Sexual Health Problems in Men: Causes and Private Help',
    heroSubtitle: 'Erection problems, early release and low desire. Talk in private.',
    symptoms: ['Trouble getting or keeping an erection', 'Releasing too early', 'Low desire', 'Feeling weak or tired after sex', 'Worry about how you will do', 'Night-time release (nightfall)'],
    causes: ['Low male hormone', 'Stress and worry', 'Diabetes and heart problems', 'Problems in the relationship', 'Smoking, alcohol and not moving enough', 'Some medicines'],
  },
  'fissure-fistula-homeopathy-treatment': {
    metaTitle: 'Fissure and Fistula: Signs and Care | Prayagraj',
    heroTitle: 'Fissure and Fistula: Signs and Care',
    heroSubtitle: 'Fissure and fistula: when you must see a surgeon.',
    symptoms: ['Sharp, cutting pain when you pass stool', 'Bright red blood', 'Pus coming from a small hole near the back passage', 'Small skin flaps around the back passage', 'Hard stools for a long time'],
    causes: ['Hard stools and pushing hard', 'Loose motions for a long time', 'A boil near the back passage (fistula)', 'Some gut diseases', 'Having a baby'],
  },
  'recurring-fever-homeopathy-treatment': {
    metaTitle: 'Fever That Keeps Coming Back: Tests and Warning Signs | Prayagraj',
    heroTitle: 'Fever That Keeps Coming Back: Tests and Warning Signs',
    heroSubtitle: 'You need tests to find out why the fever keeps coming back.',
    symptoms: ['Fever every few weeks', 'Fever that rises in the evening', 'Weakness with fever', 'Sweating at night', 'Tiredness for weeks after the fever'],
    causes: ['An old infection that was not fully treated', 'Malaria coming back', 'TB', 'Urine infection', 'A virus that stays for a while', 'Not eating enough healthy food'],
  },
  'alopecia-areata-homeopathy-treatment': {
    metaTitle: 'Alopecia Areata (Round Bald Patches): Causes and Homeopathy | Prayagraj',
    heroTitle: 'Alopecia Areata: Round Bald Patches and Homeopathy Visit',
    heroSubtitle: 'Patchy hair loss: causes, what to expect, and when to see a skin doctor.',
    symptoms: ['Round bald patches on the scalp', 'Loss of eyebrow or beard hair', 'Loss of all scalp hair (rare)', 'Small dents in the nails', 'Feeling upset about how you look'],
    causes: ['The body\'s defence system attacking hair roots', 'Stress, which can set it off', 'It runs in some families', 'Linked to thyroid problems', 'Linked to other skin problems like vitiligo'],
  },
};
