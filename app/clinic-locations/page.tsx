import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, Phone, Clock, AlertCircle } from 'lucide-react';
import { clinic, isPublic, verifiedBranches, telHref, phoneLabel, hasVerifiedPhone, SITE_URL } from '@/lib/clinic';
import { PREVIEW } from '@/lib/content';
import Breadcrumbs from '@/components/Breadcrumbs';

const live = verifiedBranches();

export const metadata: Metadata = {
  title: 'Clinic Locations in Prayagraj (Allahabad) – German Homoeopathic Clinic',
  description: 'Addresses, directions and contact details for German Homoeopathic Clinic branches in Prayagraj (Allahabad).',
  alternates: { canonical: `${SITE_URL}/clinic-locations` },
  // Branch hub is indexable only once at least one branch address is verified (no doorway pages)
  robots: live.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function ClinicLocationsPage() {
  // Unverified branches are shown only in development/preview, clearly labelled.
  const branches = PREVIEW ? clinic.branches : live;
  return (
    <>
      <Breadcrumbs items={[{ name: 'Clinic Locations', path: '/clinic-locations' }]} />
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Clinic Locations</h1>
          <p className="text-gray-300">German Homoeopathic Clinic, Prayagraj (Allahabad)</p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {branches.length === 0 && (
          <div className="border border-gray-200 rounded-xl p-6 text-gray-700">
            Branch addresses are being confirmed. Please <Link href="/contact" className="text-green-700 underline">contact the clinic</Link> for directions.
          </div>
        )}
        <ul className="space-y-6">
          {branches.map((b) => {
            const verified = isPublic(b.active) && isPublic(b.address);
            return (
              <li key={b.id} className="border border-gray-200 rounded-xl p-6">
                {!verified && (
                  <div className="flex items-center gap-2 text-xs bg-amber-100 text-amber-900 rounded px-2 py-1 mb-3 w-fit">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> Draft preview: address and status not yet verified — hidden in production
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 mb-3">{b.label}</h2>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex gap-2"><MapPin className="h-4 w-4 text-green-600 mt-0.5" aria-hidden="true" />{b.address.value}</div>
                  <div className="flex gap-2"><Clock className="h-4 w-4 text-green-600 mt-0.5" aria-hidden="true" />{isPublic(b.hours) ? b.hours.value : 'Timings: please contact the clinic'}</div>
                  {(isPublic(b.phone) || hasVerifiedPhone()) && (
                    <div className="flex gap-2"><Phone className="h-4 w-4 text-green-600 mt-0.5" aria-hidden="true" />
                      <a href={isPublic(b.phone) ? `tel:${b.phone.value}` : telHref()} className="text-green-700 underline">{isPublic(b.phone) ? b.phone.value : phoneLabel()}</a>
                    </div>
                  )}
                  {isPublic(b.mapUrl) && (
                    <a href={b.mapUrl.value} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-green-700 underline">Get directions on Google Maps</a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
