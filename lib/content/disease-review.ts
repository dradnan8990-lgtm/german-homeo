/**
 * Medical review overlay for the legacy disease pages in lib/diseases.ts.
 *
 * None of the legacy pages has a recorded medical review. Until Dr Adnan Ahmad
 * reviews and approves each page (see MEDICAL_REVIEW_CHECKLIST.md):
 *  - pages show an "awaiting medical review" note,
 *  - FAQ structured data is not emitted,
 *  - patient stories are hidden (no evidence or consent on file),
 *  - pages about serious or potentially serious conditions are set to noindex
 *    and removed from the sitemap, because the brief forbids treatment claims for them.
 */
import type { ContentStatus } from '@/lib/content/types';

export interface DiseaseReview {
  status: ContentStatus;
  indexable: boolean;
  /** Plain, claim-free description used for <meta name="description"> */
  metaDescription: string;
  /** Only a real, named, registered doctor who actually reviewed the page. */
  reviewedBy?: string;
  reviewedOn?: string;
  nextReviewDue?: string;
  /** Who wrote the page. Defaults to the clinic's editorial team. */
  author?: string;
  riskNote?: string;
}

const SERIOUS = 'Serious or potentially serious condition: no treatment claims allowed. Noindex until rewritten as education + standard-care + referral guidance and approved by the doctor.';

const base = (name: string): string =>
  `${name}: common signs, causes, danger signs that need a doctor, and what happens when you visit German Homoeopathic Clinic, Prayagraj (Allahabad). Simple, honest facts.`;

export const diseaseReview: Record<string, DiseaseReview> = {
  'hair-fall-homeopathy-treatment-allahabad': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Hair fall') },
  'piles-treatment-homeopathy-allahabad': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Piles (bawasir)') },
  'skin-disease-eczema-psoriasis-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Eczema and psoriasis') },
  'kidney-stone-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Kidney stone (pathri)'), riskNote: SERIOUS },
  'pcos-thyroid-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('PCOS and thyroid'), riskNote: SERIOUS + ' Thyroid disease and infertility are named in the brief.' },
  'dandruff-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Dandruff') },
  'acne-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Acne and pimples') },
  'migraine-headache-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Migraine and headache') },
  'diabetes-support-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Diabetes'), riskNote: SERIOUS },
  'asthma-allergy-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Asthma and allergy'), riskNote: SERIOUS + ' Asthma attacks can be life-threatening.' },
  'joint-pain-arthritis-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Joint pain and arthritis') },
  'digestive-issues-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Gas, acidity and IBS') },
  'depression-anxiety-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Depression and anxiety'), riskNote: SERIOUS + ' Mental health crisis content needs helpline information.' },
  'weight-management-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Weight concerns'), riskNote: 'Obesity is listed in the Schedule of the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 (see seo/COMPLIANCE_REVIEW.md). Noindex until legal and medical review.' },
  'urinary-problems-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Urinary problems') },
  'liver-issues-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Liver health'), riskNote: SERIOUS },
  'sinus-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Sinusitis') },
  'child-diseases-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Common child health problems'), riskNote: SERIOUS + ' Child and newborn danger signs.' },
  'sexual-health-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Sexual health concerns'), riskNote: SERIOUS + ' ED can signal heart disease or diabetes.' },
  'fissure-fistula-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Anal fissure and fistula') },
  'recurring-fever-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: false, metaDescription: base('Recurring fever'), riskNote: SERIOUS + ' Serious infections.' },
  'alopecia-areata-homeopathy-treatment': { status: 'awaiting-medical-review', indexable: true, metaDescription: base('Alopecia areata (patchy hair loss)') },
};

export function getDiseaseReview(slug: string): DiseaseReview {
  return (
    diseaseReview[slug] ?? {
      status: 'awaiting-medical-review',
      indexable: false,
      metaDescription: '',
    }
  );
}
