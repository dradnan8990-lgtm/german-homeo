import type { ContentPage } from '@/lib/content/types';
import { SRC } from '@/lib/content/sources';

/**
 * Hindi (Devanagari) and Hinglish (Roman Hindi) pages.
 * AI-drafted translations: require native-speaker language review AND medical review
 * (safety advice must keep the same meaning as the English source page).
 */

const COMMON = {
  author: 'German Homoeopathic Clinic editorial team',
  medicalReviewer: '',
  reviewedOn: '',
  publishedOn: '',
  updatedOn: '2026-12-10',
  nextReviewDue: '',
};

export const hindiPages: ContentPage[] = [
  {
    ...COMMON,
    id: 'HIN-001',
    slug: 'homeopathy-kya-hai',
    route: 'hi',
    language: 'hi',
    type: 'hindi-article',
    pillar: 'hindi-hinglish',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'होम्योपैथी क्या है? आसान और सच्ची जानकारी',
    h1: 'होम्योपैथी क्या है?',
    metaDescription: 'होम्योपैथी क्या है, भारत में इसका नियमन कैसे होता है, वैज्ञानिक प्रमाण क्या कहते हैं और कब दूसरे डॉक्टर या अस्पताल जाना ज़रूरी है — आसान हिंदी में।',
    primaryKeyword: 'होम्योपैथी क्या है',
    secondaryKeywords: ['homeopathy kya hai', 'homeopathy kya hai in hindi', 'होम्योपैथी दवा'],
    clusterId: 'CL-EDU-01',
    intent: 'Hindi educational',
    funnelStage: 'Awareness',
    summary:
      'होम्योपैथी 18वीं सदी के अंत में जर्मनी में शुरू हुई एक चिकित्सा पद्धति है। इसमें बहुत पतली (डाइल्यूट) की गई दवाएँ हर व्यक्ति के लक्षणों के अनुसार दी जाती हैं। भारत में यह मान्यता प्राप्त पद्धति है और राष्ट्रीय होम्योपैथी आयोग (NCH) इसका नियमन करता है। बड़े वैज्ञानिक रिव्यू में किसी भी बीमारी के लिए इसके असर का भरोसेमंद प्रमाण नहीं मिला है, इसलिए इसे इमरजेंसी या ज़रूरी इलाज की जगह कभी न अपनाएँ।',
    sections: [
      {
        heading: 'होम्योपैथी की शुरुआत',
        blocks: [
          { type: 'p', text: 'होम्योपैथी को जर्मन चिकित्सक सैमुअल हैनीमैन ने विकसित किया। इसका मूल विचार है "समान से समान का उपचार" — यानी जो पदार्थ स्वस्थ व्यक्ति में कुछ लक्षण पैदा करता है, उसे बहुत कम मात्रा में वैसे ही लक्षणों के लिए दिया जाता है।' },
        ],
      },
      {
        heading: 'भारत में होम्योपैथी',
        blocks: [
          { type: 'p', text: 'भारत में होम्योपैथी आयुष पद्धतियों में शामिल है। होम्योपैथिक डॉक्टर का पंजीकरण (रजिस्ट्रेशन) ज़रूरी है। आप किसी भी डॉक्टर से उनकी डिग्री (जैसे BHMS) और रजिस्ट्रेशन नंबर पूछ सकते हैं।' },
        ],
      },
      {
        heading: 'वैज्ञानिक प्रमाण क्या कहते हैं',
        blocks: [
          { type: 'p', text: 'ऑस्ट्रेलिया की NHMRC ने 2015 में शोध की समीक्षा करके कहा कि किसी भी बीमारी के लिए होम्योपैथी के असरदार होने का भरोसेमंद प्रमाण नहीं है। ब्रिटेन की NHS और अमेरिका की NCCIH की राय भी इसी तरह की है।' },
          { type: 'callout', tone: 'warning', title: 'ज़रूरी बात', text: 'डॉक्टर द्वारा दी गई दवा (जैसे इंसुलिन, थायरॉइड या बीपी की दवा) अपने आप बंद न करें। गंभीर, लंबी या बढ़ती बीमारी में होम्योपैथी को साबित इलाज की जगह न लें।' },
        ],
      },
      {
        heading: 'कब तुरंत अस्पताल जाएँ',
        blocks: [
          { type: 'ul', items: [
            'सीने में दर्द या दबाव',
            'चेहरा टेढ़ा होना, हाथ में कमज़ोरी या बोलने में दिक्कत (स्ट्रोक के लक्षण)',
            'साँस लेने में गंभीर तकलीफ़',
            'बेहोशी, दौरा या बहुत ज़्यादा खून बहना',
          ] },
          { type: 'p', text: 'ऐसी स्थिति में 112 पर कॉल करें या नज़दीकी अस्पताल की इमरजेंसी में जाएँ।' },
        ],
      },
    ],
    sources: [SRC.nhmrc, SRC.nhs, SRC.nccih, SRC.nch],
    related: ['hi/turant-hospital-kab-jaayein', 'guides/what-is-homeopathy'],
    translations: { en: 'guides/what-is-homeopathy' },
    cta: 'consultation-guide',
  },
  {
    ...COMMON,
    id: 'HIN-002',
    slug: 'turant-hospital-kab-jaayein',
    route: 'hi',
    language: 'hi',
    type: 'hindi-article',
    pillar: 'hindi-hinglish',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'तुरंत अस्पताल कब जाएँ? खतरे के लक्षण',
    h1: 'तुरंत अस्पताल कब जाना चाहिए?',
    metaDescription: 'सीने में दर्द, स्ट्रोक के लक्षण, साँस की तकलीफ़, बेहोशी — ऐसे लक्षणों में क्लिनिक की अपॉइंटमेंट का इंतज़ार न करें। 112 पर कॉल करें।',
    primaryKeyword: 'तुरंत अस्पताल कब जाएँ',
    secondaryKeywords: ['kab turant hospital jaana chahiye', 'emergency ke lakshan'],
    clusterId: 'CL-SYM-01',
    intent: 'Hindi educational',
    funnelStage: 'Problem understanding',
    summary: 'सीने में दर्द, स्ट्रोक के लक्षण, साँस लेने में गंभीर तकलीफ़, बेहोशी, दौरा, बहुत ज़्यादा खून बहना या गंभीर एलर्जी होने पर तुरंत 112 पर कॉल करें या नज़दीकी अस्पताल जाएँ।',
    sections: [
      {
        heading: 'इन लक्षणों में तुरंत इमरजेंसी जाएँ',
        blocks: [
          { type: 'callout', tone: 'danger', title: 'इमरजेंसी: 112', text: 'इन लक्षणों में क्लिनिक या ऑनलाइन परामर्श का इंतज़ार न करें।' },
          { type: 'ul', items: [
            'सीने में दर्द, दबाव या जकड़न — खासकर अगर दर्द बाँह, जबड़े या पीठ तक जाए, या पसीना आए।',
            'स्ट्रोक (FAST): चेहरा टेढ़ा होना, हाथ में कमज़ोरी, बोलने में दिक्कत।',
            'साँस लेने में गंभीर तकलीफ़ या होंठ नीले पड़ना।',
            'बेहोशी, भ्रम या दौरा (फिट) पड़ना।',
            'खून बहना जो रुक न रहा हो, या खून की उल्टी।',
            'चेहरे या गले में सूजन के साथ साँस में दिक्कत (गंभीर एलर्जी)।',
            'अचानक बहुत तेज़ सिरदर्द।',
            'खुद को नुकसान पहुँचाने के विचार।',
          ] },
        ],
      },
      {
        heading: 'बच्चों में खतरे के संकेत',
        blocks: [
          { type: 'ul', items: [
            'बहुत सुस्त होना या जगाने पर न जागना।',
            'तेज़ या मेहनत से साँस लेना।',
            '3 महीने से छोटे बच्चे को बुखार।',
            'दूध न पीना या बहुत कम पेशाब।',
          ] },
        ],
      },
    ],
    sources: [SRC.nhsAE, SRC.nhsStroke, SRC.nhsHeart],
    related: ['hi/homeopathy-kya-hai', 'guides/when-to-seek-urgent-medical-care'],
    translations: { en: 'guides/when-to-seek-urgent-medical-care' },
    cta: 'none',
  },
  {
    ...COMMON,
    id: 'HGL-001',
    slug: 'homeopathy-doctor-kaise-chune',
    route: 'guides',
    language: 'hi-Latn',
    type: 'hinglish-article',
    pillar: 'hindi-hinglish',
    status: 'awaiting-medical-review',
    indexable: true,
    title: 'Prayagraj (Allahabad) Mein Best Homeopathy Doctor Kaise Chune? Hinglish Guide',
    h1: 'Best Homeopathy Doctor Kaise Chune? Prayagraj (Allahabad) Ke Liye Guide',
    metaDescription: 'Prayagraj mein homeopathic doctor chunne se pehle kya check karein: registration, degree, saaf fees, imaandaar baatein aur zaroorat padne par refer karna.',
    primaryKeyword: 'homeopathy doctor kaise chune',
    secondaryKeywords: ['prayagraj me homeopathic doctor', 'allahabad me homeopathy doctor', 'best homeopathy doctor prayagraj'],
    clusterId: 'CL-LOC-03',
    intent: 'Hinglish educational',
    funnelStage: 'Doctor/clinic selection',
    summary: 'Aisa doctor chunein jo registered ho, apni degree aur registration number bataye, fees pehle saaf bataye, "permanent cure" jaisa vaada na kare, aapki reports aur dawaiyon ke baare mein poochhe, aur zaroorat ho toh doosre doctor ke paas bheje.',
    sections: [
      {
        heading: 'Yeh 6 cheezein check karein',
        blocks: [
          { type: 'ol', items: [
            'Registration number aur kis register mein registered hain.',
            'Degree — BHMS standard degree hai.',
            'Fees aur dawai ka kharcha pehle se saaf.',
            'Doctor aapki reports aur chal rahi dawaiyan dekhte hain ya nahi.',
            'Serious problem mein doosre doctor ya hospital ke paas bhejne ki baat karte hain ya nahi.',
            '"100% cure" ya "permanent ilaaj" jaise vaade nahi karte.',
          ] },
        ],
      },
      {
        heading: 'Khatre ke signal',
        blocks: [
          { type: 'ul', items: [
            'Insulin, thyroid ya BP ki dawa band karne ko kehna.',
            'Lambe package ka poora paisa pehle maangna.',
            'Degree ya registration batane se mana karna.',
          ] },
        ],
      },
      {
        heading: '"Top 10 doctor" lists ke baare mein',
        blocks: [
          { type: 'p', text: 'Bahut si "top 10" lists paid directories hoti hain. Inse naam milte hain, lekin registration aur independent reviews khud check karein.' },
        ],
      },
    ],
    sources: [SRC.nch, SRC.nhmrc],
    related: ['guides/how-to-choose-a-homeopathic-doctor', 'guides/first-homeopathy-consultation'],
    translations: { en: 'guides/how-to-choose-a-homeopathic-doctor' },
    cta: 'appointment',
  },
];
