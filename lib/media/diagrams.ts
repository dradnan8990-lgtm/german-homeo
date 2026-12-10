/**
 * Source, licence and medical-review record for every medical diagram on the site
 * (master brief: "Maintain image source, license and medical-review information").
 * A diagram may be shown while 'awaiting-medical-review', with the on-page note that a doctor is checking it.
 */
export type DiagramId = 'hair' | 'skin' | 'digestive' | 'respiratory' | 'joints' | 'kidney';

export interface DiagramRecord {
  id: DiagramId;
  component: string;
  source: string;
  licence: string;
  createdOn: string;
  reviewStatus: 'awaiting-medical-review' | 'medically-reviewed';
  reviewedBy?: string;
  reviewedOn?: string;
  /** What a reviewer should check */
  reviewNotes: string;
}

const ORIGINAL = 'Original schematic SVG drawn for besthomeopathydoctorinallahabad.com (components/diagrams/MedicalDiagrams.tsx). No third-party artwork copied.';
const OWN = 'Owned by German Homoeopathic Clinic (made for the site). No external licence needed.';

export const diagrams: Record<DiagramId, DiagramRecord> = {
  hair: { id: 'hair', component: 'HairFollicleDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check follicle layers, root (bulb) size and labels for healthy vs miniaturised follicle.' },
  skin: { id: 'skin', component: 'SkinLayersDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check barrier, inflammation and scale build-up for eczema vs psoriasis.' },
  digestive: { id: 'digestive', component: 'DigestiveDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check organ positions (liver on the body’s right, stomach on the left) and labels.' },
  respiratory: { id: 'respiratory', component: 'RespiratoryDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check airway branching and the air-sac inset.' },
  joints: { id: 'joints', component: 'KneeJointDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check cartilage thinning, joint-space narrowing and spurs for osteoarthritis.' },
  kidney: { id: 'kidney', component: 'KidneyDiagram', source: ORIGINAL, licence: OWN, createdOn: '2026-12-11', reviewStatus: 'awaiting-medical-review', reviewNotes: 'Check kidney cortex, medulla, pelvis, ureter and stone positions.' },
};
