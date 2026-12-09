export interface DiseaseData {
  slug: string;
  name: string;
  nameHindi?: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  introduction: string;
  symptoms: string[];
  causes: string[];
  homeopathyHelps: string;
  treatmentApproach: string;
  patientCase: {
    name: string;
    age: number;
    city: string;
    story: string;
  };
  faqs: Array<{ question: string; answer: string }>;
  relatedDiseases: string[];
  keywords: string[];
  youtubeVideoId?: string;
}

export const diseases: DiseaseData[] = [
  {
    slug: 'hair-fall-homeopathy-treatment-allahabad',
    name: 'Hair Fall',
    nameHindi: 'बालों का झड़ना',
    category: 'hair',
    metaTitle: 'Hair Fall Treatment in Homeopathy | Dr Adnan Ahmad Allahabad',
    metaDescription:
      'Permanent hair fall treatment with homeopathy in Allahabad. Dr Adnan Ahmad treats hair loss, alopecia, baldness with safe and effective homeopathic medicine. Book consultation now.',
    heroTitle: 'Hair Fall Treatment in Homeopathy – Personal Care for Long-Term Relief',
    heroSubtitle:
      'Best Homeopathic Doctor for Hair Loss in Allahabad (Prayagraj)',
    introduction:
      'Aajkal hair fall ek bahut common problem ban gayi hai. Stress, pollution, hormonal imbalance aur poor nutrition ki wajah se lakhs of people suffer kar rahe hain. Homeopathy ek safe, natural aur effective way hai baalon ko wapas laane ka – bina kisi side effects ke. Dr Adnan Ahmad, Allahabad ke ek experienced homeopath hain jo hair fall ke root cause ko treat karte hain.',
    symptoms: [
      'Roz 100 se zyada baal girna',
      'Scalp pe thinning ya bald patches',
      'Hairline ka peechhe jaana (receding hairline)',
      'Baalon ka patla aur kamzor hona',
      'Scalp mein itching ya dandruff ke saath hair fall',
      'Bundles mein baal girna (alopecia areata)',
    ],
    causes: [
      'Nutritional deficiency (Iron, Zinc, Biotin, Vitamin D)',
      'Hormonal imbalance (thyroid, PCOS)',
      'Chronic stress aur anxiety',
      'Scalp infections aur dandruff',
      'Genetics (androgenic alopecia)',
      'Harsh chemicals aur hairstyling products',
      'Post-pregnancy hormonal changes',
    ],
    homeopathyHelps:
      'Homeopathy hair fall ke root cause ko address karta hai – sirf symptoms ko suppress nahi karta. Constitutional medicines hair follicles ko strengthen karti hain, hormonal balance restore karti hain, aur scalp circulation improve karti hain. Yeh approach slow ho sakti hai lekin results long-lasting hote hain.',
    treatmentApproach:
      'Dr Adnan Ahmad pehle detailed case-taking karte hain jisme patient ka mental, physical aur emotional state analyze kiya jata hai. Is analysis ke basis pe individualized medicine di jaati hai. Phosphorus, Natrum Mur, Silicea, Lycopodium, Thuja jaisi medicines commonly indicated hoti hain depending on the case. Treatment duration 3–6 months hoti hai.',
    patientCase: {
      name: 'Priya S.',
      age: 28,
      city: 'Allahabad',
      story:
        'Priya ko 2 saalon se severe hair fall tha. Bahut saari treatments try karne ke baad unhone Dr Adnan Ahmad se consult kiya. 4 mahine ki homeopathic treatment ke baad unka hair fall 80% reduce ho gaya aur new hair growth bhi start hui. "Maine pehle kabhi soch nahi tha ki homeopathy itna kaam karega," unhone bataya.',
    },
    faqs: [
      {
        question: 'Kya homeopathy se permanent hair fall cure ho sakta hai?',
        answer:
          'Homeopathy hair fall ke root cause ko treat karta hai jo permanent results de sakta hai. Genetic alopecia mein complete cure possible nahi hai lekin hair loss ko rokna aur existing hair ko strengthen karna possible hai.',
      },
      {
        question: 'Hair fall treatment mein kitna time lagta hai?',
        answer:
          'Generally 3-6 months ki treatment mein noticeable improvement aata hai. Complete treatment 6-12 months tak ho sakti hai depending on severity.',
      },
      {
        question: 'Kya homeopathic medicines safe hain?',
        answer:
          'Haan, homeopathic medicines completely safe hain. Inke koi side effects nahi hote aur yeh bacchon aur pregnant women ko bhi de sakte hain.',
      },
      {
        question: 'Online consultation available hai kya?',
        answer:
          'Bilkul! Dr Adnan Ahmad online consultation provide karte hain. WhatsApp ya phone pe appointment le sakte hain.',
      },
      {
        question: 'Kya diet bhi follow karni padti hai treatment ke saath?',
        answer:
          'Diet ek important role play karti hai. Dr Adnan Ahmad treatment ke saath specific dietary guidance bhi dete hain jo results improve karta hai.',
      },
      {
        question: 'Alopecia areata (round patches) ka treatment possible hai?',
        answer:
          'Haan, alopecia areata mein homeopathy kaafi effective hai. Many patients mein complete regrowth dekhi gayi hai. Early treatment se results better hote hain.',
      },
    ],
    relatedDiseases: ['dandruff-homeopathy-treatment', 'alopecia-areata-homeopathy-treatment', 'thyroid-homeopathy-treatment-allahabad'],
    keywords: [
      'hair fall treatment homeopathy allahabad',
      'best homeopathy doctor for hair loss allahabad',
      'hair fall homeopathic medicine',
      'balo ka girna homeopathy',
      'alopecia treatment allahabad',
    ],
  },
  {
    slug: 'piles-treatment-homeopathy-allahabad',
    name: 'Piles (Hemorrhoids)',
    nameHindi: 'बवासीर',
    category: 'digestive',
    metaTitle: 'Piles Treatment Without Surgery | Homeopathy Dr Adnan Ahmad Allahabad',
    metaDescription:
      'Piles ka permanent treatment bina surgery ke. Dr Adnan Ahmad Allahabad ke experienced homeopath piles, fissure, fistula ko homeopathy se treat karte hain. Aaj hi call karein.',
    heroTitle: 'Piles Treatment Without Surgery – Homeopathy Care in Allahabad',
    heroSubtitle: 'Homeopathy se Piles, Fissure, Fistula ka Safe Treatment – Allahabad',
    introduction:
      'Bawaseer (Piles) ek aisi problem hai jisme rectum aur anus ke aaspaas ki veins swell ho jaati hain. Yeh bahut painful aur embarrassing condition hai. Log aksar surgery se darte hain – lekin homeopathy mein surgery ki zarurat nahi padti. Dr Adnan Ahmad, Allahabad ke experienced homeopath, piles ko root level pe treat karte hain aur thousands of patients ko relief diya hai.',
    symptoms: [
      'Stool ke waqt bleeding (red blood)',
      'Anus mein pain, burning ya itching',
      'Anus ke bahar mass ka aana (prolapsed piles)',
      'Stool karne mein takleef aur zor lagana',
      'Feeling of incomplete evacuation',
      'Mucus discharge',
    ],
    causes: [
      'Chronic constipation ya diarrhea',
      'Pregnancy ke dauran pressure',
      'Low fiber diet aur kam paani peena',
      'Lamba samay baithna ya khade rehna',
      'Heavy lifting',
      'Family history (genetic factor)',
      'Obesity',
    ],
    homeopathyHelps:
      'Homeopathy piles ke swelling aur inflammation ko naturally reduce karta hai, constipation ko treat karta hai (jo main cause hai), aur anus ke aaspaas ke tissues ko strengthen karta hai. Surgery ke comparison mein homeopathy non-invasive hai aur recurrence bhi kam hota hai.',
    treatmentApproach:
      'Dr Adnan Ahmad case ki severity ke basis pe treatment decide karte hain. Aesculus, Nux Vomica, Hamamelis, Ratanhia, Muriatic Acid jaisi medicines commonly use hoti hain. Diet modification (high fiber) aur lifestyle changes ke saath treatment diya jaata hai. 2–4 mahine mein significant improvement aata hai.',
    patientCase: {
      name: 'Ramesh K.',
      age: 45,
      city: 'Prayagraj',
      story:
        'Ramesh ji ko 5 saalon se Grade 3 piles tha aur doctor surgery recommend kar rahe the. Unhone Dr Adnan Ahmad se homeopathic treatment lena shuru kiya. 3 mahine baad bleeding completely band ho gayi aur mass bhi andar chala gaya. Surgery avoid ho gayi. "Yeh miracle se kam nahi tha mere liye," unhone bataya.',
    },
    faqs: [
      {
        question: 'Kya homeopathy se piles permanently theek ho sakti hai?',
        answer:
          'Grade 1 aur 2 piles mein homeopathy se complete cure possible hai. Grade 3 aur 4 mein bhi significant improvement aata hai aur surgery avoid ho sakti hai. Proper diet ke saath recurrence bhi kam hota hai.',
      },
      {
        question: 'Surgery aur homeopathy mein kya difference hai?',
        answer:
          'Surgery sirf physical mass remove karti hai lekin underlying causes treat nahi karti, isliye recurrence ho sakta hai. Homeopathy root cause (constipation, weak veins) ko treat karta hai jo longer-lasting relief deta hai.',
      },
      {
        question: 'Kitne time mein relief milta hai?',
        answer:
          'Bleeding aur pain mein 2-4 hafte mein improvement shuru ho jaata hai. Complete treatment 2-4 mahine lagti hai.',
      },
      {
        question: 'Kya khana chaahiye piles mein?',
        answer:
          'High fiber foods (vegetables, fruits, whole grains), zyada paani (8-10 glasses/day), aur spicy/fried food avoid karein. Dr Adnan Ahmad detailed diet plan provide karte hain.',
      },
      {
        question: 'Fissure aur Fistula bhi treat hoti hai?',
        answer:
          'Haan, homeopathy fissure aur fistula mein bhi effective hai. Fistula complex cases mein time zyada lagta hai lekin surgical alternatives se pehle homeopathy zaroor try karein.',
      },
      {
        question: 'Online consultation se treatment possible hai?',
        answer:
          'Haan, piles ki homeopathic treatment online consultation se bhi possible hai. Photos aur detailed symptoms share karke treatment shuru ho sakti hai.',
      },
    ],
    relatedDiseases: ['fissure-fistula-homeopathy-treatment', 'digestive-issues-homeopathy-treatment', 'constipation-homeopathy-treatment'],
    keywords: [
      'piles treatment without surgery allahabad',
      'bawaseer ka ilaj homeopathy',
      'hemorrhoids homeopathic medicine',
      'piles doctor allahabad prayagraj',
      'grade 3 piles treatment',
    ],
  },
  {
    slug: 'skin-disease-eczema-psoriasis-homeopathy-treatment',
    name: 'Skin Disease, Eczema & Psoriasis',
    nameHindi: 'चर्म रोग, एक्जिमा, सोरायसिस',
    category: 'skin',
    metaTitle: 'Skin Disease, Eczema, Psoriasis Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription:
      'Chronic skin diseases ka permanent treatment homeopathy se. Eczema, psoriasis, urticaria, itching ka safe aur effective homeopathic treatment. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Eczema and Psoriasis Homeopathy Treatment in Allahabad',
    heroSubtitle: 'Eczema, Psoriasis, Urticaria – Bina Steroids Ke Treatment – Allahabad',
    introduction:
      'Chronic skin diseases jaise eczema, psoriasis, aur urticaria sirf surface pe nahi hoti – yeh body ke andar ki problem ka bahaar aana hota hai. Steroids se sirf temporary relief milta hai aur long-term use se side effects hote hain. Homeopathy skin diseases ko andar se treat karta hai – immune system ko balance karke aur underlying causes ko theek karke.',
    symptoms: [
      'Skin pe red, itchy patches ya plaques',
      'Scaling, peeling, ya cracking skin',
      'Blisters ya weeping wounds (eczema)',
      'Silver-white scales with red base (psoriasis)',
      'Raat ko itching badh jaana',
      'Burning sensation',
      'Joint pain with skin rash (psoriatic arthritis)',
    ],
    causes: [
      'Autoimmune dysfunction',
      'Allergic reactions (food, environment)',
      'Stress aur emotional triggers',
      'Genetic predisposition',
      'Gut health imbalance (leaky gut)',
      'Chemical sensitivity',
      'Hormonal changes',
    ],
    homeopathyHelps:
      'Homeopathy skin diseases mein immune modulation karta hai – steroids jaisi suppression nahi. Yeh gut-skin axis ko balance karta hai, inflammatory response ko normalize karta hai, aur patient ke constitutional type ke basis pe treatment deta hai. Relapse rate bahut kam hoti hai homeopathic treatment ke baad.',
    treatmentApproach:
      'Graphites, Sulphur, Arsenicum Album, Petroleum, Mezereum, Sepia jaisi medicines commonly indicate hoti hain. Detailed case-taking mein skin lesions ki nature, aggravating factors, mental state sab consider kiya jaata hai. Treatment 3–8 months chalta hai severity ke basis pe.',
    patientCase: {
      name: 'Neha M.',
      age: 32,
      city: 'Lucknow',
      story:
        'Neha ko 8 saalon se severe psoriasis tha jo 40% body cover kar chuka tha. Multiple dermatologists se treatment ke baad bhi improvement nahi tha. Dr Adnan Ahmad ki homeopathic treatment ke 6 mahine baad 70% improvement aaya. "Zindagi wapas aane jaisi feeling hai," unhone kaha.',
    },
    faqs: [
      {
        question: 'Kya homeopathy psoriasis completely cure kar sakta hai?',
        answer:
          'Homeopathy psoriasis mein bahut effective hai. Mild to moderate cases mein complete remission possible hai. Severe cases mein significant improvement aur quality of life better hoti hai. Results vary karte hain individual pe.',
      },
      {
        question: 'Steroids band karke homeopathy start kar sakte hain?',
        answer:
          'Steroids suddenly band nahi karne chahiye – yeh dangerous ho sakta hai. Dr Adnan Ahmad gradually steroids taper karne ki guidance dete hain jab homeopathy start karti hai. Yeh process carefully manage kiya jaata hai.',
      },
      {
        question: 'Eczema aur psoriasis mein kya difference hai?',
        answer:
          'Eczema usually itchy, weeping, inflammatory patches hote hain jo stress ya allergens se trigger hote hain. Psoriasis mein thick silver scales hoti hain aur yeh autoimmune condition hai. Dono mein homeopathy effective hai.',
      },
      {
        question: 'Treatment ke dauran diet kaisi rakhein?',
        answer:
          'Dairy, gluten, processed foods, aur known allergens avoid karein. Fresh vegetables, fruits, aur anti-inflammatory foods helpful hain. Dr Adnan Ahmad personalized dietary guidance dete hain.',
      },
      {
        question: 'Kya bachche ko bhi diya ja sakta hai?',
        answer:
          'Haan, homeopathy bacchon ke liye completely safe hai. Paediatric eczema mein homeopathy bahut effective hai aur koi side effects nahi hote.',
      },
    ],
    relatedDiseases: ['acne-homeopathy-treatment', 'allergy-homeopathy-treatment', 'hair-fall-homeopathy-treatment-allahabad'],
    keywords: [
      'eczema treatment homeopathy allahabad',
      'psoriasis ka ilaj homeopathy',
      'skin disease specialist allahabad',
      'chronic skin problem homeopathy',
      'psoriasis without steroids',
    ],
  },
  {
    slug: 'kidney-stone-homeopathy-treatment',
    name: 'Kidney Stone',
    nameHindi: 'गुर्दे की पथरी',
    category: 'urinary',
    metaTitle: 'Kidney Stone Homeopathy Treatment | Dissolve Stone Naturally | Dr Adnan Ahmad',
    metaDescription:
      'Kidney stone ko naturally dissolve karein homeopathy se. Surgery avoid karein. Dr Adnan Ahmad Allahabad ke experienced homeopath kidney stones ka safe treatment karte hain. Call now.',
    heroTitle: 'Kidney Stone Treatment Without Surgery – Homeopathy Consultation',
    heroSubtitle: 'Kidney Stone, Ureter Stone – Safe Homeopathic Dissolution – Allahabad Prayagraj',
    introduction:
      'Gurde ki pathri (Kidney Stone) ek aise condition hai jo bahut severe pain deta hai. Aksar doctors operation recommend karte hain – lekin homeopathy mein smaller stones ko naturally pass karne mein aur recurrence rokne mein kaafi effective results dekhe gaye hain. Dr Adnan Ahmad pathri ke sath sath underlying metabolic issues bhi treat karte hain.',
    symptoms: [
      'Back mein ya side mein severe cramping pain',
      'Pain jo groin tak jaata hai',
      'Urine mein blood (hematuria)',
      'Nausea aur vomiting',
      'Frequent ya painful urination',
      'Urine mein cloudiness ya foul smell',
      'Fever (if infection associated)',
    ],
    causes: [
      'Kam paani peena (dehydration)',
      'High protein, salt, ya sugar diet',
      'Calcium ya oxalate ki excess',
      'Family history',
      'Certain medical conditions (hyperparathyroidism, UTI)',
      'Sedentary lifestyle',
      'Certain medications',
    ],
    homeopathyHelps:
      'Homeopathy stones ko dissolve karne mein ya smaller stones ko pass karne mein help karta hai, pain management karta hai, aur most importantly recurrence prevent karta hai. Metabolic aur urinary issues jo stones cause karte hain unhe bhi treat kiya jaata hai.',
    treatmentApproach:
      'Stone size aur location ke basis pe treatment decide hoti hai. 6mm se smaller stones mein homeopathy se natural passage possible hai. Berberis Vulgaris, Lycopodium, Cantharis, Sarsaparilla, Ocimum Canum jaisi medicines commonly indicated hoti hain. Ample water intake (3-4 litres/day) ke saath treatment diya jaata hai.',
    patientCase: {
      name: 'Suresh P.',
      age: 52,
      city: 'Naini, Allahabad',
      story:
        'Suresh ji ki left kidney mein 5mm ki stone thi aur doctor ne operation recommend kiya tha. Unhone Dr Adnan Ahmad se homeopathic treatment li. 6 hafte baad ultrasound pe stone nahi mili. Pain bhi 2 hafte mein completely band ho gaya tha. "Mujhe believe hi nahi hua jab report clean aayi," unhone kaha.',
    },
    faqs: [
      {
        question: 'Kitne bade stone ka homeopathy se treatment possible hai?',
        answer:
          '6mm ya usse choti stones mein homeopathy se natural passage ka chance bahut zyada hota hai. 6-10mm ke beech mein bhi trial ho sakta hai. 10mm se badi stones mein surgical intervention usually needed hoti hai.',
      },
      {
        question: 'Kidney stone ke pain mein kya karein?',
        answer:
          'Zyada se zyada paani piyein, warm pad use karein. Homeopathic medicines jaise Berberis Vulgaris aur Colocynth pain mein quick relief de sakti hain. Severe pain mein emergency se zaroor milein.',
      },
      {
        question: 'Kya stone wapas aa sakti hai treatment ke baad?',
        answer:
          'Homeopathic treatment recurrence risk reduce karta hai underlying metabolic issues treat karke. Proper diet aur paani peene ki habit se recurrence significantly kam ho jaata hai.',
      },
      {
        question: 'Operation se pehle homeopathy try karna chahiye?',
        answer:
          'Haan, emergency situation ke alawa (severe blockage, infection), homeopathy definitely try karna chahiye. Many patients surgery avoid kar chuke hain. Dr Adnan Ahmad case evaluate karke honest opinion dete hain.',
      },
      {
        question: 'Kya paani zyada peena hi kaafi hai?',
        answer:
          'Paani important hai lekin sufficient nahi. Stone type ke basis pe diet modification bhi zaruri hai. Calcium oxalate stones mein oxalate-rich foods kam karein; uric acid stones mein protein intake reduce karein.',
      },
      {
        question: 'Online consultation se treatment ho sakti hai?',
        answer:
          'Haan, online consultation possible hai. Ultrasound report aur blood tests results share karein. Dr Adnan Ahmad waise advice denge.',
      },
    ],
    relatedDiseases: ['urinary-problems-homeopathy-treatment', 'pcos-thyroid-homeopathy-treatment', 'liver-issues-homeopathy-treatment'],
    keywords: [
      'kidney stone treatment without surgery allahabad',
      'pathri ka ilaj homeopathy',
      'stone dissolve homeopathic medicine',
      'kidney stone doctor prayagraj',
      'gurde ki pathri ka desi ilaj',
    ],
  },
  {
    slug: 'pcos-thyroid-homeopathy-treatment',
    name: 'PCOS & Thyroid',
    nameHindi: 'PCOS और थायरॉइड',
    category: 'hormonal',
    metaTitle: 'PCOS & Thyroid Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription:
      'PCOS aur thyroid ka natural treatment homeopathy se. Irregular periods, weight gain, hair loss theek karein. Dr Adnan Ahmad Allahabad. Lifetime hormonal balance ke liye call karein.',
    heroTitle: 'PCOS and Thyroid Care – Homeopathy Support for Hormonal Health',
    heroSubtitle: 'Irregular Periods, Weight Gain, Infertility – Natural Homeopathic Treatment – Allahabad',
    introduction:
      'PCOS (Polycystic Ovary Syndrome) aur thyroid disorders aaj ki mahilaon mein sabse zyada reported hormonal problems hain. Yeh sirf periods ki problem nahi hai – yeh overall health ko affect karta hai. Allopathy mein lifelong hormone pills dene ka tarika hai – lekin homeopathy body ke hormonal system ko naturally rebalance karta hai.',
    symptoms: [
      'Irregular ya missed periods (PCOS)',
      'Weight gain especially around abdomen',
      'Facial hair (hirsutism) aur acne',
      'Hair fall aur thinning',
      'Fatigue aur brain fog (thyroid)',
      'Cold intolerance ya heat intolerance',
      'Difficulty in conceiving (infertility)',
      'Mood swings aur depression',
    ],
    causes: [
      'Insulin resistance (PCOS)',
      'Autoimmune conditions (Hashimoto\'s, Graves disease)',
      'Iodine deficiency (hypothyroid)',
      'Stress (chronic)',
      'Sedentary lifestyle aur poor diet',
      'Genetic predisposition',
      'Environmental toxins',
    ],
    homeopathyHelps:
      'Homeopathy endocrine system ko regulate karta hai – hormones ko artificially replace nahi karta. PCOS mein ovarian cysts reduce hote hain, menstrual cycle regular hoti hai, aur insulin sensitivity improve hoti hai. Thyroid mein TSH levels normalize hone ke cases documented hain. Results patient-to-patient vary karte hain.',
    treatmentApproach:
      'Sepia, Pulsatilla, Lachesis, Calcarea Carb, Lycopodium jaisi medicines commonly PCOS mein indicated hoti hain. Thyroid ke liye Iodum, Calcarea Iod, Spongia, Bromium use hoti hain. Treatment 6–12 months chalta hai aur regular monitoring kiya jaata hai.',
    patientCase: {
      name: 'Anjali S.',
      age: 26,
      city: 'Allahabad',
      story:
        'Anjali ko 4 saalon se irregular periods aur PCOS tha. Weight bhi badh raha tha. 8 mahine ki homeopathic treatment ke baad periods regular ho gaye, weight 6 kg kam hua, aur ultrasound pe cysts bhi reduce ho gayi. Ab woh healthy pregnancy ki planning kar rahi hain.',
    },
    faqs: [
      {
        question: 'Kya homeopathy se PCOS mein periods regular ho sakte hain?',
        answer:
          'Haan, homeopathy mein PCOS ke bahut encouraging results hain. Periods regular hona, cysts ka size reduce hona, aur hormonal parameters improve hona – yeh sab dekha gaya hai. Results 3-6 mahine mein dikh ne lagte hain.',
      },
      {
        question: 'Hypothyroid mein lifelong treatment zaruri hai kya?',
        answer:
          'Homeopathic treatment se thyroid function improve ho sakti hai. Kuch patients mein medicines gradually reduce ho jaati hain. Autoimmune thyroiditis mein complete cure challenging hai lekin quality of life significantly improve hoti hai.',
      },
      {
        question: 'PCOS mein pregnancy possible hai?',
        answer:
          'Homeopathic treatment ke saath many PCOS patients naturally pregnant ho chuki hain. Treatment ovulation restore karne mein help karta hai. Detailed consultation se individual prognosis pata chal sakta hai.',
      },
      {
        question: 'Kya allopathic medicines band karni padegi?',
        answer:
          'Nahi, suddenly band mat karein. Dr Adnan Ahmad allopathic medicines ke saath bhi homeopathy prescribe kar sakte hain. Jaise improvement aata hai, allopathic medicines doctor ke guidance mein gradually taper kiye jaate hain.',
      },
      {
        question: 'Thyroid test kab karaana chahiye?',
        answer:
          'Treatment shuru karne se pehle TSH, T3, T4 test karein. Har 3 mahine pe monitoring karna helpful hai progress track karne ke liye.',
      },
    ],
    relatedDiseases: ['hair-fall-homeopathy-treatment-allahabad', 'depression-anxiety-homeopathy-treatment', 'weight-management-homeopathy-treatment'],
    keywords: [
      'PCOS treatment homeopathy allahabad',
      'thyroid ka ilaj homeopathy',
      'irregular periods homeopathic medicine',
      'PCOD natural treatment prayagraj',
      'hypothyroid homeopathy',
    ],
  },
  // Auto-generated remaining diseases
  {
    slug: 'dandruff-homeopathy-treatment',
    name: 'Dandruff',
    nameHindi: 'रूसी',
    category: 'hair',
    metaTitle: 'Dandruff Treatment Homeopathy | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Dandruff ka permanent treatment homeopathy se. Scalp itching, flaking, seborrhoeic dermatitis ka safe homeopathic ilaaj. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Dandruff ka Jadd se Khatma – Homeopathy se Permanent Relief',
    heroSubtitle: 'Scalp Itching, Flaking, Seborrhoeic Dermatitis – Allahabad',
    introduction: 'Dandruff sirf ek cosmetic problem nahi hai – yeh scalp ki underlying health ko reflect karta hai. Chronic dandruff hair fall ka bhi cause ban sakta hai. Homeopathy scalp ke fungal imbalance, dryness ya oiliness ke root cause ko treat karta hai.',
    symptoms: ['White ya yellow flakes on scalp', 'Scalp pe itching', 'Oily scalp with flaking', 'Redness on scalp', 'Hair fall with dandruff'],
    causes: ['Malassezia fungus overgrowth', 'Dry scalp', 'Seborrhoeic dermatitis', 'Hormonal imbalance', 'Stress', 'Poor gut health'],
    homeopathyHelps: 'Homeopathy scalp ke pH aur microbial environment ko balance karta hai. Antifungal shampoos se alag, homeopathy andar se treat karta hai isliye long-lasting relief milti hai.',
    treatmentApproach: 'Graphites, Kali Sulph, Thuja, Phosphorus jaisi medicines scalp condition ke basis pe di jaati hain. 4-8 hafte mein significant improvement aa jaata hai.',
    patientCase: { name: 'Vikram A.', age: 24, city: 'Allahabad', story: '2 saalon se severe dandruff aur hair fall tha. 6 hafte ki homeopathic treatment ke baad dandruff 90% kam ho gaya aur hair fall bhi ruk gaya.' },
    faqs: [
      { question: 'Kya dandruff permanently khatam ho sakta hai?', answer: 'Haan, homeopathy se dandruff permanently control ya cure ho sakta hai, especially agar root cause treat kiya jaaye.' },
      { question: 'Kya shampoo use kar sakte hain treatment ke saath?', answer: 'Haan, mild sulfate-free shampoo use kar sakte hain. Dr Adnan Ahmad specific guidance denge.' },
      { question: 'Kitne time mein result aata hai?', answer: 'Usually 4-6 hafte mein noticeable improvement aata hai.' },
      { question: 'Online consultation available hai?', answer: 'Haan, bilkul available hai. WhatsApp pe photos share karein aur consultation book karein.' },
    ],
    relatedDiseases: ['hair-fall-homeopathy-treatment-allahabad', 'skin-disease-eczema-psoriasis-homeopathy-treatment'],
    keywords: ['dandruff treatment homeopathy allahabad', 'rusi ka ilaj', 'scalp itching treatment'],
  },
  {
    slug: 'acne-homeopathy-treatment',
    name: 'Acne & Pimples',
    nameHindi: 'मुहांसे',
    category: 'skin',
    metaTitle: 'Acne Pimples Treatment Homeopathy | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Acne, pimples, scars ka permanent treatment homeopathy se. Hormonal acne, cystic acne ka safe ilaaj bina side effects. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Muhase aur Pimples ka Permanent Ilaaj – Homeopathy se',
    heroSubtitle: 'Hormonal Acne, Cystic Acne, Acne Scars – Natural Treatment – Allahabad',
    introduction: 'Acne sirf skin ki problem nahi hai – yeh hormonal imbalance, gut issues, ya stress ka sign ho sakta hai. Homeopathy acne ke underlying cause ko treat karta hai jisse long-term results milte hain aur skin ka natural glow wapas aata hai.',
    symptoms: ['Facial pimples, blackheads, whiteheads', 'Cystic nodules', 'Chest/back acne', 'Post-acne scars', 'Oily skin'],
    causes: ['Hormonal fluctuations (puberty, PCOS)', 'Poor gut health', 'Stress', 'High glycemic diet', 'Certain medications'],
    homeopathyHelps: 'Homeopathy sebaceous gland function normalize karta hai, hormonal balance improve karta hai, aur immune response modulate karta hai. Scarring bhi reduce hoti hai.',
    treatmentApproach: 'Sulphur, Silicea, Kali Brom, Pulsatilla, Calcarea Sulph acne mein commonly indicated medicines hain. 2-4 mahine ki treatment mein significant improvement aata hai.',
    patientCase: { name: 'Ritu G.', age: 21, city: 'Prayagraj', story: '3 saalon se severe cystic acne tha aur scars pad rahe the. 4 mahine ki homeopathic treatment ke baad 80% improvement aaya aur new scars banana band ho gaya.' },
    faqs: [
      { question: 'Hormonal acne mein homeopathy kaam karta hai?', answer: 'Haan, hormonal acne mein homeopathy bahut effective hai kyunki yeh hormonal imbalance ko treat karta hai.' },
      { question: 'Acne scars ka bhi treatment hota hai?', answer: 'Homeopathy existing acne treat karta hai jo new scarring rokta hai. Old scars ke liye additional treatment advice di jaati hai.' },
    ],
    relatedDiseases: ['skin-disease-eczema-psoriasis-homeopathy-treatment', 'pcos-thyroid-homeopathy-treatment'],
    keywords: ['acne treatment homeopathy allahabad', 'pimples ka ilaj', 'hormonal acne homeopathy'],
  },
  {
    slug: 'migraine-headache-homeopathy-treatment',
    name: 'Migraine & Headache',
    nameHindi: 'माइग्रेन और सिरदर्द',
    category: 'neurological',
    metaTitle: 'Migraine Headache Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Chronic migraine aur headache ka permanent treatment homeopathy se. Bina painkillers ke lasting relief. Dr Adnan Ahmad Allahabad. Call karein.',
    heroTitle: 'Migraine aur Headache se Permanent Chutkara – Homeopathy se',
    heroSubtitle: 'Chronic Migraine, Cluster Headache, Sinus Headache – Allahabad',
    introduction: 'Migraine ek debilitating condition hai jo life quality bahut affect karti hai. Frequent painkiller use se rebound headaches hote hain. Homeopathy migraine ki frequency, intensity aur duration teeno reduce karta hai – bina side effects ke.',
    symptoms: ['One-sided severe throbbing headache', 'Nausea aur vomiting', 'Light/sound sensitivity', 'Visual aura', 'Duration 4-72 hours', 'Neck stiffness'],
    causes: ['Hormonal changes (especially women)', 'Stress aur tension', 'Certain foods (chocolate, cheese, caffeine)', 'Sleep disturbance', 'Weather changes', 'Dehydration'],
    homeopathyHelps: 'Homeopathy migraine triggers identify aur treat karta hai, nervous system sensitivity reduce karta hai, aur constitutional weakness address karta hai jo migraine prone banaati hai.',
    treatmentApproach: 'Belladonna, Spigelia, Iris Versicolor, Natrum Mur, Sanguinaria – migraine type ke basis pe medicine di jaati hai. Acute attacks mein fast relief aur preventive treatment dono diya jaata hai.',
    patientCase: { name: 'Savita R.', age: 35, city: 'Allahabad', story: 'Mahine mein 15-20 din migraine rehta tha. 5 mahine ki homeopathic treatment ke baad attacks month mein 2-3 reh gaye aur intensity bhi bahut kam ho gayi.' },
    faqs: [
      { question: 'Kya acute migraine attack mein homeopathy dena chahiye?', answer: 'Haan, correctly chosen homeopathic medicine acute attack mein fast relief de sakti hai. Preventive treatment se attacks kam hote hain.' },
      { question: 'Kya painkillers band karke homeopathy start karein?', answer: 'Gradual transition best hai. Dr Adnan Ahmad guidance denge. Suddenly painkillers band karna rebound pain cause kar sakta hai.' },
    ],
    relatedDiseases: ['depression-anxiety-homeopathy-treatment', 'sinus-homeopathy-treatment'],
    keywords: ['migraine treatment homeopathy allahabad', 'headache ka permanent ilaj', 'migraine doctor prayagraj'],
  },
  {
    slug: 'diabetes-support-homeopathy-treatment',
    name: 'Diabetes Support',
    nameHindi: 'मधुमेह',
    category: 'metabolic',
    metaTitle: 'Diabetes Homeopathy Support Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Diabetes management mein homeopathy ka role. Blood sugar control, complications prevention, quality of life improvement. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Diabetes Management – Homeopathy se Behtar Zindagi',
    heroSubtitle: 'Blood Sugar Control, Complications Prevention – Holistic Approach – Allahabad',
    introduction: 'Diabetes ek chronic condition hai jo lifelong management ki zarurat hai. Homeopathy diabetes ka cure claim nahi karta – lekin blood sugar management mein support karta hai, complications (neuropathy, nephropathy) prevent karne mein help karta hai, aur associated symptoms (fatigue, infections) treat karta hai.',
    symptoms: ['Increased thirst aur urination', 'Unexplained weight loss', 'Fatigue', 'Slow wound healing', 'Blurred vision', 'Tingling in hands/feet (neuropathy)'],
    causes: ['Type 1: Autoimmune destruction of beta cells', 'Type 2: Insulin resistance', 'Obesity aur sedentary lifestyle', 'Genetic factors', 'PCOS association'],
    homeopathyHelps: 'Homeopathy pancreatic function support karta hai, insulin sensitivity improve karta hai (Type 2 mein), diabetic complications ko slow karta hai, aur associated emotional issues (anxiety about disease) treat karta hai.',
    treatmentApproach: 'Uranium Nitricum, Syzygium Jambolanum, Phosphoric Acid, Lycopodium yaisi medicines indicatated hain. Yeh conventional diabetes treatment ke saath complimentary therapy ke roop mein diya jaata hai. Regular monitoring essential hai.',
    patientCase: { name: 'Mohan L.', age: 58, city: 'Naini, Allahabad', story: 'Type 2 diabetes mein homeopathic support treatment se HbA1c 9.2 se 7.1 pe aa gaya 6 mahine mein, diet aur exercise ke saath. Energy levels bhi bahut improve hue.' },
    faqs: [
      { question: 'Kya homeopathy diabetes completely cure kar sakta hai?', answer: 'Homeopathy diabetes ka complete cure claim nahi karta. Yeh management mein support karta hai aur quality of life improve karta hai. Insulin-dependent patients ko insulin band nahi karni chahiye.' },
      { question: 'Allopathic medicines ke saath de sakte hain?', answer: 'Haan, homeopathy safely allopathic medicines ke saath li ja sakti hai. Regular monitoring se medication adjustments ho sakti hain doctor ke guidance mein.' },
    ],
    relatedDiseases: ['kidney-stone-homeopathy-treatment', 'weight-management-homeopathy-treatment', 'liver-issues-homeopathy-treatment'],
    keywords: ['diabetes management homeopathy allahabad', 'sugar ka ilaj', 'diabetic neuropathy treatment homeopathy'],
  },
  {
    slug: 'asthma-allergy-homeopathy-treatment',
    name: 'Asthma & Allergy',
    nameHindi: 'अस्थमा और एलर्जी',
    category: 'respiratory',
    metaTitle: 'Asthma Allergy Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Asthma, allergic bronchitis, rhinitis ka permanent homeopathic treatment. Inhaler dependence reduce karein. Dr Adnan Ahmad Allahabad. Call karein.',
    heroTitle: 'Asthma aur Allergy ka Permanent Ilaaj – Homeopathy se',
    heroSubtitle: 'Bronchial Asthma, Allergic Rhinitis, Dust Allergy – Allahabad',
    introduction: 'Asthma aur allergies ek hyperreactive immune system ki wajah se hoti hain. Inhalers aur antihistamines symptoms suppress karte hain. Homeopathy immune system ko desensitize karta hai – isse allergic response reduce hoti hai aur long-term mein inhaler dependence bhi kam ho sakti hai.',
    symptoms: ['Wheezing aur breathlessness', 'Chest tightness', 'Nighttime coughing', 'Allergic sneezing (rhinitis)', 'Skin allergies with respiratory issues', 'Dust, pollen, pet dander triggers'],
    causes: ['Genetic predisposition', 'Environmental allergens', 'Air pollution', 'Respiratory infections', 'Stress', 'Exercise (exercise-induced)'],
    homeopathyHelps: 'Homeopathy bronchospasm reduce karta hai, mucus thinning mein help karta hai, aur immune desensitization promote karta hai. Chronic asthma mein attack frequency reduce hoti hai.',
    treatmentApproach: 'Arsenicum Album, Natrum Sulph, Ipecac, Spongia, Blatta Orientalis frequently indicated medicines hain. Acute attacks mein support aur preventive treatment dono diya jaata hai.',
    patientCase: { name: 'Arjun K.', age: 12, city: 'Allahabad', story: 'Bacche ko 5 saalon se asthma tha. Inhaler roz use karna padta tha. 8 mahine ki homeopathic treatment ke baad inhaler use weekly se monthly ho gaya. Attacks bhi mild ho gaye.' },
    faqs: [
      { question: 'Kya asthma ka inhaler band kar sakte hain?', answer: 'Inhaler suddenly band karna dangerous hai. Homeopathic treatment se gradually inhaler ki zarurat kam hoti hai. Yeh process doctor supervision mein hoti hai.' },
      { question: 'Bachcho mein bhi safe hai?', answer: 'Haan, homeopathy bacchon ke asthma mein bahut safe aur effective hai.' },
    ],
    relatedDiseases: ['sinus-homeopathy-treatment', 'skin-disease-eczema-psoriasis-homeopathy-treatment'],
    keywords: ['asthma treatment homeopathy allahabad', 'allergy ka ilaj', 'bronchial asthma homeopathy'],
  },
  {
    slug: 'joint-pain-arthritis-homeopathy-treatment',
    name: 'Joint Pain & Arthritis',
    nameHindi: 'जोड़ों का दर्द और गठिया',
    category: 'musculoskeletal',
    metaTitle: 'Joint Pain Arthritis Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Arthritis, joint pain, sciatica, gout ka permanent homeopathic treatment. Painkiller dependence reduce karein. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Jodon ke Dard aur Gathiya ka Permanent Ilaaj – Homeopathy se',
    heroSubtitle: 'Rheumatoid Arthritis, Osteoarthritis, Gout, Sciatica – Allahabad',
    introduction: 'Jodon ka dard aur arthritis aging aur lifestyle ki ek common problem hai. Painkillers sirf temporary relief dete hain aur long-term side effects hote hain (stomach, kidney). Homeopathy joints ki inflammation reduce karta hai, cartilage damage slow karta hai, aur mobility improve karta hai naturally.',
    symptoms: ['Joints mein pain aur stiffness', 'Swelling aur redness', 'Morning stiffness', 'Limited range of motion', 'Bone deformity (advanced)', 'Sciatica (back to leg pain)'],
    causes: ['Autoimmune (RA)', 'Wear and tear (OA)', 'Uric acid excess (gout)', 'Previous injuries', 'Obesity', 'Genetic factors'],
    homeopathyHelps: 'Homeopathy autoimmune inflammation modulate karta hai (RA mein), pain mediators reduce karta hai, uric acid metabolism improve karta hai (gout mein), aur joint health support karta hai.',
    treatmentApproach: 'Rhus Tox, Bryonia, Calcarea Flour, Colchicum, Ledum, Benzoic Acid jaisi medicines case-specific hain. Long-term treatment se sustained improvement milti hai.',
    patientCase: { name: 'Geeta D.', age: 62, city: 'Prayagraj', story: 'Rheumatoid arthritis ke saath 7 saalon se suffer kar rahi thi. Homeopathic treatment ke 6 mahine baad pain 70% reduce ho gaya aur RA factor bhi improve hua.' },
    faqs: [
      { question: 'Kya homeopathy arthritis completely cure kar sakta hai?', answer: 'RA jaise autoimmune conditions mein complete cure challenging hai lekin significant remission aur quality of life improvement possible hai. OA mein pain management mein very effective hai.' },
      { question: 'Sciatica mein homeopathy kaam karta hai?', answer: 'Haan, sciatica mein Colocynthis, Rhus Tox, Mag Phos bahut effective hain. Nerve pain mein significant relief milti hai.' },
    ],
    relatedDiseases: ['diabetes-support-homeopathy-treatment', 'weight-management-homeopathy-treatment'],
    keywords: ['joint pain treatment homeopathy allahabad', 'arthritis ka ilaj', 'gathiya homeopathy', 'sciatica treatment prayagraj'],
  },
  {
    slug: 'digestive-issues-homeopathy-treatment',
    name: 'Digestive Issues (Gas, Acidity, IBS)',
    nameHindi: 'पाचन समस्याएं',
    category: 'digestive',
    metaTitle: 'Digestive Problems Gas Acidity IBS Homeopathy | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Chronic acidity, IBS, gas, constipation ka permanent homeopathic treatment. Antacid dependence khatam karein. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Pachan Tantra ki Samasya – Homeopathy se Permanent Relief',
    heroSubtitle: 'Gas, Acidity, IBS, Constipation, Bloating – Allahabad',
    introduction: 'Digestive problems aajkal bahut common hain – stress, poor diet aur irregular lifestyle ki wajah se. Antacids aur laxatives sirf masala dabate hain. Homeopathy gut health ko fundamentally improve karta hai.',
    symptoms: ['Chronic acidity aur heartburn', 'Bloating aur gas', 'Irregular bowel habits (IBS)', 'Nausea', 'Constipation ya diarrhea alternating', 'Abdominal cramps'],
    causes: ['Poor diet (processed, spicy foods)', 'Stress aur anxiety', 'H. Pylori infection', 'Food intolerances', 'Sedentary lifestyle', 'Irregular eating habits'],
    homeopathyHelps: 'Homeopathy gastric acid production normalize karta hai, gut motility improve karta hai, dysbiosis treat karta hai, aur stress-gut connection ko address karta hai.',
    treatmentApproach: 'Nux Vomica, Lycopodium, Pulsatilla, Argentum Nitricum, Natrum Carb commonly indicated hain. Diet guidance ke saath 4-8 hafte mein significant improvement aata hai.',
    patientCase: { name: 'Pankaj S.', age: 38, city: 'Allahabad', story: '10 saalon se acidity aur IBS. Rozana antacids lete the. 3 mahine ki homeopathic treatment ke baad antacid completely band ho gaya aur IBS symptoms 80% better hain.' },
    faqs: [
      { question: 'Kya antacids band kar sakte hain?', answer: 'Gradually band ho sakti hain jab improvement aata hai. Suddenly band karna rebound acidity cause kar sakta hai.' },
      { question: 'IBS mein homeopathy effective hai?', answer: 'Haan, IBS mein homeopathy bahut effective hai kyunki yeh gut-brain axis ko address karta hai.' },
    ],
    relatedDiseases: ['piles-treatment-homeopathy-allahabad', 'liver-issues-homeopathy-treatment'],
    keywords: ['acidity treatment homeopathy allahabad', 'IBS ka ilaj', 'gas aur pet ka dard homeopathy'],
  },
  {
    slug: 'depression-anxiety-homeopathy-treatment',
    name: 'Depression & Anxiety',
    nameHindi: 'अवसाद और चिंता',
    category: 'mental',
    metaTitle: 'Depression Anxiety Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Depression, anxiety, panic attacks ka natural homeopathic treatment. Antidepressant dependence reduce karein. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Depression aur Anxiety ka Homeopathic Ilaaj – Bina Nasha, Bina Side Effects',
    heroSubtitle: 'Chronic Anxiety, Panic Attacks, Depression, Insomnia – Allahabad',
    introduction: 'Mental health issues aaj ke time mein bahut common hain. Antidepressants aur anxiolytics side effects aur dependence create karte hain. Homeopathy nervous system ko naturally balance karta hai aur emotional healing mein support karta hai.',
    symptoms: ['Persistent sadness ya hopelessness', 'Anxiety aur panic attacks', 'Insomnia', 'Fatigue aur lack of motivation', 'Social withdrawal', 'Irritability', 'Physical symptoms of anxiety (palpitations, sweating)'],
    causes: ['Chronic stress', 'Traumatic events', 'Hormonal imbalance', 'Nutritional deficiencies', 'Genetic vulnerability', 'Social isolation'],
    homeopathyHelps: 'Homeopathy mental-emotional symptoms ko physical symptoms ke saath integrate karke treat karta hai. Neurotransmitter balance support karta hai aur underlying constitutional weaknesses address karta hai.',
    treatmentApproach: 'Ignatia, Natrum Mur, Pulsatilla, Arsenicum Album, Aurum Met, Staphysagria emotional state ke basis pe prescribed hote hain. Psychiatric medications ke saath complementary use possible hai.',
    patientCase: { name: 'Kavita T.', age: 30, city: 'Prayagraj', story: 'Severe anxiety aur panic attacks se 3 saalon se suffer kar rahi thi. Homeopathic treatment ke 4 mahine baad anxiety 70% better hui aur panic attacks almost completely band ho gaye.' },
    faqs: [
      { question: 'Kya homeopathy psychiatrist ki jagah le sakta hai?', answer: 'Severe mental illness mein psychiatric consultation essential hai. Homeopathy complementary role play kar sakta hai. Mild-moderate anxiety aur depression mein homeopathy primary treatment ho sakti hai.' },
      { question: 'Antidepressants ke saath le sakte hain?', answer: 'Haan, homeopathy safely antidepressants ke saath li ja sakti hai. Jaise improvement aata hai, gradual tapering ho sakti hai doctor guidance mein.' },
    ],
    relatedDiseases: ['migraine-headache-homeopathy-treatment', 'digestive-issues-homeopathy-treatment', 'insomnia-homeopathy-treatment'],
    keywords: ['depression treatment homeopathy allahabad', 'anxiety ka ilaj', 'panic attacks homeopathy', 'mansik rog homeopathy'],
  },
  {
    slug: 'weight-management-homeopathy-treatment',
    name: 'Weight Loss / Weight Gain',
    nameHindi: 'वजन प्रबंधन',
    category: 'metabolic',
    metaTitle: 'Weight Loss Weight Gain Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Healthy weight management ke liye homeopathic support. Metabolic disorders treat karein, natural weight control. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Wajan Ka Sahi Ilaaj – Homeopathy se Metabolic Balance',
    heroSubtitle: 'Obesity, Underweight, Metabolic Disorder – Natural Approach – Allahabad',
    introduction: 'Weight management sirf diet aur exercise ka khel nahi hai – underlying metabolic issues, hormonal imbalances, aur emotional eating patterns bhi important role play karte hain. Homeopathy in root causes ko treat karta hai.',
    symptoms: ['Unexplained weight gain', 'Difficulty losing weight despite diet', 'Underweight with poor appetite', 'Water retention', 'Hormonal obesity', 'Emotional eating'],
    causes: ['Thyroid disorders', 'PCOS', 'Cortisol imbalance (stress)', 'Poor metabolism', 'Sedentary lifestyle', 'Emotional issues (stress eating)'],
    homeopathyHelps: 'Homeopathy metabolism regulate karta hai, hormonal balance improve karta hai, aur emotional eating patterns address karta hai. Yeh crash diets jaisa nahi hai – sustainable weight management ke liye work karta hai.',
    treatmentApproach: 'Calcarea Carb, Phytolacca, Graphites, Fucus Vesiculosus, Thyroidinum case ke basis pe indicated hain. Nutritional guidance ke saath treatment diya jaata hai.',
    patientCase: { name: 'Rekha M.', age: 40, city: 'Allahabad', story: '3 saalon mein 15 kg weight badh gaya tha PCOS aur thyroid se. 8 mahine ki homeopathic treatment se 8 kg weight loss hua aur hormonal parameters bhi improve hue.' },
    faqs: [
      { question: 'Kya homeopathy weight loss ki guarantee deta hai?', answer: 'Nahi, koi guaranteed claim nahi kiya jaata. Homeopathy metabolic aur hormonal factors treat karta hai jo weight management mein helpful hai. Diet aur exercise bhi zaruri hain.' },
    ],
    relatedDiseases: ['pcos-thyroid-homeopathy-treatment', 'diabetes-support-homeopathy-treatment'],
    keywords: ['weight loss homeopathy allahabad', 'obesity treatment natural', 'wajan kam karne ka ilaj'],
  },
  {
    slug: 'urinary-problems-homeopathy-treatment',
    name: 'Urinary Problems (UTI, Incontinence)',
    nameHindi: 'मूत्र संबंधी समस्याएं',
    category: 'urinary',
    metaTitle: 'Urinary Problems UTI Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Recurrent UTI, burning urination, urinary incontinence ka permanent homeopathic treatment. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Mutra Rog ka Permanent Ilaaj – Homeopathy se',
    heroSubtitle: 'UTI, Burning Urination, Incontinence, Prostate Issues – Allahabad',
    introduction: 'Urinary problems jaise recurrent UTI, burning micturition, incontinence bahut discomfort cause karti hain. Repeated antibiotics se antibiotic resistance ho sakti hai. Homeopathy immunity build karta hai aur recurrence prevent karta hai.',
    symptoms: ['Burning urination', 'Frequent urge to urinate', 'Incomplete bladder emptying', 'Blood in urine', 'Lower abdominal pain', 'Bedwetting (children)'],
    causes: ['Bacterial infections (E. coli)', 'Weak immune system', 'Hormonal changes (menopause)', 'Structural issues', 'Poor hygiene', 'Diabetes (sugar in urine)'],
    homeopathyHelps: 'Homeopathy UTI mein immune response strengthen karta hai, urinary tract healing promote karta hai, aur recurrence significantly reduce karta hai.',
    treatmentApproach: 'Cantharis, Apis Mel, Berberis, Staphysagria, Pulsatilla UTI type ke basis pe indicated hain. Acute UTI mein quick relief milti hai.',
    patientCase: { name: 'Sunita P.', age: 45, city: 'Allahabad', story: 'Mahine mein ek ya do baar UTI ho jaati thi. Antibiotics se temporary relief milti thi. 4 mahine ki homeopathic treatment ke baad pichle 8 mahine mein ek bhi UTI nahi hui.' },
    faqs: [
      { question: 'Acute UTI mein homeopathy dena safe hai?', answer: 'Mild-moderate UTI mein haan. High fever ya kidney involvement (pyelonephritis) suspicion mein antibiotic zaruri hai. Dr Adnan Ahmad honest guidance denge.' },
    ],
    relatedDiseases: ['kidney-stone-homeopathy-treatment', 'diabetes-support-homeopathy-treatment'],
    keywords: ['UTI treatment homeopathy allahabad', 'burning urination homeopathy', 'recurrent UTI natural treatment'],
  },
  {
    slug: 'liver-issues-homeopathy-treatment',
    name: 'Liver Issues (Fatty Liver, Hepatitis)',
    nameHindi: 'लिवर की समस्याएं',
    category: 'digestive',
    metaTitle: 'Liver Issues Fatty Liver Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Fatty liver, hepatitis, liver detox ke liye homeopathic treatment. Liver enzymes normalize karein naturally. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Liver ki Sehat – Homeopathy se Natural Healing',
    heroSubtitle: 'Fatty Liver, Elevated Enzymes, Hepatitis Support – Allahabad',
    introduction: 'Fatty liver aaj ek epidemic ban gaya hai – junk food aur sedentary lifestyle ki wajah se. Homeopathy liver cells ki healing mein support karta hai, enzymes normalize karta hai, aur liver function improve karta hai.',
    symptoms: ['Fatigue aur weakness', 'RUQ pain (right upper abdomen)', 'Elevated liver enzymes (SGOT/SGPT)', 'Jaundice (yellow skin/eyes)', 'Bloating', 'Poor appetite'],
    causes: ['Obesity aur poor diet', 'Alcohol consumption', 'Viral hepatitis', 'Medications', 'Diabetes aur metabolic syndrome', 'Autoimmune hepatitis'],
    homeopathyHelps: 'Homeopathy liver cells ko regenerate karne mein support karta hai, inflammation reduce karta hai, bile flow improve karta hai, aur liver metabolism normalize karta hai.',
    treatmentApproach: 'Chelidonium, Carduus Marianus, Lycopodium, Phosphorus, Natrum Sulph liver conditions mein frequently indicated hain. Diet modification essential hai.',
    patientCase: { name: 'Anil V.', age: 48, city: 'Prayagraj', story: 'SGPT 180 tha (normal <40). 4 mahine ki homeopathic treatment aur diet change ke baad SGPT 52 pe aa gaya. Fatty liver grade 2 se grade 1 ho gayi ultrasound pe.' },
    faqs: [
      { question: 'Kya homeopathy liver cirrhosis mein help karta hai?', answer: 'Early cirrhosis mein progression slow karne mein homeopathy helpful ho sakta hai. Advanced cirrhosis mein specialist care primary hai, homeopathy complementary role mein.' },
    ],
    relatedDiseases: ['digestive-issues-homeopathy-treatment', 'diabetes-support-homeopathy-treatment'],
    keywords: ['fatty liver treatment homeopathy allahabad', 'liver enzymes kam karna', 'hepatitis natural treatment'],
  },
  {
    slug: 'sinus-homeopathy-treatment',
    name: 'Sinusitis',
    nameHindi: 'साइनस',
    category: 'respiratory',
    metaTitle: 'Sinusitis Sinus Treatment Homeopathy | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Chronic sinusitis, sinus headache, nasal polyps ka permanent homeopathic treatment. Surgery avoid karein. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Sinus ka Permanent Ilaaj – Homeopathy se Bina Surgery',
    heroSubtitle: 'Chronic Sinusitis, Nasal Polyps, Sinus Headache – Allahabad',
    introduction: 'Chronic sinusitis kaafi debilitating condition hai – constant blockage, headache, aur pressure. Repeated antibiotics aur surgery ka chakkar. Homeopathy sinus inflammation ko chronically treat karta hai aur nasal polyps ko bhi reduce kar sakta hai.',
    symptoms: ['Nasal congestion aur discharge', 'Sinus headache/facial pressure', 'Post-nasal drip', 'Loss of smell', 'Recurrent sneezing', 'Morning nose block'],
    causes: ['Allergies', 'Deviated nasal septum', 'Repeated respiratory infections', 'Nasal polyps', 'Environmental irritants'],
    homeopathyHelps: 'Homeopathy sinus mucosa ki inflammation reduce karta hai, polyps ko shrink karne mein help karta hai, allergic response normalize karta hai, aur immune system strengthen karta hai.',
    treatmentApproach: 'Kali Bich, Pulsatilla, Sticta, Lemna Minor, Calcarea Sulph commonly indicated hain. 3-6 mahine ki treatment mein significant improvement aata hai.',
    patientCase: { name: 'Rahul A.', age: 33, city: 'Allahabad', story: '6 saalon se chronic sinusitis. Doctor ne surgery recommend ki thi. 5 mahine ki homeopathic treatment ke baad 80% better hoon aur surgery avoid ho gayi.' },
    faqs: [
      { question: 'Kya nasal polyps homeopathy se theek ho sakte hain?', answer: 'Chhote polyps mein homeopathy se significant reduction possible hai. Bade polyps mein partial improvement aur surgery avoid ho sakti hai.' },
    ],
    relatedDiseases: ['asthma-allergy-homeopathy-treatment', 'migraine-headache-homeopathy-treatment'],
    keywords: ['sinusitis treatment homeopathy allahabad', 'sinus headache ka ilaj', 'nasal polyps homeopathy'],
  },
  {
    slug: 'child-diseases-homeopathy-treatment',
    name: 'Child Diseases (Paediatric)',
    nameHindi: 'बच्चों के रोग',
    category: 'paediatric',
    metaTitle: 'Child Diseases Paediatric Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Bacchon ki recurrent infections, tonsils, adenoids, bedwetting, ADHD ka safe homeopathic treatment. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Bacchon ke Rog – Homeopathy se Safe aur Effective Treatment',
    heroSubtitle: 'Recurrent Infections, Tonsils, Adenoids, ADHD, Bedwetting – Allahabad',
    introduction: 'Bacchon mein homeopathy bahut safe aur effective hai. Repeated antibiotics se gut health damage hoti hai aur immunity weak padti hai. Homeopathy child ke immune system ko strengthen karta hai aur recurring problems ko permanently treat karta hai.',
    symptoms: ['Recurrent throat infections/tonsillitis', 'Frequent colds', 'Adenoid hypertrophy (snoring)', 'Bedwetting (enuresis)', 'ADHD/hyperactivity', 'Poor appetite/growth', 'Ear infections'],
    causes: ['Weak immune system', 'Nutritional deficiencies', 'Allergies', 'Genetic factors', 'Environmental factors'],
    homeopathyHelps: 'Homeopathy bacche ki immunity build karta hai, adenoids/tonsils shrink karta hai surgery avoid karke, bedwetting treat karta hai, aur ADHD mein behavioral improvement deta hai.',
    treatmentApproach: 'Constitutional treatment from detailed case-taking. Baryta Carb, Calcarea Carb, Sulphur, Tuberculinum, Medorrhinum commonly indicated. 3-6 mahine ki treatment.',
    patientCase: { name: 'Rohit (9 yrs)', age: 9, city: 'Allahabad', story: 'Sal mein 6-7 baar throat infection aur tonsil swelling. Doctor ne surgery bol di. 5 mahine ki homeopathic treatment ke baad pichle ek saal mein ek bhi infection nahi hui. Surgery avoid ho gayi.' },
    faqs: [
      { question: 'Kya newborn ko bhi homeopathy de sakte hain?', answer: 'Haan, homeopathy newborns ke liye safe hai. Colic, jaundice, skin rash jaisi common newborn conditions mein effective hai.' },
      { question: 'ADHD mein homeopathy kaam karta hai?', answer: 'Homeopathy ADHD ke symptoms (hyperactivity, attention issues) mein improvement deta hai. Behavior therapy ke saath combined treatment best results deta hai.' },
    ],
    relatedDiseases: ['asthma-allergy-homeopathy-treatment', 'sinus-homeopathy-treatment'],
    keywords: ['child disease homeopathy allahabad', 'bacchon ka ilaj homeopathy', 'tonsil treatment without surgery', 'paediatric homeopathy prayagraj'],
  },
  {
    slug: 'sexual-health-homeopathy-treatment',
    name: 'Sexual Health Issues',
    nameHindi: 'यौन स्वास्थ्य समस्याएं',
    category: 'sexual',
    metaTitle: 'Sexual Health Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Sexual weakness, ED, premature ejaculation, low libido ka discreet aur effective homeopathic treatment. Dr Adnan Ahmad Allahabad. Confidential consultation.',
    heroTitle: 'Youn Kamzori ka Ilaaj – Homeopathy se Confidential Treatment',
    heroSubtitle: 'Sexual Weakness, ED, Premature Ejaculation – Allahabad',
    introduction: 'Sexual health issues bahut common hain lekin log sharm ki wajah se doctor se nahi milte. Homeopathy ek confidential, safe aur effective treatment provide karta hai bina kisi side effects ke. Yeh physical aur emotional dono aspects ko address karta hai.',
    symptoms: ['Erectile dysfunction', 'Premature ejaculation', 'Low libido', 'Weakness aur fatigue after intercourse', 'Performance anxiety', 'Nightfall (spermatorrhoea)'],
    causes: ['Hormonal imbalance (low testosterone)', 'Stress aur anxiety', 'Diabetes aur cardiovascular issues', 'Performance anxiety', 'Relationship issues', 'Lifestyle factors'],
    homeopathyHelps: 'Homeopathy underlying physical causes (hormonal, vascular) aur psychological factors (anxiety, confidence) dono treat karta hai. Iska koi addictive property nahi hai unlike many conventional treatments.',
    treatmentApproach: 'Agnus Castus, Lycopodium, Selenium, Nuphar Lutea, Phosphoric Acid jaisi medicines commonly indicated hain. Complete confidentiality maintained hoti hai. Online consultation available hai.',
    patientCase: { name: 'Anonymous (Allahabad)', age: 35, city: 'Allahabad', story: 'ED aur performance anxiety se kaafi stress mein tha. 4 mahine ki homeopathic treatment ke baad significantly better feel kar raha hoon. Confidence wapas aa gayi hai.' },
    faqs: [
      { question: 'Kya consultation confidential hai?', answer: 'Bilkul. Poori confidentiality rakhi jaati hai. Online consultation mein naam bhi optional hai.' },
      { question: 'Side effects toh nahi hote?', answer: 'Homeopathic medicines ke koi side effects nahi hote. Yeh completely safe hain.' },
    ],
    relatedDiseases: ['depression-anxiety-homeopathy-treatment', 'diabetes-support-homeopathy-treatment'],
    keywords: ['sexual weakness treatment homeopathy allahabad', 'ED treatment natural', 'premature ejaculation homeopathy', 'youn kamzori ka ilaj'],
  },
  {
    slug: 'fissure-fistula-homeopathy-treatment',
    name: 'Fissure & Fistula',
    nameHindi: 'फिशर और फिस्टुला',
    category: 'digestive',
    metaTitle: 'Fissure Fistula Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Anal fissure aur fistula ka treatment bina surgery ke homeopathy se. Dr Adnan Ahmad Allahabad ka permanent solution.',
    heroTitle: 'Fissure aur Fistula ka Ilaaj Bina Surgery – Homeopathy se',
    heroSubtitle: 'Anal Fissure, Fistula-in-Ano – Non-Surgical Treatment – Allahabad',
    introduction: 'Anal fissure aur fistula bahut painful conditions hain. Surgery mein recurrence ka risk hota hai. Homeopathy fissure heal karta hai, fistula tract ko treat karta hai, aur underlying constipation/infection address karta hai.',
    symptoms: ['Stool ke waqt cutting pain', 'Bright red bleeding', 'Discharge from fistula opening', 'Skin tags around anus', 'Chronic constipation association'],
    causes: ['Chronic constipation', 'Crohn\'s disease', 'Anal infections', 'Previous surgery/trauma', 'Poor diet'],
    homeopathyHelps: 'Homeopathy fissure mein tissue healing promote karta hai, pain relief deta hai, aur fistula tract ko dry karne mein help karta hai – surgery avoid hoti hai many cases mein.',
    treatmentApproach: 'Ratanhia, Nitric Acid, Silicea, Thuja, Calcarea Sulph fissure/fistula mein indicated hain. Treatment 3-6 mahine chalta hai.',
    patientCase: { name: 'Dinesh K.', age: 42, city: 'Prayagraj', story: '2 saal se fissure tha aur doctor surgery bol rahe the. 4 mahine ki homeopathic treatment ke baad fissure completely heal ho gaya.' },
    faqs: [
      { question: 'Fistula ki surgery avoid ho sakti hai?', answer: 'Low fistulas mein homeopathy se treatment possible hai. High fistulas mein surgical intervention usually needed hai. Dr Adnan Ahmad case evaluation karenge.' },
    ],
    relatedDiseases: ['piles-treatment-homeopathy-allahabad', 'digestive-issues-homeopathy-treatment'],
    keywords: ['fissure treatment homeopathy allahabad', 'fistula bina surgery', 'anal fissure ka ilaj'],
  },
  {
    slug: 'recurring-fever-homeopathy-treatment',
    name: 'Recurring Fever',
    nameHindi: 'बार-बार बुखार',
    category: 'general',
    metaTitle: 'Recurring Fever Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Bār-bār aane wala bukhar, typhoid, viral fever ka homeopathic treatment. Immune system strengthen karein. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Bar Bar Aane Wale Bukhar Ka Permanent Ilaaj – Homeopathy se',
    heroSubtitle: 'Chronic Fever, Typhoid Relapse, Viral Fever – Immune Boost – Allahabad',
    introduction: 'Baar-baar aane wala bukhar weak immunity ka sign hai. Antibiotics har baar dene se antibiotic resistance hoti hai. Homeopathy immunity fundamentally strengthen karta hai jo recurrent fevers prevent karta hai.',
    symptoms: ['Monthly ya fortnightly fevers', 'Evening temperature rise', 'Weakness with fever', 'Night sweats', 'Post-fever fatigue lasting weeks'],
    causes: ['Weak immunity', 'Incomplete treatment of previous infections', 'Malaria relapse', 'TB', 'Viral persistence', 'Nutritional deficiency'],
    homeopathyHelps: 'Homeopathy immune system ki competence restore karta hai. Chronic recurring fevers mein deep constitutional treatment se long-term relief milti hai.',
    treatmentApproach: 'China, Arsenicum, Pyrogenium, Baptisia, Gelsemium fever type aur pattern ke basis pe indicated hain.',
    patientCase: { name: 'Meera A.', age: 14, city: 'Allahabad', story: 'Har mahine fever aata tha 2 saalon se. 5 mahine ki homeopathic treatment ke baad pichle 10 mahine se fever nahi aaya.' },
    faqs: [
      { question: 'High fever mein kya karein?', answer: '104°F se upar fever mein doctor se zaroor milein. Homeopathy supportive treatment de sakta hai lekin high fever mein professional evaluation zaruri hai.' },
    ],
    relatedDiseases: ['child-diseases-homeopathy-treatment', 'asthma-allergy-homeopathy-treatment'],
    keywords: ['recurring fever treatment homeopathy', 'baar baar bukhar ka ilaj', 'chronic fever homeopathy allahabad'],
  },
  {
    slug: 'alopecia-areata-homeopathy-treatment',
    name: 'Alopecia Areata',
    nameHindi: 'गंजापन (एलोपेसिया)',
    category: 'hair',
    metaTitle: 'Alopecia Areata Homeopathy Treatment | Dr Adnan Ahmad Allahabad',
    metaDescription: 'Alopecia areata (round bald patches) ka homeopathic treatment. Hair regrowth possible hai. Dr Adnan Ahmad Allahabad.',
    heroTitle: 'Alopecia Areata – Round Bald Patches Ka Ilaaj – Homeopathy se',
    heroSubtitle: 'Patchy Hair Loss, Alopecia Totalis – Regrowth Treatment – Allahabad',
    introduction: 'Alopecia areata mein suddenly round bald patches ho jaate hain. Yeh autoimmune condition hai. Homeopathy immune dysregulation ko correct karta hai aur hair regrowth stimulate karta hai.',
    symptoms: ['Circular bald patches on scalp', 'Eyebrow/beard loss', 'Complete scalp hair loss (totalis)', 'Nail pitting associated', 'Emotional distress'],
    causes: ['Autoimmune condition', 'Stress (trigger)', 'Genetic predisposition', 'Thyroid association', 'Vitamin deficiencies'],
    homeopathyHelps: 'Homeopathy immune modulation karta hai, hair follicles reactivate karta hai, aur stress-related triggers address karta hai. Many cases mein complete or partial regrowth possible hai.',
    treatmentApproach: 'Phosphorus, Fluoricum Acid, Calcarea Carb, Vinca Minor, Thuja commonly indicated hain. 6-12 mahine ki treatment.',
    patientCase: { name: 'Shweta R.', age: 22, city: 'Prayagraj', story: 'Scalp pe 5 bade bald patches ho gaye the. 7 mahine ki homeopathic treatment ke baad 4 patches mein complete regrowth aayi.' },
    faqs: [
      { question: 'Alopecia totalis mein bhi regrowth possible hai?', answer: 'Totalis mein challenging hai lekin partial regrowth possible hai. Individual response vary karta hai.' },
    ],
    relatedDiseases: ['hair-fall-homeopathy-treatment-allahabad', 'pcos-thyroid-homeopathy-treatment'],
    keywords: ['alopecia areata treatment homeopathy allahabad', 'bald patches treatment', 'hair regrowth homeopathy'],
  },
];

export function getDiseaseBySlug(slug: string): DiseaseData | undefined {
  return diseases.find((d) => d.slug === slug);
}

export function getDiseasesByCategory(category: string): DiseaseData[] {
  return diseases.filter((d) => d.category === category);
}

export function getAllSlugs(): string[] {
  return diseases.map((d) => d.slug);
}

export function getRelatedDiseases(slugs: string[]): DiseaseData[] {
  return diseases.filter((d) => slugs.includes(d.slug)).slice(0, 4);
}
