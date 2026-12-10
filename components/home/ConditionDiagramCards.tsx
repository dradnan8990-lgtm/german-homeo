import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  HairFollicleDiagram, SkinLayersDiagram, DigestiveDiagram, RespiratoryDiagram, KneeJointDiagram, KidneyDiagram,
} from '@/components/diagrams/MedicalDiagrams';
import type { DiagramId } from '@/lib/media/diagrams';

export interface ConditionCard {
  diagram: DiagramId;
  href: string;
  title: { en: string; hi: string };
  line: { en: string; hi: string };
}

const DIAGRAM = {
  hair: HairFollicleDiagram,
  skin: SkinLayersDiagram,
  digestive: DigestiveDiagram,
  respiratory: RespiratoryDiagram,
  joints: KneeJointDiagram,
  kidney: KidneyDiagram,
} as const;

/** Featured condition cards for the homepage: medical diagram on top, name, one line, "Read health guide". */
export const FEATURED_CONDITIONS: ConditionCard[] = [
  { diagram: 'hair', href: '/hair-fall-homeopathy-treatment-allahabad', title: { en: 'Hair fall', hi: 'बाल झड़ना' }, line: { en: 'Causes, tests and when to get help.', hi: 'कारण, जाँच और डॉक्टर को कब दिखाएँ।' } },
  { diagram: 'skin', href: '/skin-disease-eczema-psoriasis-homeopathy-treatment', title: { en: 'Skin health', hi: 'त्वचा की सेहत' }, line: { en: 'Eczema, psoriasis and skin warning signs.', hi: 'एक्ज़िमा, सोरायसिस और ख़तरे के संकेत।' } },
  { diagram: 'digestive', href: '/digestive-issues-homeopathy-treatment', title: { en: 'Digestive health', hi: 'पेट और पाचन' }, line: { en: 'Gas, acidity and stomach problems.', hi: 'गैस, एसिडिटी और पेट की परेशानी।' } },
  { diagram: 'respiratory', href: '/asthma-allergy-homeopathy-treatment', title: { en: 'Breathing and allergy', hi: 'साँस और एलर्जी' }, line: { en: 'Asthma, allergy and warning signs.', hi: 'दमा, एलर्जी और ख़तरे के संकेत।' } },
  { diagram: 'joints', href: '/joint-pain-arthritis-homeopathy-treatment', title: { en: 'Joint pain', hi: 'जोड़ों का दर्द' }, line: { en: 'Arthritis, stiffness and when to get checked.', hi: 'गठिया, जकड़न और जाँच कब कराएँ।' } },
  { diagram: 'kidney', href: '/kidney-stone-homeopathy-treatment', title: { en: 'Kidney stones', hi: 'पथरी' }, line: { en: 'Pain, tests and when to go to hospital.', hi: 'दर्द, जाँच और अस्पताल कब जाएँ।' } },
];

export default function ConditionDiagramCards({ locale, readLabel, cards = FEATURED_CONDITIONS }: { locale: 'en' | 'hi'; readLabel: string; cards?: ConditionCard[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const D = DIAGRAM[c.diagram];
        return (
          <li key={c.href}>
            <Link
              href={c.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-3 shadow-card transition duration-200 hover:-translate-y-1 hover:border-green-300 hover:shadow-raised motion-reduce:transform-none"
            >
              <div className="overflow-hidden rounded-xl border border-navy-100/70 bg-white">
                {/* Diagrams are decorative here: the card's own heading names the topic, so screen readers do not hear the long description twice. */}
                <D aria-hidden="true" focusable="false" className="block aspect-[8/5] w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none" />
              </div>
              <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <h3 className="text-xl font-bold text-navy-950">{c.title[locale]}</h3>
                <p className="mt-1 flex-1 text-navy-600">{c.line[locale]}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-green-800">
                  {readLabel} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
