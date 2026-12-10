import { questionPosts, questionPostContent, POST_SEO, DEEP, POST_CLIPS, type Clip } from './blog-questions';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  relatedDiseases: string[];
  metaTitle: string;
  metaDescription: string;
  /** Draft awaiting doctor review: shown only in preview, always noindex */
  draft?: boolean;
  /** Exact Google autocomplete query the post answers */
  query?: string;
  lang?: 'en' | 'hi';
  /** Legal review note (Drugs and Magic Remedies Act) */
  legal?: string;
  faqs?: Array<{ question: string; answer: string }>;
  /** Clips from the clinic's YouTube channel shown in the post */
  clips?: Clip[];
}

const legacyPosts: BlogPost[] = [
  {
    slug: 'kya-homeopathy-effective-hai',
    title: 'Is Homeopathy Effective? A Simple Guide to Evidence and Safety',
    excerpt:
      'Is homeopathy effective? This simple guide explains what homeopathy is, what patients should ask, and why a qualified doctor should guide every treatment plan.',
    category: 'education',
    tags: ['homeopathy basics', 'evidence based', 'science'],
    publishedAt: '2024-01-15',
    metaTitle: 'Is Homeopathy Effective? Simple Guide | Dr Adnan Ahmad Blog',
    metaDescription:
      'Learn how to think about homeopathy, evidence, safety, and medical guidance before choosing a homeopathy consultation in India.',
    relatedDiseases: ['hair-fall-homeopathy-treatment-allahabad', 'piles-treatment-homeopathy-allahabad'],
    content: `# Kya Homeopathy Effective Hai?

Homeopathy ke baare mein bahut saare myths aur misconceptions hain. Kuch log isko "just placebo" kehte hain jabke millions of patients worldwide isse benefit lete hain. Aao hum objectively dekhen.

## Homeopathy Kya Hai?

Homeopathy ek 200+ saal purana medical system hai jo Germany mein Dr Samuel Hahnemann ne develop kiya. Yeh "like cures like" aur "minimum dose" ke principles pe kaam karta hai.

## Scientific Evidence

### WHO ka Position
World Health Organization ne homeopathy ko Traditional Medicine Systems mein include kiya hai aur kuch countries mein integrate care ke hisse ke roop mein recognize kiya hai.

### Research Studies
- Multiple randomized controlled trials mein homeopathy ne positive results dikhaye hain allergies, respiratory conditions, aur rheumatoid arthritis mein.
- Integrative Medicine journals mein peer-reviewed research publish hua hai.

## Practical Reality

Hamari practice mein hum rozana dekhte hain ki:
- Hair fall ke patients jahan 2-3 saal se koi improvement nahi tha, homeopathy se improve hue
- Piles ke patients jo surgery se bachna chahte the, homeopathy se theek hue
- Chronic skin conditions jo steroids se bas suppress ho rahi thi, homeopathy se permanently theek hui

## Conclusion

Homeopathy har condition mein perfect nahi hai aur koi bhi responsible doctor aisa claim nahi karta. Lekin bahut saari conditions mein yeh ek effective, safe aur affordable option hai.

**Dr Adnan Ahmad se consultation ke liye aaj hi call karein.**`,
  },
  {
    slug: 'hair-fall-naturally-best-treatment',
    title: 'How to Stop Hair Fall Naturally: Homeopathy and Doctor Guidance',
    excerpt:
      'Learn common reasons for hair fall, simple daily care tips, and when to speak with a doctor about hair fall treatment in homeopathy.',
    category: 'hair',
    tags: ['hair fall', 'natural treatment', 'homeopathy'],
    publishedAt: '2024-02-01',
    metaTitle: 'Hair Fall Natural Treatment Guide | Dr Adnan Ahmad Blog Allahabad',
    metaDescription:
      'Learn natural hair fall care, food tips, warning signs, and when to seek a homeopathy consultation for hair fall in Allahabad.',
    relatedDiseases: ['hair-fall-homeopathy-treatment-allahabad', 'dandruff-homeopathy-treatment', 'pcos-thyroid-homeopathy-treatment'],
    content: `# Hair Fall Ko Naturally Rokne Ke Best Tarike

Rozana 50-100 baal girna normal hai. Lekin jab yeh limit exceed ho, toh action zaruri hai.

## Natural Tips Jo Actually Kaam Karte Hain

### Diet Changes
- **Iron-rich foods**: Spinach, lentils, beans
- **Protein**: Eggs, paneer, dal – hair keratin ke liye
- **Biotin**: Nuts, eggs, sweet potato
- **Vitamin D**: Sunlight exposure, fortified foods

### Scalp Care
- Gentle massage with coconut/castor oil – blood circulation improve karta hai
- Sulfate-free shampoo use karein
- Hot water se bachein – warm ya cool water better hai

### Lifestyle
- Stress management (yoga, meditation) – cortisol levels reduce hote hain
- Regular sleep (7-8 hours) – growth hormone hair growth mein help karta hai
- Smoking chhodein – blood circulation affect karta hai

## Kab Doctor Se Milein?

Incase aapko:
- 100+ baal roz gir rahe hain
- Bald patches aa rahe hain (alopecia areata)
- Hairline rapidly recede ho rahi hai
- Hair fall ke saath weight gain/loss, fatigue, irregular periods

Toh homeopathic consultation zaruri hai. Underlying causes treat karni padenge.

## Homeopathic Approach

Dr Adnan Ahmad detailed case-taking karte hain jisme aapka diet, stress, hormonal history, sleep patterns sab analyze kiya jaata hai. Is basis pe individualized medicine di jaati hai jo root cause treat karti hai.

**Call karein ya WhatsApp karein aaj hi.**`,
  },
  {
    slug: 'piles-ka-permanent-solution',
    title: 'Piles Treatment Without Surgery: A Simple Patient Guide',
    excerpt:
      'Learn about piles symptoms, food and lifestyle changes, and when to ask a qualified doctor about piles treatment without surgery.',
    category: 'digestive',
    tags: ['piles', 'bawaseer', 'surgery alternative'],
    publishedAt: '2024-02-15',
    metaTitle: 'Piles Treatment Without Surgery | Dr Adnan Ahmad Blog',
    metaDescription:
      'A simple guide to piles symptoms, daily care, diet, and a safe discussion about homeopathy consultation before choosing treatment.',
    relatedDiseases: ['piles-treatment-homeopathy-allahabad', 'fissure-fistula-homeopathy-treatment', 'digestive-issues-homeopathy-treatment'],
    content: `# Piles Ka Permanent Solution

Bawaseer (Hemorrhoids) ek aise problem hai jisme log aksar embarrassment ki wajah se der se doctor se milte hain. Aur jab milte hain toh doctor surgery recommend karta hai.

## Kya Surgery Zaruri Hai?

Nahi, necessarily nahi. Grade 1 aur Grade 2 piles mein surgery ki zarurat nahi hoti. Grade 3 mein bhi conservative treatment se improvement possible hai.

## Surgery Ki Limitations

- **Recurrence**: Surgery sirf physical mass remove karti hai. Underlying constipation aur weak veins treat nahi hoti. Isliye bahut patients mein piles wapas aati hain.
- **Recovery time**: Operation ke baad weeks ki recovery chahiye.
- **Cost**: Surgery expensive hai.
- **Complications**: Infection, incontinence (rare) possible complications hain.

## Diet – Most Important Factor

### Kya Khayein:
- High fiber foods: Vegetables, fruits, whole grains
- 8-10 glasses paani roz
- Figs, prunes – natural laxatives

### Kya Avoid Karein:
- Spicy, oily, processed foods
- Alcohol
- Red meat (constipating)
- Tea/coffee excess

## Homeopathic Treatment

Homeopathy piles mein kaafi effective hai:
1. **Bleeding stop** karta hai – 2-4 hafte mein
2. **Swelling reduce** karta hai
3. **Pain relief** deta hai
4. **Constipation treat** karta hai (root cause)
5. **Recurrence prevent** karta hai

## Action Plan

1. Diet immediately change karein
2. Dr Adnan Ahmad se homeopathic consultation lein
3. Surgery ka decision 3 mahine baad karein (agar needed)

**Contact karein aaj hi – WhatsApp ya Call.**`,
  },
  {
    slug: 'homeopathy-vs-allopathy-difference',
    title: 'Homeopathy vs Allopathy: How Patients Can Choose Safely',
    excerpt:
      'Homeopathy aur allopathy dono ke apne fayde aur limitations hain. Smart patient woh hai jo jaanta ho ki kab kya use karna hai. Complete comparison guide.',
    category: 'education',
    tags: ['homeopathy vs allopathy', 'treatment choice', 'comparison'],
    publishedAt: '2024-03-01',
    metaTitle: 'Homeopathy vs Allopathy Difference | Dr Adnan Ahmad Blog',
    metaDescription:
      'Homeopathy aur allopathy mein kya farak hai? Kab homeopathy better hai aur kab allopathy? Honest comparison from Dr Adnan Ahmad.',
    relatedDiseases: ['skin-disease-eczema-psoriasis-homeopathy-treatment', 'asthma-allergy-homeopathy-treatment'],
    content: `# Homeopathy vs Allopathy – Honest Comparison

Main ek homeopathic doctor hoon aur mera manna hai ki dono systems ki apni jagah hai. Yeh comparison completely unbiased hai.

## Allopathy Kab Better Hai?

- **Emergencies**: Heart attack, stroke, severe infections, fractures
- **Acute severe conditions**: Bacterial pneumonia, sepsis
- **Surgical conditions**: Appendicitis, major trauma
- **Hormone replacement**: Type 1 diabetes (insulin)
- **Cancer treatment**: Chemotherapy, radiation (primary treatment)

## Homeopathy Kab Better Hai?

- **Chronic conditions**: Allergies, asthma, eczema, IBS
- **Recurrent problems**: Frequent UTIs, tonsillitis, headaches
- **Autoimmune**: RA, psoriasis, thyroiditis
- **Mental-emotional**: Anxiety, mild-moderate depression
- **Side effect issues**: When allopathic side effects are intolerable
- **Preventive care**: Building immunity

## The Integrative Approach

Best results tab aate hain jab dono systems milke use kiye jayein:
- Homeopathy chronic condition manage kare
- Allopathy acute emergencies handle kare
- Regular monitoring ho

## My Practice Philosophy

Main kabhi allopathic medicines suddenly band karne ki advice nahi deta. Gradual transition ke saath, monitoring ke saath – patient ki safety sabse pehle.

**Questions hain? Call ya WhatsApp karein.**`,
  },
  {
    slug: 'pcos-natural-treatment-guide',
    title: 'PCOS Natural Treatment: Homeopathy, Lifestyle, and Medical Care',
    excerpt:
      'PCOS (Polycystic Ovary Syndrome) se lakhs of women suffer karti hain. Lifetime hormonal pills ka alternative kya hai? Homeopathy mein PCOS ke encouraging results hain.',
    category: 'womens-health',
    tags: ['PCOS', 'PCOD', 'womens health', 'hormonal balance'],
    publishedAt: '2024-03-15',
    metaTitle: 'PCOS Natural Treatment Homeopathy | Dr Adnan Ahmad Blog',
    metaDescription:
      'PCOS mein homeopathy ki effectiveness. Periods regular karna, cysts reduce karna, fertility improve karna – real cases aur homeopathic approach.',
    relatedDiseases: ['pcos-thyroid-homeopathy-treatment', 'hair-fall-homeopathy-treatment-allahabad', 'weight-management-homeopathy-treatment'],
    content: `# PCOS Ka Natural Treatment – Homeopathy Se Ummeed

PCOS India mein 1 in 5 women ko affect karta hai. Mainstream treatment mein oral contraceptive pills aur Metformin diya jaata hai – jo symptoms control karte hain lekin cure nahi karte.

## PCOS Mein Kya Hota Hai?

- Ovaries mein multiple small cysts develop hoti hain
- Hormonal imbalance: High androgens, disturbed estrogen-progesterone ratio
- Insulin resistance bahut common hai
- Result: Irregular periods, weight gain, hair fall, infertility

## Conventional Treatment Ki Limitations

- Pills sirf periods regulate karti hain – cysts treat nahi hoti
- Band karne pe problem wapas aati hai
- Side effects: Weight gain, mood swings, reduced libido
- Long-term use ki zarurat

## Homeopathic Approach

Homeopathy PCOS mein:
1. Hormonal axis (HPO axis) ko normalize karta hai
2. Insulin sensitivity improve karta hai
3. Ovarian cysts reduce karne mein help karta hai
4. Menstrual cycle restore karta hai
5. Associated symptoms (hair fall, acne) treat karta hai

## Lifestyle Changes (Essential!)

Homeopathy ke saath yeh changes zaruri hain:
- **Diet**: Low glycemic index foods, avoid refined sugar
- **Exercise**: Moderate exercise 30-45 min daily – insulin resistance reduce hoti hai
- **Sleep**: 7-8 hours
- **Stress management**: Yoga, meditation

## Real Results

Hamare patients mein:
- 3-4 mahine mein periods regular hone lagte hain many cases mein
- 6 mahine mein cyst size reduce hoti hai
- Weight gradually normalize hoti hai
- Natural pregnancy achieve hui hai many patients ne

Results individual vary karte hain – koi guarantee nahi di jaati.

**PCOS se pareshan hain? Dr Adnan Ahmad se consultation lein.**`,
  },
  {
    slug: 'homeopathy-myths-facts',
    title: '5 Common Homeopathy Myths: Simple Facts for Patients',
    excerpt:
      'Homeopathy ke baare mein bahut galat fahmiyaan hain – ek ki medicines sirf sweet pills hain, ya treatment bahut slow hai. Sach kya hai? Dr Adnan Ahmad ne detail mein samjhaya.',
    category: 'education',
    tags: ['homeopathy myths', 'facts', 'education'],
    publishedAt: '2024-04-01',
    metaTitle: '5 Myths About Homeopathy – Truth | Dr Adnan Ahmad Blog',
    metaDescription:
      'Homeopathy ke baare mein 5 bade myths aur unka sach. Dr Adnan Ahmad ne detail mein explain kiya hai kya sach hai aur kya galat.',
    relatedDiseases: [],
    content: `# 5 Bade Myths About Homeopathy

## Myth 1: Homeopathy Sirf Placebo Hai

**Sach**: Yeh agar sach hota toh bacchon aur animals mein kaam nahi karta – jo placebo effect nahi samajhte. Bahut controlled studies mein homeopathy ne placebo se better results dikhaye hain. Meri 15 saal ki practice mein maine thousands of patients ko improve hote dekha hai.

## Myth 2: Homeopathy Bahut Slow Hai

**Sach**: Acute conditions (UTI, fever, migraine attack) mein homeopathy fast act karta hai – hours ya days mein. Chronic conditions mein time lagta hai kyunki root cause treat ho rahi hoti hai – jo fundamentally different approach hai.

## Myth 3: Homeopathy Mein Sirf "Meethi Goli" Di Jaati Hai

**Sach**: Sugar of milk (lactose) sirf carrier hai. Actual medicinal substance extreme dilution mein hai. Preparation ki process (potentization) ek unique scientific process hai.

## Myth 4: Homeopathy Kisi Bhi Bimari Ko Theek Kar Sakta Hai

**Sach**: Nahi. Homeopathy ki limitations hain:
- Surgical emergencies mein surgery zaruri hai
- Severe infections mein antibiotics zaruri hain
- Broken bones set karne ke liye surgery
- Responsible homeopath kabhi ye claims nahi karta ki hum sab kuch treat kar sakte hain

## Myth 5: Homeopathic Doctor Trained Nahi Hote

**Sach**: India mein BHMS (Bachelor of Homeopathic Medicine and Surgery) ek 5.5 year degree program hai jisme modern medicine (anatomy, physiology, pathology) bhi padhaya jaata hai.

**Koi bhi questions? Call ya WhatsApp karein.**`,
  },
];

/** Drafts render only in development or a private preview deploy (CONTENT_PREVIEW=1). */
const PREVIEW = process.env.NODE_ENV !== 'production' || process.env.CONTENT_PREVIEW === '1';

const draftQuestionPosts: BlogPost[] = questionPosts.map((p) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  content: questionPostContent(p),
  category: p.category,
  tags: [p.query],
  publishedAt: '2026-12-10',
  relatedDiseases: p.related,
  metaTitle: POST_SEO[p.slug]?.[0] ?? p.title,
  metaDescription: POST_SEO[p.slug]?.[1] ?? (p.excerpt.length > 158 ? `${p.excerpt.slice(0, 155).trimEnd()}...` : p.excerpt),
  draft: true,
  query: p.query,
  lang: p.lang ?? 'en',
  legal: p.legal,
  faqs: DEEP[p.slug]?.faqs,
  clips: POST_CLIPS[p.slug],
}));

export const blogPosts: BlogPost[] = [...legacyPosts, ...(PREVIEW ? draftQuestionPosts : [])];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}
