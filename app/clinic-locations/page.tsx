import type { Metadata } from 'next';
import { verifiedBranches, SITE_URL } from '@/lib/clinic';
import { getDictionary } from '@/lib/i18n';
import Breadcrumbs from '@/components/Breadcrumbs';
import OurLocations from '@/components/home/OurLocations';
import { Section } from '@/components/ds/Section';

const live = verifiedBranches();

export const metadata: Metadata = {
  title: 'Clinic Locations: Mundera and Kareli, Prayagraj | German Homoeopathic Clinic',
  description: 'Addresses, maps, directions and phone for German Homoeopathic Clinic in Mundera and Kareli, Prayagraj (Allahabad). Call or WhatsApp +91 88089 00768.',
  alternates: { canonical: `${SITE_URL}/clinic-locations` },
  // Indexable only once at least one address is verified (no doorway pages)
  robots: live.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function ClinicLocationsPage() {
  const l = getDictionary('en').home.locations;
  return (
    <>
      <Breadcrumbs items={[{ name: 'Clinic Locations', path: '/clinic-locations' }]} />
      <section className="on-dark bg-navy-950 px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-300">{l.eyebrow}</p>
          <h1 className="mt-2 text-[clamp(2rem,1.4rem+2.4vw,3rem)] font-extrabold leading-tight">German Homoeopathic Clinic locations in Prayagraj</h1>
          <p className="mt-3 max-w-2xl text-lg text-navy-200">{l.intro}</p>
        </div>
      </section>
      <Section tone="muted" aria-label="Clinic locations">
        <OurLocations copy={l} locale="en" headingLevel="h2" />
      </Section>
    </>
  );
}
