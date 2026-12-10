import type { DeepContent } from './deep-types';

type F = Array<[string, string]>;
const faq = (items: F, sections = ''): DeepContent => ({ sections, faqs: items.map(([question, answer]) => ({ question, answer })) });
const CLINIC = 'Dr Adnan Ahmad sees patients at German Homoeopathic Clinic in Prayagraj (Allahabad). Send a WhatsApp message or request a callback to book, and bring your reports and medicine list.';

/** FAQs (and a few extra sections) for basics, evidence, comparisons, medicines, safety and careers posts. */
export const deepGeneral: Record<string, DeepContent> = {
  'what-is-homeopathy': faq([
    ['Who invented homeopathy?', 'Homeopathy was developed by the German physician Samuel Hahnemann at the end of the 18th century. He published his key ideas in 1796 and his main book, the Organon, in 1810.'],
    ['Is homeopathy legal in India?', 'Yes. Homeopathy is a recognised system of medicine in India, regulated by the National Commission for Homoeopathy. Practitioners need a recognised degree and registration.'],
    ['Is homeopathy the same as herbal medicine?', 'No. Herbal medicines contain measurable amounts of plant substances. Most homeopathic medicines are diluted so much that little or none of the original substance remains.'],
    ['Where can I see a homeopathic doctor in Prayagraj?', CLINIC],
  ]),
  'how-does-homeopathy-work': faq([
    ['Is homeopathy just a placebo?', 'Large reviews have found that the effects of homeopathic medicines in trials are, overall, consistent with placebo. The consultation itself, natural recovery and lifestyle advice can still help people feel better.'],
    ['Why does homeopathy take a long history?', 'Homeopaths choose medicines based on the whole person, so they ask about sleep, appetite, mood and what makes symptoms better or worse, not only the diagnosis.'],
    ['Can homeopathy work alongside modern medicine?', 'Many patients use both. Keep taking prescribed medicines and tell every doctor what you take.'],
  ]),
  'homeopathy-principle-like-cures-like': faq([
    ['What does similia similibus curentur mean?', 'It is Latin for "let like be cured by like", the founding principle of homeopathy.'],
    ['Is like cures like the same as vaccination?', 'No. Vaccines work through a measurable immune response to real amounts of antigen. Homeopathic medicines are usually far more dilute and work on a different claimed principle.'],
    ['What is the minimum dose principle?', 'Homeopaths aim to use the smallest dose they believe will act, which is why medicines are highly diluted.'],
  ]),
  'how-homeopathy-was-discovered': faq([
    ['When did homeopathy start?', 'Hahnemann\'s key experiment with cinchona bark was in 1790, and he published his principles in 1796.'],
    ['When did homeopathy come to India?', 'Homeopathy reached India in the 19th century and spread widely, especially from Bengal, in the following decades.'],
    ['Who regulates homeopathy in India today?', 'The National Commission for Homoeopathy (NCH), set up under the NCH Act 2020, regulates homeopathic education and practice.'],
  ]),
  'how-homeopathic-medicine-is-made': faq([
    ['What is succussion?', 'Succussion is the vigorous shaking of a homeopathic dilution at each step. Homeopaths believe it is essential to the medicine\'s action.'],
    ['Are homeopathic medicines tested for quality in India?', 'Manufacturers need a licence, and standards are set in the Homoeopathic Pharmacopoeia of India. Buy from licensed pharmacies.'],
    ['Do homeopathic medicines contain the original substance?', 'Mother tinctures and low potencies do. High potencies such as 30C almost certainly contain none of the original molecules.'],
  ]),
  'what-is-homeopathic-medicine-made-of': faq([
    ['Can people with diabetes take homeopathic pills?', 'Occasional doses contain very little sugar. Frequent doses add up, so ask your doctor about drops in water or fewer globules.'],
    ['Do homeopathic tablets contain lactose?', 'Many tablets are made with lactose. Tell your doctor if you are lactose intolerant.'],
    ['Are homeopathic medicines vegetarian?', 'Most are, but a few come from animal sources. Ask your doctor or pharmacist if this matters to you.'],
  ]),
  'what-does-a-homeopathy-doctor-do': faq([
    ['How do I check if a homeopath is registered?', 'Ask for their registration number and check it with the state board or council of homoeopathy, or the central register maintained under the NCH.'],
    ['Can a homeopathic doctor order blood tests?', 'Yes, homeopathic doctors can advise and review tests, and should refer you to other specialists when needed.'],
    ['Is a BHMS doctor a real doctor?', 'A BHMS graduate is a registered medical practitioner of homeopathy in India. They should practise within homeopathy and refer for conditions outside it.'],
  ]),
  'what-happens-in-homeopathy-treatment': faq([
    ['How long is a first homeopathy consultation?', 'First consultations are usually longer than routine clinic visits because the doctor takes a detailed history. Ask the clinic for the expected time when booking.'],
    ['How often are follow-ups?', 'It depends on the problem. Your doctor should explain when to come back and what change to look for.'],
    ['What should I bring to the first visit?', 'Recent reports, prescriptions, all your current medicines and a short symptom diary. Our free first-visit checklist has a printable template.'],
    ['How do I book in Prayagraj?', CLINIC],
  ]),
  'why-do-people-choose-homeopathy': faq([
    ['Is homeopathy good for chronic problems?', 'Some people choose it for long-standing, non-urgent problems. Evidence of benefit beyond placebo is weak, so get a proper diagnosis and set a review date.'],
    ['What should homeopathy never be used for?', 'Emergencies, serious infections, conditions needing surgery, cancer treatment, and any situation where delaying effective treatment could cause harm.'],
    ['Can I use homeopathy and keep my regular medicines?', 'Yes. Never stop prescribed medicines because you have started homeopathy.'],
  ]),
  'homeopathy-meaning': faq([
    ['What is the difference between homeopathy and homoeopathy?', 'They are two spellings of the same word. Homoeopathy is the older British spelling used in official Indian names.'],
    ['What is a homeopath called in Hindi?', 'A homeopathic doctor is usually called होम्योपैथिक डॉक्टर.'],
    ['What does potency mean in homeopathy?', 'Potency is the dilution level of a medicine, such as 30C or 200C.'],
  ]),
  'is-homeopathy-effective': faq([
    ['Why do so many people say homeopathy worked for them?', 'Natural recovery, the ups and downs of symptoms, the placebo effect and a caring consultation can all lead to real improvement that feels like the medicine worked.'],
    ['Is there any good evidence for homeopathy?', 'Some individual studies report positive results, but independent reviews of the best-quality trials have not found reliable evidence of benefit beyond placebo.'],
    ['Should I try homeopathy?', 'If you choose to, use it alongside proper diagnosis, keep prescribed medicines, and agree a review date. Never use it for emergencies or serious illness.'],
  ]),
  'is-homeopathy-scientifically-proven': faq([
    ['What is Avogadro\'s number and why does it matter?', 'It tells us how many molecules are in a given amount of a substance. Beyond about 12C, it is unlikely that any molecule of the original substance remains in a homeopathic dilution.'],
    ['What is water memory?', 'It is the idea that water retains a "memory" of substances diluted in it. It has not been reliably shown in independent, repeatable experiments.'],
    ['Does the Indian government fund homeopathy research?', 'Yes, through the Central Council for Research in Homoeopathy under the Ministry of Ayush.'],
  ]),
  'why-homeopathy-is-called-pseudoscience': faq([
    ['Is homeopathy dangerous?', 'Diluted medicines are unlikely to cause direct harm. The main danger is delaying effective treatment for serious illness.'],
    ['Do doctors in India use homeopathy?', 'Homeopathy is practised by registered homeopathic doctors (BHMS and above). It is a separate system from modern medicine.'],
    ['Why does your clinic share this criticism?', 'We believe patients deserve honest information so they can make safe choices.'],
  ]),
  'is-homeopathy-banned-in-germany': faq([
    ['Can you buy homeopathic medicines in Germany?', 'Yes. Homeopathic medicines are still sold in German pharmacies.'],
    ['Why did Germany debate homeopathy?', 'The debate is about whether statutory health insurance should pay for treatments without good scientific evidence.'],
    ['Is homeopathy banned in India?', 'No. It is a recognised and regulated system of medicine in India.'],
  ]),
  'is-homeopathy-banned-in-europe': faq([
    ['Did the UK ban homeopathy?', 'No. NHS England stopped funding homeopathy prescriptions in 2017, but homeopathic products are still legal.'],
    ['Did France ban homeopathy?', 'No. France stopped reimbursing homeopathic medicines through national health insurance in 2021.'],
    ['Why are countries reducing funding for homeopathy?', 'Because reviews have not found reliable evidence that it works better than placebo.'],
  ]),
  'is-homeopathy-approved-by-who': faq([
    ['Does the WHO recommend homeopathy?', 'No. The WHO does not recommend homeopathy as a treatment and has warned against using it for serious illnesses.'],
    ['What did the WHO say in 2009?', 'WHO officials warned against using homeopathy for HIV, tuberculosis, malaria, influenza and infant diarrhoea.'],
    ['What should I do for a child with diarrhoea?', 'Give oral rehydration solution and zinc as advised by a doctor, and seek care urgently for signs of dehydration.'],
  ]),
  'homeopathy-success-stories-reddit': faq([
    ['Are online homeopathy reviews reliable?', 'They describe real experiences but cannot show the medicine caused the improvement. Natural recovery and other changes often explain results.'],
    ['What is regression to the mean?', 'People tend to start treatment when symptoms are worst, so symptoms are likely to improve afterwards anyway.'],
    ['Does your clinic show testimonials?', 'No. We do not publish testimonials or ratings as proof of results.'],
  ]),
  'homeopathy-vs-electro-homeopathy': faq([
    ['Is electro-homeopathy recognised in India?', 'It is not part of the homoeopathy system regulated under the NCH Act 2020. Check the current legal position before relying on any electro-homeopathy qualification.'],
    ['Does electro-homeopathy use electricity?', 'No. Despite the name, it does not use electricity.'],
    ['How do I check a homeopathic doctor\'s degree?', 'Ask for their degree (such as BHMS or MD Hom) and registration number, and verify it with the state board.'],
  ]),
  'can-homeopathy-doctor-practice-allopathy': faq([
    ['Can a BHMS doctor give injections?', 'Generally, homeopathic doctors should practise homeopathy. Some states allow limited prescribing of allopathic medicines after specified training. Ask what applies to your doctor.'],
    ['Why does BHMS include surgery?', 'Students study surgery as a subject, but homeopathic doctors do not perform operations in practice.'],
    ['What should I do if a clinic gives unlabelled tablets?', 'Ask exactly what you are being given. You have the right to know the name and contents of every medicine.'],
  ]),
  'homeopathy-vs-allopathy-vs-ayurveda': faq([
    ['Which is better: homeopathy, allopathy or Ayurveda?', 'It depends on the problem. Modern medicine has the strongest evidence and is essential for emergencies and serious illness. Use any system safely alongside proper diagnosis.'],
    ['Can I combine all three?', 'Many people do. Tell every doctor everything you take, because Ayurvedic and herbal products can interact with modern medicines.'],
    ['Which system is safest?', 'Every system has risks. Diluted homeopathic medicines rarely cause direct harm, but delaying effective treatment can. Poor-quality herbal products can be harmful.'],
  ]),
  'homeopathy-vs-ayurveda-difference': faq([
    ['Is homeopathy part of AYUSH?', 'Yes. AYUSH stands for Ayurveda, Yoga and Naturopathy, Unani, Siddha, Sowa-Rigpa and Homoeopathy, all under the Ministry of Ayush.'],
    ['What degree do homeopathic and Ayurvedic doctors have?', 'Homeopathic doctors hold a BHMS; Ayurvedic doctors hold a BAMS.'],
    ['Are homeopathic medicines herbal?', 'Some start from plants, but most are diluted so far that they are not herbal medicines in the usual sense.'],
  ]),
  'can-i-take-homeopathy-with-allopathic-medicine': faq([
    ['Should I stop my BP or sugar medicine when starting homeopathy?', 'No. Stopping these medicines can be dangerous. Keep taking them and talk to the doctor who prescribed them.'],
    ['How long should I wait between homeopathic and allopathic medicines?', 'Many homeopaths suggest about 30 minutes. Follow your own doctor\'s advice.'],
    ['Which homeopathic products can interact with medicines?', 'Mother tinctures, low potencies and alcohol-based liquids are the ones to discuss with your doctor.'],
    ['Can I consult in Prayagraj while on other medicines?', CLINIC],
  ]),
  'can-homeopathy-and-ayurvedic-be-taken-together': faq([
    ['Do homeopathic and Ayurvedic medicines interact?', 'Highly diluted homeopathic medicines are unlikely to interact, but Ayurvedic medicines contain active ingredients that can interact with modern medicines.'],
    ['How do I know which product is helping?', 'Start one new product at a time where possible and keep a symptom diary.'],
    ['What side effects should I watch for with Ayurvedic medicines?', 'Stop and see a doctor for yellow eyes, dark urine, rash, unusual tiredness or swelling.'],
  ]),
  'homeopathy-during-chemotherapy': faq([
    ['Can homeopathy cure cancer?', 'No. Homeopathy does not treat or cure cancer. Delaying cancer treatment can be fatal.'],
    ['Can homeopathy reduce chemotherapy side effects?', 'Evidence is limited. Proven supportive treatments exist for many side effects; ask your cancer team first.'],
    ['Is fever during chemotherapy serious?', 'Yes. Fever during chemotherapy can be a medical emergency. Contact your hospital immediately.'],
  ]),
  'homeopathy-mother-tincture-for-heart': faq([
    ['Can Crataegus replace heart medicines?', 'No. Do not stop or replace heart medicines. Hawthorn tinctures can interact with heart and blood pressure medicines.'],
    ['What are signs of a heart attack?', 'Chest pain or pressure, sweating, breathlessness, or pain spreading to the arm, neck or jaw. Call 112 immediately.'],
    ['Should I tell my cardiologist about homeopathy?', 'Yes. Show them every bottle you take.'],
  ]),
  'homeopathy-medicine-after-alcohol': faq([
    ['Does alcohol cancel homeopathic medicine?', 'There is no reliable evidence either way. Alcohol does worsen many conditions, so limiting it is sensible.'],
    ['Which medicines are dangerous with alcohol?', 'Metronidazole, tinidazole, disulfiram, some sleeping pills, painkillers and diabetes medicines among others. Ask your pharmacist.'],
    ['Where can I get help to cut down drinking?', 'Talk to your doctor confidentially. Support is available and effective.'],
  ]),
  'how-to-take-homeopathic-pills': faq([
    ['Should I touch homeopathic pills with my hands?', 'Homeopaths usually advise tipping them into the cap rather than your hand.'],
    ['Can I swallow homeopathic pills with water?', 'They are usually dissolved under or on the tongue. Follow your prescription.'],
    ['What if I take an extra dose by mistake?', 'An extra dose of highly diluted globules is unlikely to cause harm. For tinctures or if a child swallows a bottle, seek medical advice.'],
  ]),
  'homeopathy-medicine-before-or-after-food': faq([
    ['How long after eating can I take homeopathic medicine?', 'Many homeopaths advise about 15 to 30 minutes before or after food or drink other than water.'],
    ['Can I take homeopathic medicine at night?', 'Yes, if prescribed. Take it at the times your doctor advised.'],
    ['Can I drink tea after homeopathic medicine?', 'Many homeopaths ask for a gap of about 30 minutes. Follow your doctor\'s advice.'],
  ]),
  'homeopathy-medicine-in-flight': faq([
    ['Do airport X-rays damage homeopathic medicine?', 'There is no good evidence that they do.'],
    ['Can I carry mother tinctures on a flight?', 'They count as liquids. Check your airline\'s rules; carry a prescription for larger amounts.'],
    ['Should I carry my regular medicines in hand luggage?', 'Yes. Never pack essential medicines only in checked baggage.'],
  ]),
  'homeopathy-sugar-globules-explained': faq([
    ['What do globule numbers like 30 or 40 mean?', 'They indicate the size of the sugar ball, not the strength of the medicine.'],
    ['Are plain sugar globules medicine?', 'No. They become a homeopathic medicine only when medicated with a diluted liquid.'],
    ['How should globules be stored?', 'Sealed, away from heat, sunlight, moisture and strong smells.'],
  ]),
  'homeopathy-sugar-pills-diabetes': faq([
    ['How much sugar is in homeopathic globules?', 'A few small globules contain very little sugar, much less than a teaspoon.'],
    ['Can homeopathy treat diabetes?', 'No. Keep taking insulin or diabetes tablets and see your diabetes doctor regularly.'],
    ['Are there sugar-free homeopathic options?', 'Ask your doctor about liquid drops diluted in water.'],
  ]),
  'homeopathic-drops-vs-pills': faq([
    ['Are drops stronger than pills?', 'Homeopaths consider them equivalent at the same potency.'],
    ['Are homeopathic drops safe for children?', 'Drops often contain alcohol, so globules are usually preferred for children.'],
    ['How do I take homeopathic drops?', 'Usually in a little water, using the number of drops prescribed. Do not touch the dropper with your mouth.'],
  ]),
  'how-to-store-homeopathic-medicine': faq([
    ['Should homeopathic medicine be kept in the fridge?', 'Not usually. A cool, dry cupboard away from sunlight is enough unless the label says otherwise.'],
    ['Can I transfer globules to another bottle?', 'It is better not to, because you lose the label and batch details.'],
    ['When should I throw homeopathic medicine away?', 'If it is past its date, discoloured, sticky, cloudy, smells unusual or has a broken seal.'],
  ]),
  'homeopathy-potency-explained': faq([
    ['Which potency is the strongest?', 'Homeopaths consider higher dilutions to act more deeply, but this is not supported by science. Potency should be chosen by your doctor.'],
    ['What does 1M mean?', '1M means 1000C.'],
    ['What is LM potency?', 'LM (or Q) potencies are diluted 1 in 50,000 at each step and are often given in liquid form.'],
  ]),
  'homeopathy-potency-30-vs-200': faq([
    ['Is 200C better than 30C?', 'Not necessarily. Homeopaths choose potency for each patient. Do not switch on your own.'],
    ['How often should 200C be taken?', 'Only as prescribed. Homeopaths usually give higher potencies less often.'],
    ['What if 30C is not working?', 'Go back to your doctor for a review rather than buying a higher potency.'],
  ]),
  'homeopathy-potency-c-vs-ch': faq([
    ['Is 30C the same as 30CH?', 'Yes. C and CH mean the same centesimal dilution.'],
    ['Is 6X the same as 3C?', 'They have the same overall dilution (1 in a million), though made in different steps.'],
    ['What does Q mean on a homeopathy bottle?', 'Q or Ø usually means mother tincture, but some makers use Q for LM potencies. Check the full label.'],
  ]),
  'mother-tincture-meaning-and-uses': faq([
    ['Is mother tincture safe?', 'It can be when prescribed and used correctly, but it contains real plant substances and alcohol, so it has the same cautions as a herbal medicine.'],
    ['How is mother tincture different from 30C?', 'Mother tincture is concentrated; 30C is diluted so much that none of the original substance is likely to remain.'],
    ['Can children take mother tinctures?', 'Only if a doctor specifically advises it, because of the alcohol and active ingredients.'],
  ]),
  'homeopathy-mother-tincture-dosage': faq([
    ['How many drops of mother tincture should I take?', 'Only the number your doctor prescribes. There is no universal safe dose.'],
    ['Should mother tincture be taken in water?', 'Often yes, but follow your prescription.'],
    ['What if I take too much mother tincture?', 'Seek medical advice, especially for children or if you feel unwell.'],
  ]),
  'coffee-and-homeopathic-medicine': faq([
    ['Does coffee cancel homeopathic medicine?', 'There is no good-quality evidence that it does. Follow your own doctor\'s advice.'],
    ['How long should I wait after coffee to take my dose?', 'If your doctor asks you to avoid coffee near doses, a gap of at least 30 minutes is a sensible approach.'],
    ['Can I drink green tea during homeopathy?', 'Usually yes, with a gap around doses if your doctor asks.'],
  ]),
  'onion-garlic-and-homeopathic-medicine': faq([
    ['Do I have to stop eating onion during homeopathy?', 'Not necessarily. There is no reliable evidence onion affects homeopathic medicine. Ask your doctor what they prefer.'],
    ['Can I eat garlic while taking homeopathy?', 'Usually yes, with a clean mouth around doses.'],
    ['Why do homeopaths advise avoiding strong smells?', 'It is a traditional belief that strong substances may interfere with medicines.'],
  ]),
  'eggs-and-homeopathic-medicine': faq([
    ['Is non-veg allowed during homeopathic treatment?', 'Homeopathy does not require a vegetarian diet. Diet advice should be based on your condition.'],
    ['Can I drink milk with homeopathic medicine?', 'Keep a gap around doses if your doctor asks; there is no general rule against milk.'],
    ['What foods should I avoid?', 'That depends on your condition, for example spicy food for acidity or alcohol for liver problems.'],
  ]),
  'homeopathy-diet-chart': faq([
    ['Is there a diet chart for homeopathy?', 'There is no proven homeopathy diet. Eat a balanced diet and follow any condition-specific advice.'],
    ['Do I need to avoid sour foods?', 'There is no general evidence-based reason to avoid sour foods.'],
    ['Can I get a diet plan for my condition?', 'Ask your treating doctor or a registered dietitian.'],
  ]),
  'precautions-while-taking-homeopathic-medicine': faq([
    ['Can I take homeopathy during periods?', 'Yes. There is no general reason to stop during periods unless your doctor advises it.'],
    ['Can I exercise during homeopathic treatment?', 'Yes. Regular activity is good for health.'],
    ['What are warning signs during treatment?', 'Chest pain, breathing difficulty, fainting, severe pain, blood in vomit or stool, high fever, a rash with fever, or quickly worsening symptoms.'],
  ]),
  'mint-toothpaste-and-homeopathy': faq([
    ['Can I use regular toothpaste with homeopathy?', 'There is no reliable evidence that mint toothpaste affects homeopathic medicine. Keep brushing with fluoride toothpaste.'],
    ['How long after brushing should I take my dose?', 'If your doctor prefers, about 30 minutes.'],
    ['Is there a homeopathy-safe toothpaste?', 'A mild-flavoured fluoride toothpaste is a simple option if your doctor asks you to avoid strong mint.'],
  ]),
  'does-homeopathy-have-side-effects': faq([
    ['Can homeopathic medicine make symptoms worse?', 'Some homeopaths describe a brief "aggravation", but a new or worsening symptom should always be checked by a doctor.'],
    ['Are homeopathic medicines safe long term?', 'Highly diluted medicines are low-risk, but long-term use should always be reviewed, and tinctures need more care.'],
    ['What is the biggest risk of homeopathy?', 'Delaying effective treatment for a serious condition.'],
  ]),
  'homeopathy-side-effects-on-skin': faq([
    ['Is a rash after homeopathy a good sign?', 'Do not assume so. A new rash should be checked by a doctor.'],
    ['When is a rash an emergency?', 'Facial or lip swelling, trouble breathing, widespread blisters or peeling, sore eyes and mouth, or spots that do not fade when pressed.'],
    ['Can homeopathic creams cause allergy?', 'Yes. Plant extracts in creams can cause contact allergy. Patch-test new creams.'],
  ]),
  'is-homeopathy-safe': faq([
    ['Is homeopathy safe for elderly people?', 'Diluted medicines are low-risk, but older people often take many medicines, so tinctures and interactions need care.'],
    ['Can homeopathy be harmful?', 'Mainly by delaying effective treatment, by causing people to stop prescribed medicines, or through poor-quality products.'],
    ['How do I choose a safe homeopathic doctor in Prayagraj?', `Check their degree and registration, and choose a doctor who explains limits honestly. ${CLINIC}`],
  ]),
  'does-homeopathic-medicine-expire': faq([
    ['How long does homeopathic medicine last after opening?', 'It depends on the product and storage. Check the label and discard anything that looks or smells unusual.'],
    ['Can expired homeopathic medicine harm me?', 'It may be contaminated or ineffective. It is safer to replace it.'],
    ['Where is the expiry date on homeopathic bottles?', 'On the label, with the batch number and manufacturing date.'],
  ]),
  'homeopathy-expiry-date-na-meaning': faq([
    ['What does Exp NA mean on homeopathic medicine?', '"NA" means "not applicable": the manufacturer has not assigned an expiry date. It does not mean the medicine lasts forever.'],
    ['How do I check if an NA-labelled medicine is still good?', 'Check the manufacturing date, the seal and the appearance, and ask your pharmacist.'],
    ['Should I replace old homeopathic medicine?', 'When in doubt, yes. It is usually inexpensive.'],
  ]),
  'does-homeopathy-contain-alcohol': faq([
    ['Do homeopathic globules contain alcohol?', 'Very little, because the alcohol evaporates after the globules are medicated.'],
    ['Can Muslims take homeopathic medicine?', 'People who avoid alcohol can ask for globules or tablets instead of liquids.'],
    ['Can homeopathic liquid be given to children?', 'Usually globules are preferred for children because liquids can contain a lot of alcohol.'],
  ]),
  'homemade-homeopathic-remedies': faq([
    ['Can I make homeopathic medicine at home?', 'It is not advisable. There is no quality control, and some starting plants are toxic.'],
    ['What home remedies help a cold?', 'Rest, warm fluids, honey for cough (not for babies under one), steam and saltwater gargles.'],
    ['Where should I buy homeopathic medicine?', 'From a licensed pharmacy, in sealed, labelled bottles.'],
  ]),
  'buying-homeopathic-medicine-online': faq([
    ['How do I know if homeopathic medicine is fake?', 'Check the seal, label, batch number, manufacturer and dates, and buy from licensed sellers.'],
    ['Is it legal to advertise a cure for diabetes in India?', 'No. The Drugs and Magic Remedies Act prohibits advertising remedies for diabetes and many other listed conditions.'],
    ['Can I get a prescription online?', 'Only after a proper consultation with a registered doctor, following the telemedicine guidelines.'],
  ]),
  'homeopathic-pills-for-sleep': faq([
    ['Do homeopathic sleeping pills work?', 'Evidence is weak. Treating the cause and good sleep habits work better.'],
    ['What is CBT for insomnia?', 'A structured talking therapy that changes sleep habits and thoughts about sleep. It is a well-tested treatment.'],
    ['When is poor sleep a sign of something serious?', 'Loud snoring with breathing pauses, low mood, or daytime sleepiness affecting work or driving.'],
  ]),
  'how-long-does-homeopathy-take-to-work': faq([
    ['Why can\'t a homeopath give a fixed timeline?', 'Because responses vary, many conditions change on their own, and there is no reliable evidence for fixed timelines.'],
    ['When should I stop homeopathy and see another doctor?', 'If there is no clear improvement by the agreed review date, if new symptoms appear, or if any warning sign develops.'],
    ['How do I measure progress?', 'Keep a 0 to 10 symptom diary and take photos for skin and hair problems.'],
  ]),
  'bhms-full-form-and-course-details': faq([
    ['What is the full form of BHMS?', 'Bachelor of Homoeopathic Medicine and Surgery.'],
    ['How many years is BHMS?', 'About five and a half years, including a one-year internship.'],
    ['Who recognises BHMS colleges?', 'The National Commission for Homoeopathy (NCH).'],
  ]),
  'can-you-study-homeopathy-without-neet': faq([
    ['Is NEET required for BHMS?', 'Yes. BHMS admission in India is through NEET-UG and official counselling.'],
    ['What is the minimum NEET score for BHMS?', 'Cut-offs change every year and differ by category and quota. Check the official counselling notices.'],
    ['Are diploma courses in homeopathy valid for practice?', 'Diploma or certificate courses do not make you a registered homeopathic doctor. Check recognition before paying fees.'],
  ]),
};
