import type { ContentPage } from '@/lib/content/types';
import { SRC } from '@/lib/content/sources';

/**
 * Trust and policy pages. Non-clinical; describe how this website is written and reviewed.
 * Published because they make no medical or credential claims. The clinic owner should
 * still read and confirm them (FACT_VERIFICATION_CHECKLIST.md).
 */

const COMMON = {
  route: 'policies' as const,
  language: 'en' as const,
  type: 'policy' as const,
  pillar: 'trust' as const,
  status: 'published' as const,
  indexable: true,
  author: 'German Homoeopathic Clinic',
  medicalReviewer: '',
  reviewedOn: '',
  publishedOn: '2026-12-10',
  updatedOn: '2026-12-10',
  nextReviewDue: '2027-06-10',
  intent: 'Trust',
  funnelStage: 'Doctor/clinic selection',
  secondaryKeywords: [],
  cta: 'contact' as const,
};

export const policyPages: ContentPage[] = [
  {
    ...COMMON,
    id: 'POL-001',
    slug: 'medical-disclaimer',
    title: 'Medical Disclaimer',
    h1: 'Medical Disclaimer',
    metaDescription: 'This website gives general health facts. It does not tell you what illness you have or how to treat it. Read how to use it safely.',
    primaryKeyword: 'medical disclaimer',
    clusterId: 'CL-TRUST-01',
    summary: 'This website is for learning only. It does not tell you what illness you have. It is not advice made for you. It cannot take the place of seeing a doctor in person.',
    sections: [
      {
        heading: 'Please read this',
        blocks: [
          { type: 'ul', items: [
            'This website is for general learning. It may not fit your case.',
            'Do not start, stop or change any medicine your doctor gave you because of this website.',
            'Homeopathy cannot take the place of emergency care, or of proven treatment for serious illness.',
            'Results are different for each person. We do not promise any result.',
            'In an emergency, call 112 or go to the nearest hospital.',
          ] },
        ],
      },
    ],
    sources: [SRC.nhsAE],
    related: ['policies/editorial-policy', 'guides/when-to-seek-urgent-medical-care'],
  },
  {
    ...COMMON,
    id: 'POL-002',
    slug: 'editorial-policy',
    title: 'Editorial Policy',
    h1: 'Editorial Policy',
    metaDescription: 'How German Homoeopathic Clinic writes, checks and updates the health facts on this website.',
    primaryKeyword: 'editorial policy',
    clusterId: 'CL-TRUST-01',
    summary: 'Every health page uses simple words. It is based on trusted sources, which we list on the page. A doctor checks it before it goes live, and checks it again later.',
    sections: [
      {
        heading: 'How we write',
        blocks: [
          { type: 'ul', items: [
            'Each page answers one clear question from patients.',
            'We name our sources, like government health websites and checked medical studies, next to the facts they back up.',
            'We say clearly when there is little or no proof, like for homeopathy.',
            'We never post made-up reviews, ratings, patient stories or degrees.',
            'AI tools may help write first drafts and translations. A person checks every page. AI never approves health content.',
          ] },
        ],
      },
      {
        heading: 'Review and updates',
        blocks: [
          { type: 'p', text: 'Health pages show who wrote them, which doctor checked them, and when. Pages a doctor has not checked are not posted. Each page has a date for its next check.' },
        ],
      },
    ],
    sources: [],
    related: ['policies/medical-review-policy', 'policies/corrections-policy', 'policies/sources-policy'],
  },
  {
    ...COMMON,
    id: 'POL-003',
    slug: 'medical-review-policy',
    title: 'Medical Review Policy',
    h1: 'Medical Review Policy',
    metaDescription: 'How a doctor checks the health pages on this website, and how pages that are still waiting for this check are marked.',
    primaryKeyword: 'medical review policy',
    clusterId: 'CL-TRUST-01',
    summary: 'A registered doctor checks every health page. The doctor checks that the facts are right, the safety warnings are there, and nothing is promised falsely. The doctor\'s name and the date are shown on the page. Some guides are published before this check. Those pages say "Medically reviewed by: Pending" and show a notice at the top until the check is done.',
    sections: [
      {
        heading: 'What the reviewer checks',
        blocks: [
          { type: 'ul', items: [
            'The facts match the sources we list.',
            'No promises of a cure, a sure result, or "no side effects".',
            'Danger signs, and when to get help fast, are listed where needed.',
            'Readers are told not to stop medicine their doctor gave them.',
            'Hindi and Hinglish pages give the same safety message as English.',
          ] },
        ],
      },
    ],
    sources: [],
    related: ['policies/editorial-policy'],
  },
  {
    ...COMMON,
    id: 'POL-004',
    slug: 'corrections-policy',
    title: 'Corrections Policy',
    h1: 'Corrections Policy',
    metaDescription: 'How to tell us about a mistake on this website, and how we fix it.',
    primaryKeyword: 'corrections policy',
    clusterId: 'CL-TRUST-01',
    summary: 'If you find a mistake, tell us on the contact page. We check it, fix the page if needed, and change the "last updated" date.',
    sections: [
      {
        heading: 'Tell us about a mistake',
        blocks: [
          { type: 'p', text: 'Use the contact page. Tell us the page address and what you think is wrong. We fix safety mistakes first.' },
        ],
      },
    ],
    sources: [],
    related: ['policies/editorial-policy'],
  },
  {
    ...COMMON,
    id: 'POL-005',
    slug: 'sources-policy',
    title: 'Sources and References Policy',
    h1: 'Sources and References Policy',
    metaDescription: 'Which sources we use for health facts, and how we list them.',
    primaryKeyword: 'sources policy',
    clusterId: 'CL-TRUST-01',
    summary: 'We use government health websites, known medical groups, and checked studies. Every source has a link and a date.',
    sections: [
      {
        heading: 'Preferred sources',
        blocks: [
          { type: 'ol', items: [
            'Government health websites (like India\'s Ministry of Health, the UK\'s NHS and the USA\'s NIH).',
            'Groups that make the rules (like the National Commission for Homoeopathy).',
            'Big reviews that sum up many studies.',
            'Medical studies checked by other experts.',
          ] },
          { type: 'p', text: 'We do not use ads, patient reviews or websites with no sources as proof.' },
        ],
      },
    ],
    sources: [SRC.nch, SRC.nhs],
    related: ['policies/editorial-policy'],
  },
];
