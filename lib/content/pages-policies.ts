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
    metaDescription: 'This website provides general health information, not diagnosis or treatment. Read how to use it safely.',
    primaryKeyword: 'medical disclaimer',
    clusterId: 'CL-TRUST-01',
    summary: 'Information on this website is general education. It is not a diagnosis, not personal medical advice, and not a substitute for seeing a qualified doctor in person.',
    sections: [
      {
        heading: 'Please read',
        blocks: [
          { type: 'ul', items: [
            'Content here is for general information only and may not apply to your situation.',
            'Do not start, stop or change any prescribed medicine based on this website.',
            'Homeopathy is not a substitute for emergency care or for proven treatment of serious illness.',
            'Results differ between people. No outcome is promised or guaranteed.',
            'In an emergency call 112 or go to the nearest hospital.',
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
    metaDescription: 'How German Homoeopathic Clinic writes, sources, reviews and updates the health information on this website.',
    primaryKeyword: 'editorial policy',
    clusterId: 'CL-TRUST-01',
    summary: 'Every health page is written in plain language, based on reputable sources cited on the page, reviewed by a qualified clinician before publication, and reviewed again on a schedule.',
    sections: [
      {
        heading: 'How we write',
        blocks: [
          { type: 'ul', items: [
            'Each page answers one clear patient question.',
            'We cite government health agencies, recognised medical institutions and peer-reviewed research near the claims they support.',
            'We say clearly when evidence is limited or absent, including for homeopathy.',
            'We never publish invented testimonials, ratings, case histories or credentials.',
            'AI tools may help with drafts and translations. A person checks every page, and AI never approves medical content.',
          ] },
        ],
      },
      {
        heading: 'Review and updates',
        blocks: [
          { type: 'p', text: 'Health pages show who wrote them, who medically reviewed them and when. Pages without a completed medical review are not published. Each page has a next-review date.' },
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
    metaDescription: 'How health content on this website is medically reviewed before it is published.',
    primaryKeyword: 'medical review policy',
    clusterId: 'CL-TRUST-01',
    summary: 'A registered doctor checks every health page for accuracy, safety warnings and honest claims before it goes live. The reviewer\'s name and review date are shown on the page.',
    sections: [
      {
        heading: 'What the reviewer checks',
        blocks: [
          { type: 'ul', items: [
            'Facts match the cited sources.',
            'No cure, guarantee or "no side effects" claims.',
            'Red-flag symptoms and when to seek urgent care are included where relevant.',
            'Readers are told not to stop prescribed medicine.',
            'Hindi and Hinglish versions carry the same safety meaning as English.',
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
    metaDescription: 'How to report an error on this website and how we correct it.',
    primaryKeyword: 'corrections policy',
    clusterId: 'CL-TRUST-01',
    summary: 'If you find an error, tell us through the contact page. We check it, correct the page if needed and update the "last updated" date.',
    sections: [
      {
        heading: 'Report an error',
        blocks: [
          { type: 'p', text: 'Use the contact page and include the page address and what you think is wrong. Safety-related errors are prioritised.' },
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
    metaDescription: 'Which sources we use for health information and how we cite them.',
    primaryKeyword: 'sources policy',
    clusterId: 'CL-TRUST-01',
    summary: 'We prefer government health agencies, recognised medical institutions, systematic reviews and peer-reviewed studies. Every source is linked and dated.',
    sections: [
      {
        heading: 'Preferred sources',
        blocks: [
          { type: 'ol', items: [
            'Government and public-health agencies (for example Ministry of Health and Family Welfare, NHS, NIH).',
            'Regulators (for example National Commission for Homoeopathy).',
            'Systematic reviews and evidence summaries.',
            'Peer-reviewed clinical studies.',
          ] },
          { type: 'p', text: 'We do not cite marketing material, testimonials or unsourced websites as evidence.' },
        ],
      },
    ],
    sources: [SRC.nch, SRC.nhs],
    related: ['policies/editorial-policy'],
  },
];
