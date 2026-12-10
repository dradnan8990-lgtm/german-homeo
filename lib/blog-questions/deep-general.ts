import type { DeepContent } from './deep-types';

type F = Array<[string, string]>;
const faq = (items: F, sections = ''): DeepContent => ({ sections, faqs: items.map(([question, answer]) => ({ question, answer })) });
const CLINIC = 'Dr Adnan Ahmad sees patients at German Homoeopathic Clinic in Prayagraj (Allahabad). Send a WhatsApp message or ask for a callback to book. Bring your reports and your list of medicines.';

/** FAQs for basics, proof, comparisons, medicines, safety and careers posts. Simple English. */
export const deepGeneral: Record<string, DeepContent> = {
  'what-is-homeopathy': faq([
    ['Who started homeopathy?', 'A German doctor named Samuel Hahnemann started it in the late 1700s. He shared his main ideas in 1796.'],
    ['Is homeopathy legal in India?', 'Yes. It is an approved type of medicine in India. Homeopathy doctors need an approved degree and must be registered.'],
    ['Is homeopathy the same as herbal medicine?', 'No. Herbal medicines have real amounts of plants in them. Most homeopathic medicines are watered down so much that little or nothing of the starting plant is left.'],
    ['Where can I see a homeopathy doctor in Prayagraj?', CLINIC],
  ]),
  'how-does-homeopathy-work': faq([
    ['Is homeopathy just a sugar pill?', 'Big reviews of studies found that homeopathic medicines work about the same as a sugar pill. But a caring talk with the doctor, healing that happens on its own, and healthy habits can still help people feel better.'],
    ['Why does a homeopath ask so many questions?', 'Homeopaths pick a medicine for the whole person. So they ask about your sleep, hunger, mood, and what makes you feel better or worse.'],
    ['Can I use homeopathy with modern medicine?', 'Many people use both. Keep taking the medicines your doctor gave you. Tell every doctor what you take.'],
  ]),
  'homeopathy-principle-like-cures-like': faq([
    ['What does "similia similibus curentur" mean?', 'It is Latin for "let like be cured by like". It is the main rule of homeopathy.'],
    ['Is "like cures like" the same as a vaccine?', 'No. A vaccine has a real amount of a germ part, and the body makes a real, measurable defence. Homeopathic medicines are watered down much more and work on a different idea.'],
    ['What is the "smallest dose" rule?', 'Homeopaths try to use the smallest dose they think will work. That is why the medicines are watered down so much.'],
  ]),
  'how-homeopathy-was-discovered': faq([
    ['When did homeopathy start?', 'Hahnemann did his first big test with a tree bark called cinchona in 1790. He shared his ideas in 1796.'],
    ['When did homeopathy come to India?', 'It came to India in the 1800s. It spread widely, mostly from Bengal.'],
    ['Who looks after homeopathy in India today?', 'The National Commission for Homoeopathy (NCH). It sets the rules for homeopathy colleges and doctors.'],
  ]),
  'how-homeopathic-medicine-is-made': faq([
    ['What is "succussion"?', 'It means shaking the medicine hard at each step of watering it down. Homeopaths believe this is needed for the medicine to work.'],
    ['Is the quality of homeopathic medicine checked in India?', 'Makers need a licence. There is an official book of rules for how medicines must be made. Buy from licensed chemists.'],
    ['Do homeopathic medicines have the starting material in them?', 'Mother tinctures and low strengths do. High strengths, like 30C, almost surely have none of it left.'],
  ]),
  'what-is-homeopathic-medicine-made-of': faq([
    ['Can people with diabetes take homeopathic pills?', 'A few doses a day have very little sugar. Many doses can add up. Ask your doctor about drops in water or fewer sugar balls.'],
    ['Do homeopathic tablets have milk sugar?', 'Many tablets are made with milk sugar (lactose). Tell your doctor if milk upsets your stomach.'],
    ['Are homeopathic medicines vegetarian?', 'Most are. A few come from animals. Ask your doctor or chemist if this matters to you.'],
  ]),
  'what-does-a-homeopathy-doctor-do': faq([
    ['How do I check if a homeopath is registered?', 'Ask for their registration number. Check it with the state homeopathy board or the national list.'],
    ['Can a homeopathy doctor ask for blood tests?', 'Yes. They can ask for tests and read them. They should send you to another doctor when needed.'],
    ['Is a BHMS doctor a real doctor?', 'Yes. A BHMS doctor is a registered homeopathy doctor in India. They should work within homeopathy and send you to other doctors for problems outside it.'],
  ]),
  'what-happens-in-homeopathy-treatment': faq([
    ['How long is the first homeopathy visit?', 'The first visit is usually longer than a normal visit, because the doctor asks many questions. Ask the clinic how long it takes when you book.'],
    ['How often do I need to come back?', 'It depends on your problem. Your doctor should tell you when to come back and what change to look for.'],
    ['What should I bring to the first visit?', 'Your latest reports, old prescriptions, all the medicines you take now, and a short diary of how you feel.'],
    ['How do I book in Prayagraj?', CLINIC],
  ]),
  'why-do-people-choose-homeopathy': faq([
    ['Is homeopathy good for old, long-lasting problems?', 'Some people choose it for long-lasting problems that are not urgent. The proof that it works better than a sugar pill is weak. So get a proper check-up and set a check date.'],
    ['When should homeopathy never be used?', 'In emergencies, for serious infections, for problems that need an operation, for cancer, or any time that waiting for the right treatment could cause harm.'],
    ['Can I use homeopathy and keep my regular medicines?', 'Yes. Never stop the medicines your doctor gave you because you started homeopathy.'],
  ]),
  'homeopathy-meaning': faq([
    ['Homeopathy or homoeopathy: which is right?', 'Both are right. They are two spellings of the same word. "Homoeopathy" is the older spelling used in official Indian names.'],
    ['What is a homeopath called in Hindi?', 'A homeopathy doctor is usually called होम्योपैथिक डॉक्टर.'],
    ['What does "potency" mean in homeopathy?', 'It means how much the medicine has been watered down, like 30C or 200C.'],
  ]),
  'is-homeopathy-effective': faq([
    ['Why do so many people say homeopathy worked for them?', 'Many illnesses get better on their own. Problems also come and go. A sugar pill and a caring doctor can make people feel better too. All of this can feel like the medicine worked.'],
    ['Is there any good proof for homeopathy?', 'Some small studies say it helped. But reviews of the best studies did not find strong proof that it works better than a sugar pill.'],
    ['Should I try homeopathy?', 'If you want to, use it along with a proper check-up. Keep your other medicines and set a check date. Never use it for emergencies or serious illness.'],
  ]),
  'is-homeopathy-scientifically-proven': faq([
    ['Why does watering down matter so much?', 'After about 12C, the medicine is watered down so much that not even one tiny bit of the starting material is likely to be left.'],
    ['What is "water memory"?', 'It is the idea that water "remembers" what was mixed in it. Careful tests by other scientists have not shown this clearly.'],
    ['Does the Indian government pay for homeopathy research?', 'Yes. It pays for research through a council under the Ministry of Ayush.'],
  ]),
  'why-homeopathy-is-called-pseudoscience': faq([
    ['Is homeopathy dangerous?', 'Watered-down medicines are not likely to harm you directly. The main danger is waiting too long for the right treatment for a serious illness.'],
    ['Do doctors in India use homeopathy?', 'Registered homeopathy doctors (BHMS and above) use it. It is separate from modern medicine.'],
    ['Why does your clinic share this?', 'We think patients should get honest facts, so they can make safe choices.'],
  ]),
  'is-homeopathy-banned-in-germany': faq([
    ['Can you buy homeopathic medicines in Germany?', 'Yes. They are still sold in chemist shops in Germany.'],
    ['Why is Germany talking about homeopathy?', 'People are asking if public health insurance should pay for treatments that do not have good proof.'],
    ['Is homeopathy banned in India?', 'No. It is an approved type of medicine in India, with its own rules.'],
  ]),
  'is-homeopathy-banned-in-europe': faq([
    ['Did the UK ban homeopathy?', 'No. In 2017, England\'s public health service stopped paying for homeopathy. But homeopathic products are still legal.'],
    ['Did France ban homeopathy?', 'No. In 2021, France stopped paying back the cost of homeopathic medicines through public health insurance.'],
    ['Why are countries paying less for homeopathy?', 'Because reviews did not find strong proof that it works better than a sugar pill.'],
  ]),
  'is-homeopathy-approved-by-who': faq([
    ['Does the WHO suggest homeopathy?', 'No. The World Health Organization does not suggest homeopathy as a treatment. It has warned against using it for serious illness.'],
    ['What did the WHO say in 2009?', 'WHO experts warned people not to use homeopathy for HIV, TB, malaria, flu or loose motions in babies.'],
    ['What should I do for a child with loose motions?', 'Give ORS and zinc as your doctor says. Get help right away if the child shows signs of losing too much water.'],
  ]),
  'homeopathy-success-stories-reddit': faq([
    ['Can I trust online homeopathy reviews?', 'They share real stories. But they cannot show that the medicine made the person better. Healing on its own and other changes often explain it.'],
    ['Why do people feel better after starting any treatment?', 'People often start treatment when they feel their worst. So they are likely to feel better soon after, with or without the medicine.'],
    ['Does your clinic show patient reviews?', 'No. We do not use reviews or star ratings as proof that treatment works.'],
  ]),
  'homeopathy-vs-electro-homeopathy': faq([
    ['Is electro-homeopathy approved in India?', 'It is not part of the homeopathy covered by the national homeopathy law. Check the latest legal rules before you trust any electro-homeopathy degree.'],
    ['Does electro-homeopathy use electricity?', 'No. Even with this name, it does not use electricity.'],
    ['How do I check a homeopathy doctor\'s degree?', 'Ask for their degree (like BHMS or MD Hom) and registration number. Check it with the state board.'],
  ]),
  'can-homeopathy-doctor-practice-allopathy': faq([
    ['Can a BHMS doctor give injections?', 'Homeopathy doctors should mainly use homeopathy. Some states let them give a few modern medicines after special training. Ask your doctor what rules apply to them.'],
    ['Why does BHMS have "surgery" in its name?', 'Students learn about surgery in class. But homeopathy doctors do not do operations.'],
    ['What if a clinic gives me tablets with no label?', 'Ask exactly what you are being given. You have the right to know the name and what is in every medicine.'],
  ]),
  'homeopathy-vs-allopathy-vs-ayurveda': faq([
    ['Which is better: homeopathy, allopathy or Ayurveda?', 'It depends on the problem. Modern medicine has the most proof. It is needed for emergencies and serious illness. Use any type safely, along with a proper check-up.'],
    ['Can I use all three together?', 'Many people do. Tell every doctor everything you take. Ayurvedic and herbal products can react with modern medicines.'],
    ['Which type is the safest?', 'Every type has some risk. Watered-down homeopathic medicines rarely harm you directly, but waiting too long for the right treatment can. Badly made herbal products can be harmful.'],
  ]),
  'homeopathy-vs-ayurveda-difference': faq([
    ['Is homeopathy part of AYUSH?', 'Yes. AYUSH stands for Ayurveda, Yoga, Unani, Siddha, Sowa-Rigpa and Homoeopathy. All of them come under the Ministry of Ayush.'],
    ['What degree do homeopathy and Ayurveda doctors have?', 'Homeopathy doctors have a BHMS degree. Ayurveda doctors have a BAMS degree.'],
    ['Are homeopathic medicines herbal?', 'Some start from plants. But most are watered down so much that they are not herbal medicines.'],
  ]),
  'can-i-take-homeopathy-with-allopathic-medicine': faq([
    ['Should I stop my BP or sugar medicine when I start homeopathy?', 'No. Stopping these medicines can be dangerous. Keep taking them and talk to the doctor who gave them.'],
    ['How long should I wait between homeopathic and other medicines?', 'Many homeopaths say about 30 minutes. Follow your own doctor\'s advice.'],
    ['Which homeopathic products can react with other medicines?', 'Mother tinctures, low strengths, and liquids made with alcohol. Talk to your doctor about these.'],
    ['Can I see the doctor in Prayagraj while I take other medicines?', CLINIC],
  ]),
  'can-homeopathy-and-ayurvedic-be-taken-together': faq([
    ['Do homeopathic and Ayurvedic medicines react?', 'Watered-down homeopathic medicines are not likely to react. But Ayurvedic medicines have strong parts that can react with modern medicines.'],
    ['How do I know which product is helping?', 'Start one new product at a time, if you can. Keep a diary of how you feel.'],
    ['What side effects should I watch for with Ayurvedic medicines?', 'Stop and see a doctor if your eyes turn yellow, your urine is dark, or you get a rash, strange tiredness or swelling.'],
  ]),
  'homeopathy-during-chemotherapy': faq([
    ['Can homeopathy cure cancer?', 'No. Homeopathy does not treat or cure cancer. Putting off cancer treatment can cost a life.'],
    ['Can homeopathy help with chemo side effects?', 'The proof is small. There are proven treatments for many side effects. Ask your cancer team first.'],
    ['Is fever during chemo serious?', 'Yes. Fever during chemo can be an emergency. Call your hospital right away.'],
  ]),
  'homeopathy-mother-tincture-for-heart': faq([
    ['Can Crataegus take the place of heart medicines?', 'No. Do not stop or replace your heart medicines. Hawthorn tinctures can react with heart and blood pressure medicines.'],
    ['What are the signs of a heart attack?', 'Chest pain or pressure, sweating, short breath, or pain that spreads to the arm, neck or jaw. Call 112 right away.'],
    ['Should I tell my heart doctor about homeopathy?', 'Yes. Show them every bottle you take.'],
  ]),
  'homeopathy-medicine-after-alcohol': faq([
    ['Does alcohol cancel homeopathic medicine?', 'There is no strong proof either way. But alcohol makes many health problems worse. So it is wise to drink less.'],
    ['Which medicines are dangerous with alcohol?', 'Metronidazole, tinidazole, some sleeping pills, painkillers and diabetes medicines, and others. Ask your chemist.'],
    ['Where can I get help to drink less?', 'Talk to your doctor. Your talk stays private. Help is there, and it works.'],
  ]),
  'how-to-take-homeopathic-pills': faq([
    ['Should I touch homeopathic pills with my hands?', 'Homeopaths usually say to tip them into the bottle cap, not into your hand.'],
    ['Can I swallow homeopathic pills with water?', 'Usually, you let them melt under or on your tongue. Follow what your doctor says.'],
    ['What if I take an extra dose by mistake?', 'An extra dose of watered-down sugar balls is not likely to harm you. For tinctures, or if a child swallows a whole bottle, get medical advice.'],
  ]),
  'homeopathy-medicine-before-or-after-food': faq([
    ['How long after eating can I take homeopathic medicine?', 'Many homeopaths say 15 to 30 minutes before or after any food or drink, except water.'],
    ['Can I take homeopathic medicine at night?', 'Yes, if your doctor says so. Take it at the times your doctor told you.'],
    ['Can I drink tea after homeopathic medicine?', 'Many homeopaths ask for a gap of about 30 minutes. Follow your doctor\'s advice.'],
  ]),
  'homeopathy-medicine-in-flight': faq([
    ['Do airport X-ray machines harm homeopathic medicine?', 'There is no good proof that they do.'],
    ['Can I carry mother tinctures on a flight?', 'They count as liquids. Check your airline\'s rules. Carry a prescription if you have a lot.'],
    ['Should I keep my regular medicines in my hand bag?', 'Yes. Never pack your important medicines only in your checked bag.'],
  ]),
  'homeopathy-sugar-globules-explained': faq([
    ['What do numbers like 30 or 40 on sugar balls mean?', 'They show the size of the sugar ball. They do not show how strong the medicine is.'],
    ['Are plain sugar balls medicine?', 'No. They become medicine only when drops of homeopathic liquid are added.'],
    ['How should I keep sugar balls?', 'Closed tight, away from heat, sun, damp and strong smells.'],
  ]),
  'homeopathy-sugar-pills-diabetes': faq([
    ['How much sugar is in homeopathic sugar balls?', 'A few small sugar balls have very little sugar. It is much less than a spoon of sugar.'],
    ['Can homeopathy treat diabetes?', 'No. Keep taking insulin or diabetes tablets. See your diabetes doctor regularly.'],
    ['Is there a sugar-free choice?', 'Ask your doctor about liquid drops mixed in water.'],
  ]),
  'homeopathic-drops-vs-pills': faq([
    ['Are drops stronger than pills?', 'Homeopaths say they work the same at the same strength.'],
    ['Are homeopathic drops safe for children?', 'Drops often have alcohol. So sugar balls are usually better for children.'],
    ['How do I take homeopathic drops?', 'Usually in a little water, using the number of drops your doctor said. Do not touch the dropper with your mouth.'],
  ]),
  'how-to-store-homeopathic-medicine': faq([
    ['Should I keep homeopathic medicine in the fridge?', 'Usually no. A cool, dry cupboard away from the sun is enough, unless the label says something else.'],
    ['Can I put sugar balls in another bottle?', 'It is better not to. You will lose the label and batch details.'],
    ['When should I throw homeopathic medicine away?', 'If the date has passed, or it has changed colour, is sticky or cloudy, smells strange, or the seal is broken.'],
  ]),
  'homeopathy-potency-explained': faq([
    ['Which strength is the strongest?', 'Homeopaths think more watering down works more deeply. Science does not back this. Your doctor should choose the strength.'],
    ['What does 1M mean?', '1M means 1000C.'],
    ['What is LM strength?', 'LM (or Q) is watered down 1 in 50,000 at each step. It is often given as a liquid.'],
  ]),
  'homeopathy-potency-30-vs-200': faq([
    ['Is 200C better than 30C?', 'Not always. Homeopaths choose the strength for each patient. Do not switch on your own.'],
    ['How often should I take 200C?', 'Only as your doctor says. Homeopaths usually give higher strengths less often.'],
    ['What if 30C is not working?', 'Go back to your doctor for a check-up. Do not just buy a higher number.'],
  ]),
  'homeopathy-potency-c-vs-ch': faq([
    ['Is 30C the same as 30CH?', 'Yes. C and CH mean the same thing.'],
    ['Is 6X the same as 3C?', 'They are watered down the same total amount (1 in a million), but made in different steps.'],
    ['What does Q mean on a homeopathy bottle?', 'Q or Ø usually means mother tincture. But some makers use Q for LM strength. Read the full label.'],
  ]),
  'mother-tincture-meaning-and-uses': faq([
    ['Is mother tincture safe?', 'It can be safe if a doctor gives it and you use it the right way. But it has real plant parts and alcohol. So treat it with the same care as a herbal medicine.'],
    ['How is mother tincture different from 30C?', 'Mother tincture is strong. 30C is watered down so much that nothing of the plant is likely to be left.'],
    ['Can children take mother tinctures?', 'Only if a doctor says so, because of the alcohol and the strong plant parts.'],
  ]),
  'homeopathy-mother-tincture-dosage': faq([
    ['How many drops of mother tincture should I take?', 'Only the number your doctor tells you. There is no one safe dose for everyone.'],
    ['Should I take mother tincture in water?', 'Often yes. But follow what your doctor says.'],
    ['What if I take too much mother tincture?', 'Get medical advice, mainly for a child or if you feel unwell.'],
  ]),
  'coffee-and-homeopathic-medicine': faq([
    ['Does coffee cancel homeopathic medicine?', 'There is no strong proof that it does. Follow your own doctor\'s advice.'],
    ['How long should I wait after coffee to take my dose?', 'If your doctor asks you to avoid coffee near doses, wait at least 30 minutes.'],
    ['Can I drink green tea during homeopathy?', 'Usually yes. Keep a gap before and after doses if your doctor asks.'],
  ]),
  'onion-garlic-and-homeopathic-medicine': faq([
    ['Do I have to stop eating onion during homeopathy?', 'Not always. There is no strong proof that onion affects homeopathic medicine. Ask your doctor what they want.'],
    ['Can I eat garlic while taking homeopathy?', 'Usually yes. Keep a clean mouth before and after doses.'],
    ['Why do homeopaths say to avoid strong smells?', 'It is an old belief that strong things may stop the medicine from working.'],
  ]),
  'eggs-and-homeopathic-medicine': faq([
    ['Can I eat non-veg during homeopathy?', 'Yes. You do not need to be vegetarian for homeopathy. Food advice should be based on your health problem.'],
    ['Can I drink milk with homeopathic medicine?', 'Keep a gap before and after doses if your doctor asks. There is no rule against milk.'],
    ['What foods should I avoid?', 'That depends on your problem. For example, spicy food for acidity, or alcohol for liver problems.'],
  ]),
  'homeopathy-diet-chart': faq([
    ['Is there a diet chart for homeopathy?', 'There is no proven homeopathy diet. Eat a healthy, mixed diet and follow any advice for your health problem.'],
    ['Do I need to avoid sour foods?', 'There is no proof-based reason to avoid sour foods.'],
    ['Can I get a diet plan for my problem?', 'Ask your own doctor or a trained diet expert.'],
  ]),
  'precautions-while-taking-homeopathic-medicine': faq([
    ['Can I take homeopathy during periods?', 'Yes. There is no reason to stop during periods, unless your doctor says so.'],
    ['Can I exercise during homeopathy treatment?', 'Yes. Moving every day is good for your health.'],
    ['What are the danger signs during treatment?', 'Chest pain, trouble breathing, fainting, very bad pain, blood in vomit or stool, high fever, a rash with fever, or any problem getting worse fast.'],
  ]),
  'mint-toothpaste-and-homeopathy': faq([
    ['Can I use my normal toothpaste with homeopathy?', 'There is no strong proof that mint toothpaste affects homeopathic medicine. Keep brushing with fluoride toothpaste.'],
    ['How long after brushing should I take my dose?', 'About 30 minutes, if your doctor wants a gap.'],
    ['Is there a homeopathy-safe toothpaste?', 'A mild-tasting fluoride toothpaste is an easy choice if your doctor asks you to avoid strong mint.'],
  ]),
  'does-homeopathy-have-side-effects': faq([
    ['Can homeopathic medicine make me feel worse?', 'Some homeopaths say you may feel worse for a short time. But a doctor should always check any new or worse problem.'],
    ['Is it safe to take homeopathic medicine for a long time?', 'Watered-down medicines are low-risk. But long use should always be checked by a doctor. Tinctures need more care.'],
    ['What is the biggest risk of homeopathy?', 'Waiting too long for the right treatment for a serious illness.'],
  ]),
  'homeopathy-side-effects-on-skin': faq([
    ['Is a rash after homeopathy a good sign?', 'Do not think so. A doctor should check any new rash.'],
    ['When is a rash an emergency?', 'If your face or lips swell, it is hard to breathe, there are blisters or peeling all over, your eyes and mouth are sore, or spots do not fade when pressed.'],
    ['Can homeopathic creams cause allergy?', 'Yes. Plant parts in creams can cause skin allergy. Try a new cream on a small patch first.'],
  ]),
  'is-homeopathy-safe': faq([
    ['Is homeopathy safe for older people?', 'Watered-down medicines are low-risk. But older people often take many medicines. So tinctures and reactions need care.'],
    ['Can homeopathy be harmful?', 'Mostly by making people wait too long for the right treatment, by making them stop their other medicines, or through badly made products.'],
    ['How do I choose a safe homeopathy doctor in Prayagraj?', `Check their degree and registration. Choose a doctor who tells you honestly what homeopathy can and cannot do. ${CLINIC}`],
  ]),
  'does-homeopathic-medicine-expire': faq([
    ['How long does homeopathic medicine last after opening?', 'It depends on the product and how you keep it. Check the label. Throw away anything that looks or smells strange.'],
    ['Can old homeopathic medicine harm me?', 'It may be dirty or may not work. It is safer to buy a new one.'],
    ['Where is the expiry date on homeopathic bottles?', 'On the label, with the batch number and the date it was made.'],
  ]),
  'homeopathy-expiry-date-na-meaning': faq([
    ['What does "Exp NA" mean on homeopathic medicine?', '"NA" means "not applicable". The maker did not give an expiry date. It does not mean the medicine lasts forever.'],
    ['How do I check if an "NA" medicine is still good?', 'Check the date it was made, the seal and how it looks. Ask your chemist.'],
    ['Should I replace old homeopathic medicine?', 'If you are not sure, yes. It usually does not cost much.'],
  ]),
  'does-homeopathy-contain-alcohol': faq([
    ['Do homeopathic sugar balls have alcohol?', 'Very little. The alcohol dries off after the drops are added to the sugar balls.'],
    ['Can Muslims take homeopathic medicine?', 'People who avoid alcohol can ask for sugar balls or tablets instead of liquids.'],
    ['Can I give homeopathic liquid to children?', 'Sugar balls are usually better for children, because liquids can have a lot of alcohol.'],
  ]),
  'homemade-homeopathic-remedies': faq([
    ['Can I make homeopathic medicine at home?', 'It is not a good idea. Nobody checks the quality, and some starting plants are poisonous.'],
    ['What home remedies help a cold?', 'Rest, warm drinks, honey for cough (not for babies under 1 year), steam and salt-water gargles.'],
    ['Where should I buy homeopathic medicine?', 'From a licensed chemist, in sealed bottles with labels.'],
  ]),
  'buying-homeopathic-medicine-online': faq([
    ['How do I know if homeopathic medicine is fake?', 'Check the seal, label, batch number, maker and dates. Buy from licensed sellers.'],
    ['Is it legal to advertise a cure for diabetes in India?', 'No. Indian law does not allow adverts that promise to cure diabetes and many other serious illnesses.'],
    ['Can I get a prescription online?', 'Only after a proper video or phone visit with a registered doctor, following the government rules for online visits.'],
  ]),
  'homeopathic-pills-for-sleep': faq([
    ['Do homeopathic sleeping pills work?', 'The proof is weak. Treating the cause and good sleep habits work better.'],
    ['What is CBT for sleep?', 'A talking therapy that changes your sleep habits and how you think about sleep. It is a well-tested treatment.'],
    ['When is poor sleep a sign of something serious?', 'Loud snoring with breathing pauses, low mood, or feeling so sleepy in the day that it affects work or driving.'],
  ]),
  'how-long-does-homeopathy-take-to-work': faq([
    ['Why can\'t a homeopath tell me exactly how long it will take?', 'Every person is different. Many problems change on their own. And there is no proof for fixed time frames.'],
    ['When should I stop homeopathy and see another doctor?', 'If there is no clear change by the check date, if new problems start, or if you see any danger sign.'],
    ['How do I track my progress?', 'Give your problem a score from 0 to 10 in a diary each day. Take photos for skin and hair problems.'],
  ]),
  'bhms-full-form-and-course-details': faq([
    ['What is the full form of BHMS?', 'Bachelor of Homoeopathic Medicine and Surgery.'],
    ['How many years is BHMS?', 'About five and a half years. This includes one year of hospital training.'],
    ['Who approves BHMS colleges?', 'The National Commission for Homoeopathy (NCH).'],
  ]),
  'can-you-study-homeopathy-without-neet': faq([
    ['Do I need NEET for BHMS?', 'Yes. In India, you get a BHMS seat through NEET-UG and official counselling.'],
    ['What is the lowest NEET score for BHMS?', 'The cut-off changes every year. It is different for each category and quota. Check the official counselling notices.'],
    ['Can I work as a doctor with a homeopathy diploma?', 'No. Diploma or certificate courses do not make you a registered homeopathy doctor. Check that a course is approved before you pay.'],
  ]),
};
