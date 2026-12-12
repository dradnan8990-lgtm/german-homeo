import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import LeadForm from '@/components/LeadForm';
import AutoOpenBooking from './AutoOpenBooking';
import { withSeo } from '@/lib/seo/metadata';

export const metadata: Metadata = withSeo('/consultation', {
  title: 'Book Online Visit | Dr Adnan Ahmad Homeopathy Allahabad',
  description:
    'Book an online homeopathy visit with Dr Adnan Ahmad in India. Get personal guidance for hair fall, piles, skin disease, PCOS, kidney stone, and other health concerns.',
  alternates: { canonical: `${siteConfig.url}/consultation` },
});

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Book a Homeopathy Consultation</h1>
          <p className="text-gray-300">
            Online or at the clinic in Prayagraj. Tap WhatsApp or Call, or leave your number and the clinic will call you.
          </p>
        </div>
      </section>
      <div className="max-w-md mx-auto px-4 py-10">
        <LeadForm title="Book in 20 seconds" subtitle="Choose the way that suits you." />
      </div>
      <AutoOpenBooking />
    </div>
  );
}
