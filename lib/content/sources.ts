import type { Source } from '@/lib/content/types';

/** Shared, link-checked sources (HTTP 200 or catalogue record on the access date). */
const A = '2026-12-10';

export const SRC = {
  nhs: { title: 'Homeopathy', publisher: 'NHS (UK National Health Service)', url: 'https://www.nhs.uk/conditions/homeopathy/', accessed: A },
  nccih: { title: 'Homeopathy: What You Need To Know', publisher: 'U.S. National Center for Complementary and Integrative Health (NIH)', url: 'https://www.nccih.nih.gov/health/homeopathy', accessed: A },
  nhmrc: {
    title: 'NHMRC Information Paper: Evidence on the effectiveness of homeopathy for treating health conditions (2015)',
    publisher: 'National Health and Medical Research Council, Australia (catalogue record, National Library of Australia)',
    url: 'https://nla.gov.au/nla.obj-788185806/view',
    accessed: A,
  },
  nch: { title: 'National Commission for Homoeopathy', publisher: 'Government of India (statutory regulator)', url: 'https://nch.org.in/', accessed: A },
  ayush: { title: 'Ministry of Ayush', publisher: 'Government of India', url: 'https://ayush.gov.in/', accessed: A },
  telemed: { title: 'Telemedicine Practice Guidelines (2020)', publisher: 'Ministry of Health and Family Welfare, Government of India', url: 'https://www.mohfw.gov.in/pdf/Telemedicine.pdf', accessed: A },
  nhsAE: { title: 'When to go to A&E', publisher: 'NHS', url: 'https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-go-to-ae/', accessed: A },
  nhsStroke: { title: 'Stroke – symptoms (FAST)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/stroke/symptoms/', accessed: A },
  nhsHeart: { title: 'Heart attack – symptoms', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/heart-attack/symptoms/', accessed: A },
  medlineCheckup: { title: 'Health Checkup', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/healthcheckup.html', accessed: A },
  medlineEvaluate: { title: 'Evaluating Health Information', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/evaluatinghealthinformation.html', accessed: A },
  medlineTalk: { title: 'Talking With Your Doctor', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/talkingwithyourdoctor.html', accessed: A },
  nccihScience: { title: 'Know the Science: How to make sense of health research', publisher: 'U.S. National Center for Complementary and Integrative Health (NIH)', url: 'https://www.nccih.nih.gov/health/know-science', accessed: A },
  cochranePlacebo: { title: 'Placebo interventions for all clinical conditions (Cochrane review)', publisher: 'Cochrane', url: 'https://www.cochrane.org/CD003974/placebo-interventions-for-all-clinical-conditions', accessed: A },
  nhsTrials: { title: 'Clinical trials', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/clinical-trials/', accessed: A },
  teleManas: { title: 'Tele MANAS – National Tele Mental Health Programme', publisher: 'Ministry of Health and Family Welfare, Government of India', url: 'https://telemanas.mohfw.gov.in/home', accessed: A },
} satisfies Record<string, Source>;

/** NHS condition pages (HTTP 200 on the access date). */
export const nhsPage = (path: string, title: string): Source => ({ title, publisher: 'NHS', url: `https://www.nhs.uk/${path}/`, accessed: A });
