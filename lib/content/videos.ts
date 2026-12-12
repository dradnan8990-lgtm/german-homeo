/**
 * Clinic video library: Dr Adnan Ahmad's own videos on YouTube ("The Homeopath 07",
 * @Thehomeopath07) and Instagram (@german_homeopath_clinic).
 *
 * Facts recorded here come from the platforms (title, date, length) and, for
 * YouTube, from YouTube's auto-generated Hindi captions of the actual audio
 * (stored verbatim in content/video-transcripts/<id>.txt, collected 2026-12-10).
 * Auto captions contain recognition errors and must be corrected by the doctor
 * before a page is published. Page titles are rewritten to remove cure/speed claims
 * that appear in some original titles. Summaries describe only what the video says.
 *
 * suitability:
 *  - 'educational'   explains a condition; publishable after doctor review
 *  - 'needs-edit'    useful topic, but the video recommends specific remedies/doses
 *                    for self-treatment or has claim-style wording; needs a decision
 *                    (re-record, trim, or publish with the safety framing) by the doctor
 *  - 'not-for-website' patient testimonial / emergency-condition claim / home
 *                    self-medication for infants: never embedded on this site
 */
import type { ContentStatus, Source } from '@/lib/content/types';
import { nhsPage, SRC } from '@/lib/content/sources';

export type VideoSuitability = 'educational' | 'needs-edit' | 'not-for-website';

export interface VideoEntry {
  slug: string;
  platform: 'youtube' | 'instagram';
  /** YouTube video id or Instagram shortcode */
  platformId: string;
  url: string;
  account: string;
  publishedOn: string;
  durationSec?: number;
  originalTitle: string;
  /** Honest page title (English) */
  title: string;
  titleHi: string;
  language: 'hi';
  topic: string;
  /** Related legacy condition page slug or guide path */
  related: string[];
  summary: string;
  /** What the video explains, in order, with approximate timestamps where known */
  keyPoints: string[];
  /** Shown on every video page */
  safetyNote: string;
  transcript: 'youtube-auto-hi' | 'none';
  suitability: VideoSuitability;
  reviewNote: string;
  /** Legal flag (seo/COMPLIANCE_REVIEW.md), e.g. a DMR Act Schedule disease with remedy recommendations */
  legalFlag?: string;
  /** References for the safety note and summary context */
  sources?: Source[];
  status: ContentStatus;
}

const YT = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const IG = (code: string) => `https://www.instagram.com/reel/${code}/`;
const YT_ACCOUNT = 'YouTube: The Homeopath 07 (@Thehomeopath07)';
const IG_ACCOUNT = 'Instagram: @german_homeopath_clinic';

const REMEDY_NOTE =
  'The video names specific homeopathic remedies and doses. We do not recommend choosing or giving remedies yourself from a video: speak to a qualified doctor, keep taking prescribed medicine, and get urgent care for warning signs.';

export const videos: VideoEntry[] = [
  {
    slug: 'arthritis-types-and-symptoms-hindi',
    platform: 'youtube', platformId: 'L3zBgrs0mKQ', url: YT('L3zBgrs0mKQ'), account: YT_ACCOUNT,
    publishedOn: '2023-09-11', durationSec: 491,
    originalTitle: 'गठिया को पहचानें ॥ ARTHRITIS ॥ जोड़ों में दर्द क्यों होता है ? ॥',
    title: 'Arthritis: Types, Symptoms and Why Joints Hurt (Hindi Video)',
    titleHi: 'गठिया को पहचानें: जोड़ों में दर्द क्यों होता है?',
    language: 'hi', topic: 'Joint pain and arthritis',
    related: ['joint-pain-arthritis-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad explains what arthritis is, that it can affect people of any age including children, the common signs (joint swelling, stiffness, pain and reduced movement), and the three main types: osteoarthritis, rheumatoid arthritis and gout. He describes how cartilage wears down in osteoarthritis.',
    keyPoints: [
      '00:00 Introduction: arthritis is common in many households.',
      '00:25 Arthritis is not only an old-age problem; children and middle-aged adults can have it.',
      '01:00 Signs: swelling, stiffness, pain and reduced range of motion in a joint.',
      '01:40 Three main types: osteoarthritis, rheumatoid arthritis and gout.',
      '02:10 Osteoarthritis: the protective cartilage in the joint wears down.',
      'End: remedies are not discussed in this video.',
    ],
    safetyNote:
      'A hot, red, swollen joint with fever needs same-day medical care. Rheumatoid arthritis needs early specialist (rheumatologist) treatment to prevent joint damage.',
    transcript: 'youtube-auto-hi', suitability: 'educational',
    reviewNote: 'Best candidate to publish first: education only, no remedy advice. Correct the auto captions.',
    sources: [nhsPage('conditions/arthritis', 'Arthritis'), nhsPage('conditions/osteoarthritis', 'Osteoarthritis'), nhsPage('conditions/rheumatoid-arthritis', 'Rheumatoid arthritis')],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'kidney-stone-can-it-pass-in-one-day-hindi',
    platform: 'youtube', platformId: '8tCKOzF2PGU', url: YT('8tCKOzF2PGU'), account: YT_ACCOUNT,
    publishedOn: '2023-07-12', durationSec: 367,
    originalTitle: '1 दिन में पथरी निकल सकती है ? || पथरी के लक्षण || Top 3 Homeopathic Medicine ||',
    title: 'Can a Kidney Stone Pass in One Day? How Stones Form and Their Symptoms (Hindi Video)',
    titleHi: 'क्या 1 दिन में पथरी निकल सकती है? पथरी कैसे बनती है और लक्षण',
    language: 'hi', topic: 'Kidney stones',
    related: ['kidney-stone-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad says claims that a kidney stone can be fully removed in one day are not correct. He explains that stones form when minerals and salts such as calcium oxalate and uric acid build up and crystallise, and describes common symptoms. The second part of the video names homeopathic remedies.',
    keyPoints: [
      '00:00 Myth check: a stone passing completely in one day is very unlikely; be wary of such claims.',
      '00:45 How stones form: excess minerals and salts crystallise and stick together (e.g. calcium oxalate, uric acid).',
      'Middle: symptoms of kidney stones.',
      'End: names homeopathic remedies (see safety note).',
    ],
    safetyNote: `Severe pain with fever, shivering or vomiting, or not being able to pass urine, needs hospital care the same day. Stone size and position should be checked with a scan. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Good myth-busting opening. Remedy and dose section conflicts with the site rules on self-treatment; doctor to decide.',
    legalFlag: 'Compliance item L2: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    sources: [nhsPage('conditions/kidney-stones', 'Kidney stones'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'types-of-cough-sounds-hindi',
    platform: 'youtube', platformId: 'ML6tZcbaf80', url: YT('ML6tZcbaf80'), account: YT_ACCOUNT,
    publishedOn: '2023-08-10', durationSec: 403,
    originalTitle: 'खाँसी से आराम बहुत जल्द | Cough Sound | Top Homeopathic Medicine |',
    title: 'Know Your Cough: Different Cough Sounds Explained (Hindi Video)',
    titleHi: 'अपनी खांसी पहचानिए: अलग-अलग तरह की खांसी',
    language: 'hi', topic: 'Cough',
    related: ['guides/when-to-seek-urgent-medical-care'],
    summary:
      'Dr Adnan Ahmad demonstrates different cough sounds, including a wheezing (rattling) cough and a continuous "machine-gun" cough with no pause for breath, and links each to homeopathic remedies. He ends by advising viewers to consult a doctor before taking any medicine.',
    keyPoints: [
      '00:00 Why cough sounds differ.',
      '00:40 Wheezing / rattling cough, with phlegm that brings relief when coughed up.',
      '01:40 Continuous "machine-gun" cough with no pause for breath.',
      'Later: other cough types.',
      'End: "consult a doctor before taking my medicine".',
    ],
    safetyNote: `Get urgent help for breathlessness, blue lips, coughing blood, chest pain, or a cough with high fever in a baby. A cough lasting more than 3 weeks needs a doctor (and in India, a TB test may be needed). ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Names remedies with doses. Keep the doctor-consult message; consider trimming dosing.',
    sources: [SRC.nhsAE, SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'allergic-rhinitis-symptoms-hindi',
    platform: 'youtube', platformId: '6clRfU8dFgc', url: YT('6clRfU8dFgc'), account: YT_ACCOUNT,
    publishedOn: '2023-10-17', durationSec: 185,
    originalTitle: 'RHINITIS || एलर्जी || Top Homeopathic Medicine',
    title: 'Allergic Rhinitis (Nasal Allergy): Symptoms and Why It Matters (Hindi Video)',
    titleHi: 'राइनाइटिस (नाक की एलर्जी): लक्षण और कारण',
    language: 'hi', topic: 'Allergic rhinitis',
    related: ['sinus-homeopathy-treatment', 'asthma-allergy-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad describes rhinitis symptoms (sneezing, itchy nose, watery eyes, runny nose, headache and throat irritation), explains that allergens trigger histamine release and inflammation, and says untreated rhinitis can be linked with nasal polyps, sinusitis and asthma. He then names homeopathic remedies.',
    keyPoints: [
      '00:00 Symptoms: itching, sneezing, watery eyes, nasal discharge, headache, throat irritation.',
      '00:35 Cause: allergens → histamine → inflammation of the nose lining.',
      '01:00 Possible links: nasal polyps, sinusitis, asthma.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Antihistamines and steroid nasal sprays have good evidence for allergic rhinitis. Wheezing or breathlessness needs a doctor. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Educational first half; remedy section needs a decision.',
    sources: [nhsPage('conditions/allergic-rhinitis', 'Allergic rhinitis'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'fatty-liver-grades-hindi',
    platform: 'youtube', platformId: '9tO9QrQ5NGo', url: YT('9tO9QrQ5NGo'), account: YT_ACCOUNT,
    publishedOn: '2023-06-28', durationSec: 459,
    originalTitle: 'FATTY LIVER # Top Homeopathic Medicine # Cure',
    title: 'Fatty Liver: Grades 1, 2 and 3 and Lifestyle Changes (Hindi Video)',
    titleHi: 'फैटी लिवर: ग्रेड 1, 2, 3 और जीवनशैली में बदलाव',
    language: 'hi', topic: 'Fatty liver',
    related: ['liver-issues-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad explains the three grades of fatty liver. He says grade 1 is common and can improve with exercise, walking, gym, yoga, meditation and diet changes, and that grade 3 needs a doctor\'s consultation. The video then names homeopathic remedies.',
    keyPoints: [
      '00:00 Introduction: how to recognise fatty liver.',
      '01:00 Three grades: 1, 2 and 3.',
      '01:20 Grade 1: improve with exercise, walking, yoga, meditation and diet.',
      '01:15 Grade 3: consult a doctor.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Fatty liver is checked with blood tests and an ultrasound. Weight loss and avoiding alcohol have the best evidence. Yellow eyes, vomiting blood or a swollen tummy need urgent care. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Original title says "Cure" — page title rewritten. Remedy section needs a decision.',
    sources: [nhsPage('conditions/non-alcoholic-fatty-liver-disease', 'Non-alcoholic fatty liver disease (NAFLD)'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'piles-external-and-internal-symptoms-hindi',
    platform: 'youtube', platformId: 'nZOir_Hyq1U', url: YT('nZOir_Hyq1U'), account: YT_ACCOUNT,
    publishedOn: '2023-07-03', durationSec: 365,
    originalTitle: 'PILES || बवासीर || 3 दिनों में राहत मिलेगी || Piles Symptom | Homeopathic medicine | Live Demo ||',
    title: 'Piles (Bawasir): External vs Internal Piles and Common Symptoms (Hindi Video)',
    titleHi: 'बवासीर: बाहरी और अंदरूनी पाइल्स और लक्षण',
    language: 'hi', topic: 'Piles',
    related: ['piles-treatment-homeopathy-allahabad', 'fissure-fistula-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad explains that piles are swollen veins that form lumps, the difference between external piles (lump, itching, pain) and internal piles (may come out during stool and go back), and common signs such as long-term constipation, straining, itching and pain when sitting. He then names homeopathic remedies.',
    keyPoints: [
      '00:00 What piles are: swollen veins forming lumps.',
      '00:30 External vs internal piles.',
      '01:20 Signs: chronic constipation, hard stool and straining, itching, pain when sitting.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Any bleeding from the bottom should be checked by a doctor. Heavy bleeding, black stools or bleeding with weight loss need urgent care. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Original title promises "relief in 3 days" — removed. Remedy section needs a decision.',
    sources: [nhsPage('conditions/piles-haemorrhoids', 'Piles (haemorrhoids)'), nhsPage('conditions/bleeding-from-the-bottom-rectal-bleeding', 'Bleeding from the bottom'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'hair-fall-in-men-causes-hindi',
    platform: 'youtube', platformId: '2dUJ-88QUHU', url: YT('2dUJ-88QUHU'), account: YT_ACCOUNT,
    publishedOn: '2023-07-21', durationSec: 403,
    originalTitle: 'पुरुषों में बालों का झड़ना रोकें बहुत जल्दी || Hair Falling in Men\'s || Top Homeopathic Medicine ||',
    title: 'Hair Fall in Men: Common Causes and the Hair Growth Cycle (Hindi Video)',
    titleHi: 'पुरुषों में बालों का झड़ना: कारण और बालों का ग्रोथ साइकिल',
    language: 'hi', topic: 'Hair fall',
    related: ['hair-fall-homeopathy-treatment-allahabad'],
    summary:
      'Dr Adnan Ahmad lists three common reasons he sees for hair fall (stress, pollution and unhealthy or junk food) and explains the three phases of the hair growth cycle (growth, transition and resting). He then names homeopathic remedies.',
    keyPoints: [
      '00:20 Common reasons: stress, pollution, junk food.',
      '01:30 Hair growth phases: anagen (growth), catagen, telogen.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Sudden or patchy hair loss, or hair loss with tiredness or weight change, should be checked (iron, thyroid). Pattern hair loss in men is largely genetic. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Original title promises fast results — removed. Add genetics as the main cause of male pattern loss.',
    sources: [nhsPage('conditions/hair-loss', 'Hair loss'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'female-hair-loss-causes-hindi',
    platform: 'youtube', platformId: 'ZEXEHNid-aA', url: YT('ZEXEHNid-aA'), account: YT_ACCOUNT,
    publishedOn: '2023-07-28', durationSec: 262,
    originalTitle: 'Female Hair Loss | महिलाओं में Hair Fall कैसे रोकें तुरंत | Top 3 Homeopathic Medicine',
    title: 'Hair Loss in Women: Thyroid, Iron, Hormones and Diet (Hindi Video)',
    titleHi: 'महिलाओं में बाल झड़ना: थायराइड, आयरन, हार्मोन और खान-पान',
    language: 'hi', topic: 'Hair fall',
    related: ['hair-fall-homeopathy-treatment-allahabad'],
    summary:
      'Dr Adnan Ahmad discusses female pattern hair loss and links it with stress, diet and genetics, and with conditions such as thyroid disease, iron deficiency (anaemia) and hormone changes. He mentions foods with biotin, such as eggs, nuts and seeds. He then names homeopathic remedies.',
    keyPoints: [
      '00:30 Causes: stress, diet, genetics.',
      '01:10 Linked conditions: thyroid disease, iron deficiency, hormone changes.',
      '01:50 Diet: biotin sources such as eggs, nuts and seeds.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Ask your doctor about blood tests for iron, thyroid and hormones. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Good mention of thyroid/iron testing. Title "stop instantly" removed.',
    sources: [nhsPage('conditions/hair-loss', 'Hair loss'), nhsPage('conditions/underactive-thyroid-hypothyroidism', 'Underactive thyroid'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'why-babies-cry-at-night-hindi',
    platform: 'youtube', platformId: 'LEim68UfqMM', url: YT('LEim68UfqMM'), account: YT_ACCOUNT,
    publishedOn: '2023-08-22', durationSec: 281,
    originalTitle: 'क्या आपका बच्चा रात भर रोता रहता है ? । baby not sleeping crying whole night ।',
    title: 'Why Babies and Toddlers Cry at Night: Common Reasons (Hindi Video)',
    titleHi: 'बच्चा रात भर क्यों रोता है? आम कारण',
    language: 'hi', topic: 'Child health',
    related: ['guides/when-to-seek-urgent-medical-care'],
    summary:
      'Dr Adnan Ahmad explains common reasons infants (up to about 2 years) and toddlers (2 to 3 years) cry at night: colic, constipation with painful small tears around the anus, reflux and spitting up, and hunger or late feeding. Remedies are not discussed in this video.',
    keyPoints: [
      '00:20 Age groups: infants and toddlers.',
      '00:45 Colic (tummy pain), common in about 1 in 5 babies.',
      '01:10 Constipation: hard stool can cause small tears and burning.',
      '01:40 Reflux and spitting up milk.',
      'Later: hunger and feeding times.',
    ],
    safetyNote:
      'Get urgent medical help if a baby has a fever (especially under 3 months), breathing difficulty, is floppy or hard to wake, has a rash that does not fade, is not feeding, or has fewer wet nappies.',
    transcript: 'youtube-auto-hi', suitability: 'educational',
    reviewNote: 'Education only. Add the urgent-care signs on screen or in the page (done on the page).',
    sources: [nhsPage('conditions/fever-in-children', 'Fever in children'), SRC.nhsAE],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'bone-break-fever-viral-dengue-chikungunya-hindi',
    platform: 'youtube', platformId: '3Kc3H-feZVY', url: YT('3Kc3H-feZVY'), account: YT_ACCOUNT,
    publishedOn: '2023-09-25', durationSec: 128,
    originalTitle: 'हड्डी तोड़ बुख़ार ॥ VIRAL FEVER | Chikungunya | Homeopathic Medicine',
    title: '"Haddi Tod Bukhar" (Bone-Break Fever): Viral Fever, Dengue and Chikungunya (Hindi Video)',
    titleHi: 'हड्डी तोड़ बुखार: वायरल फीवर, डेंगू और चिकनगुनिया',
    language: 'hi', topic: 'Fever',
    related: ['recurring-fever-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad explains that "bone-break fever" can be plain viral fever, dengue or chikungunya, with severe joint and muscle pain, nausea or vomiting, and rash. He says that when dengue and chikungunya tests are negative it is likely a plain viral fever. He then names homeopathic remedies.',
    keyPoints: [
      '00:05 Three fevers with this pattern: viral fever, dengue, chikungunya.',
      '00:30 Symptoms: severe joint and muscle pain, nausea, vomiting, rash, tiredness.',
      '01:00 Tests: negative dengue and chikungunya → likely plain viral fever.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Fever with bleeding gums, black stools, severe tummy pain, repeated vomiting or drowsiness can mean severe dengue: go to hospital. Use paracetamol, not ibuprofen or aspirin, unless a doctor says otherwise. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Correctly recommends testing. Remedy section for possible dengue is high risk; doctor to decide.',
    legalFlag: 'Compliance item L4: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    sources: [nhsPage('conditions/dengue', 'Dengue'), nhsPage('conditions/fever-in-adults', 'Fever in adults'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'chikungunya-symptoms-hindi',
    platform: 'youtube', platformId: 'ijWXAtEUsu8', url: YT('ijWXAtEUsu8'), account: YT_ACCOUNT,
    publishedOn: '2023-09-30', durationSec: 123,
    originalTitle: 'चिकंगुनिया ॥ CHIKUNGUNIYA ॥ Homeopathy',
    title: 'Chikungunya: How It Spreads and Its Symptoms (Hindi Video)',
    titleHi: 'चिकनगुनिया: कैसे फैलता है और लक्षण',
    language: 'hi', topic: 'Fever',
    related: ['recurring-fever-homeopathy-treatment'],
    summary:
      'Dr Adnan Ahmad explains that chikungunya spreads through the Aedes mosquito, which bites in the daytime, and lists symptoms: joint pain, muscle pain, vomiting and tiredness. He warns against taking anti-inflammatory painkillers (NSAIDs) on your own. He then names homeopathic remedies.',
    keyPoints: [
      '00:05 Aedes mosquito, bites in the daytime.',
      '00:20 Symptoms: joint pain, muscle pain, vomiting, tiredness.',
      '00:45 Do not take NSAID painkillers on your own.',
      'End: names homeopathic remedies.',
    ],
    safetyNote: `Get tested: dengue and chikungunya can look alike, and NSAIDs are unsafe until dengue is ruled out. Prevent mosquito bites with nets and repellents. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'NSAID caution is consistent with standard advice until dengue is excluded. Remedy section needs a decision.',
    legalFlag: 'Compliance item L4: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    sources: [nhsPage('conditions/dengue', 'Dengue'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'rheumatoid-arthritis-hindi',
    platform: 'youtube', platformId: 'a7cl6tRi-Y4', url: YT('a7cl6tRi-Y4'), account: YT_ACCOUNT,
    publishedOn: '2023-09-21', durationSec: 327,
    originalTitle: 'RA / Rheumatoid Arthritis / गठिया की 5 होमियोपैथिक मेडिसिन',
    title: 'Rheumatoid Arthritis: Symptoms Discussed by Dr Adnan Ahmad (Hindi Video)',
    titleHi: 'रूमेटाइड आर्थराइटिस (RA): लक्षण',
    language: 'hi', topic: 'Joint pain and arthritis',
    related: ['joint-pain-arthritis-homeopathy-treatment'],
    summary:
      'A follow-up to the arthritis video. Dr Adnan Ahmad describes symptom patterns in rheumatoid arthritis, such as weak grip, weakness, restlessness in the legs and pain in many joints, and links them to five homeopathic remedies.',
    keyPoints: ['Follow-up to the arthritis types video.', 'Symptom patterns: weak grip, weakness, restless legs, pain in many joints.', 'Names five homeopathic remedies.'],
    safetyNote: `Rheumatoid arthritis needs early treatment from a rheumatologist with disease-modifying medicines to prevent permanent joint damage. Do not stop prescribed RA medicines. ${REMEDY_NOTE}`,
    transcript: 'youtube-auto-hi', suitability: 'needs-edit',
    reviewNote: 'Mostly remedy selection. Lower priority.',
    legalFlag: 'Compliance item L5: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    sources: [nhsPage('conditions/rheumatoid-arthritis', 'Rheumatoid arthritis'), SRC.nhs],
    status: 'awaiting-medical-review',
  },
  {
    slug: 'appendicitis-patient-video',
    platform: 'youtube', platformId: 'g88SOv1VBiU', url: YT('g88SOv1VBiU'), account: YT_ACCOUNT,
    publishedOn: '2023-09-16', durationSec: 176,
    originalTitle: 'आपरेशन से बचिए ॥अपेंडिक्स / APPENDICITIS का दर्द केवल 15 मिनट में आराम ॥',
    title: 'Appendicitis patient video (not published)',
    titleHi: 'अपेंडिक्स मरीज़ वीडियो (प्रकाशित नहीं)',
    language: 'hi', topic: 'Appendicitis',
    related: [],
    summary: 'A patient interview claiming relief from appendicitis pain within 15 minutes and avoiding an operation.',
    keyPoints: [],
    safetyNote: 'Appendicitis is a surgical emergency. Severe pain in the lower right tummy, especially with fever or vomiting, needs hospital care immediately.',
    transcript: 'youtube-auto-hi', suitability: 'not-for-website',
    reviewNote: 'Not for the website: patient testimonial (consent not on file) and an "avoid operation" claim for an emergency condition. Recommend removing or re-titling on YouTube too.',
    legalFlag: 'Compliance item L3: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    status: 'archived',
  },
  {
    slug: 'home-remedy-kit-for-children',
    platform: 'youtube', platformId: 'jm0Qf1s768Y', url: YT('jm0Qf1s768Y'), account: YT_ACCOUNT,
    publishedOn: '2023-08-28', durationSec: 296,
    originalTitle: '5 होमियोपैथिक मेडिसिन ज़रूर रखें घर में छोटे बच्चों के लिए ।। 5 Homepathic medicine',
    title: 'Home remedies for young children video (not published)',
    titleHi: 'बच्चों के लिए घरेलू दवाएं वीडियो (प्रकाशित नहीं)',
    language: 'hi', topic: 'Child health',
    related: [],
    summary: 'Recommends five remedies for parents to keep at home and give to babies and toddlers.',
    keyPoints: [],
    safetyNote: 'Babies can become seriously ill quickly; parents should see a doctor rather than self-treat.',
    transcript: 'youtube-auto-hi', suitability: 'not-for-website',
    reviewNote: 'Not for the website: home self-medication advice for infants.',
    status: 'archived',
  },

  // Instagram reels (@german_homeopath_clinic). No transcript available: need the
  // video file or the doctor's notes before these pages can be written properly.
  {
    slug: 'stomach-upset-after-parties-hindi',
    platform: 'instagram', platformId: 'DMCvYF1hh_O', url: IG('DMCvYF1hh_O'), account: IG_ACCOUNT,
    publishedOn: '2025-07-13',
    originalTitle: 'पार्टी से आने के बाद पेट ख़राब # तेल मसाला खाने के बाद पेट ख़राब',
    title: 'Upset Stomach After Parties and Oily Food (Hindi Reel)',
    titleHi: 'पार्टी या तेल-मसाला खाने के बाद पेट ख़राब',
    language: 'hi', topic: 'Digestive health',
    related: ['digestive-issues-homeopathy-treatment'],
    summary: 'A short reel about stomach upset after parties or oily, spicy food. Transcript pending.',
    keyPoints: [],
    safetyNote: 'Vomiting blood, black stools, severe tummy pain or signs of dehydration need urgent care.',
    transcript: 'none', suitability: 'needs-edit',
    reviewNote: 'Need the audio or the doctor\'s notes to write the summary and transcript.',
    sources: [nhsPage('conditions/indigestion', 'Indigestion')],
    status: 'awaiting-sources',
  },
  {
    slug: 'fatty-liver-symptoms-reel-hindi',
    platform: 'instagram', platformId: 'DL1hR_FBU80', url: IG('DL1hR_FBU80'), account: IG_ACCOUNT,
    publishedOn: '2025-07-07',
    originalTitle: 'Fatty Liver # Symptom of Fatty Liver # Fatty Liver kaese hota h # fatty liver ko kaese pahchanen',
    title: 'Fatty Liver: How It Happens and How to Recognise It (Hindi Reel)',
    titleHi: 'फैटी लिवर कैसे होता है और कैसे पहचानें',
    language: 'hi', topic: 'Fatty liver',
    related: ['liver-issues-homeopathy-treatment'],
    summary: 'A reel on how fatty liver develops and its symptoms. Transcript pending.',
    keyPoints: [],
    safetyNote: 'Fatty liver is diagnosed with blood tests and ultrasound. Yellow eyes or a swollen tummy need urgent care.',
    transcript: 'none', suitability: 'needs-edit',
    reviewNote: 'Need audio/notes. Consider merging with the fatty liver grades video page.',
    sources: [nhsPage('conditions/non-alcoholic-fatty-liver-disease', 'Non-alcoholic fatty liver disease (NAFLD)')],
    status: 'awaiting-sources',
  },
  {
    slug: 'diabetes-control-reel-hindi',
    platform: 'instagram', platformId: 'DLxR8_QBgzD', url: IG('DLxR8_QBgzD'), account: IG_ACCOUNT,
    publishedOn: '2025-07-06',
    originalTitle: 'Diabetes # Diabetes control kaese karen # Diabetes best management # sugar controll # sugar reverse',
    title: 'Diabetes Control: Diet and Lifestyle (Hindi Reel)',
    titleHi: 'डायबिटीज़ कंट्रोल: खान-पान और जीवनशैली',
    language: 'hi', topic: 'Diabetes',
    related: ['diabetes-support-homeopathy-treatment'],
    summary: 'A reel on diabetes control. Transcript pending.',
    keyPoints: [],
    safetyNote: 'Never stop or reduce diabetes medicines or insulin without your doctor. "Reversal" claims need careful evidence; remission is possible for some people with major weight loss under medical supervision.',
    transcript: 'none', suitability: 'needs-edit',
    reviewNote: 'Caption and thumbnail use "reverse diabetes naturally". Needs careful review before any use.',
    legalFlag: 'Compliance item L6: Schedule disease under the Drugs and Magic Remedies Act 1954. Legal review needed before any use.',
    sources: [nhsPage('conditions/type-2-diabetes', 'Type 2 diabetes')],
    status: 'awaiting-sources',
  },
];

export const PUBLISHABLE_SUITABILITY: VideoSuitability[] = ['educational', 'needs-edit'];

export function getVideo(slug: string): VideoEntry | undefined {
  return videos.find((v) => v.slug === slug);
}

export function formatDuration(sec?: number): string {
  if (!sec) return '';
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

/** ISO 8601 duration for VideoObject */
export function isoDuration(sec?: number): string | undefined {
  if (!sec) return undefined;
  return `PT${Math.floor(sec / 60)}M${sec % 60}S`;
}

import { PREVIEW } from '@/lib/content';
import { LIVE_STATUSES } from '@/lib/content/types';

/** Owner decision 2026-12-12: publish every video that is not archived or excluded, before medical review. */
export function isVideoLive(v: VideoEntry): boolean {
  if (v.suitability === 'not-for-website' || v.status === 'archived') return false;
  return true;
}

/** Published, but no doctor review recorded yet. */
export function isVideoUnreviewed(v: VideoEntry): boolean {
  return !LIVE_STATUSES.includes(v.status);
}

/** Video pages render in production only when published; in dev/preview all non-excluded drafts render. */
export function isVideoVisible(v: VideoEntry): boolean {
  if (v.suitability === 'not-for-website') return false;
  return isVideoLive(v) || PREVIEW;
}

export function visibleVideos(): VideoEntry[] {
  return videos.filter(isVideoVisible);
}
