import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import ConsultationForm from './ConsultationForm';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Book Online Visit | Dr Adnan Ahmad Homeopathy Allahabad',
  description:
    'Book an online homeopathy visit with Dr Adnan Ahmad in India. Get personal guidance for hair fall, piles, skin disease, PCOS, kidney stone, and other health concerns.',
  alternates: { canonical: `${siteConfig.url}/consultation` },
};

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumbs items={[{ name: 'Book a Consultation', path: '/consultation' }]} />
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Book a Homeopathy Consultation</h1>
          <p className="text-gray-300">
            Choose online or clinic care. Fill in the form and our team will contact you about the next step.
          </p>
        </div>
      </section>
      <ConsultationForm />
    </div>
  );
}
