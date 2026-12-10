import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy | Dr Adnan Ahmad Homeopathy',
  description: 'Privacy policy – aapki personal information kaise collect aur use ki jaati hai.',
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
    <Breadcrumbs width="max-w-3xl" items={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-500 text-sm mb-8">Last updated: 10 December 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h2>
          <p>
            Jab aap humein apna consultation request bhejte hain (form, WhatsApp, ya call ke through), hum yeh
            information collect kar sakte hain:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
            <li>Aapka naam aur phone number</li>
            <li>Email address (optional)</li>
            <li>Aapki health problem ka brief description</li>
            <li>Kaunsi page se aapne contact kiya (website analytics)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            <li>Aapko contact karne ke liye aur consultation schedule karne ke liye</li>
            <li>Aapki treatment history maintain karne ke liye</li>
            <li>Appointment reminders aur follow-up ke liye</li>
            <li>Website improve karne ke liye (aggregate analytics)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">3. Confidentiality</h2>
          <p>
            Aapki medical information strictly confidential rakhi jaati hai. Hum aapki health details kisi bhi
            third party ko bina aapki consent ke nahi dete, except jab law require kare.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">4. Data Storage</h2>
          <p>
            Aapki information secure servers par store ki jaati hai with industry-standard security measures.
            Hum reasonable precautions lete hain aapke data ko unauthorized access, loss, ya misuse se bachane ke liye.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies & Analytics</h2>
          <p>
            Yeh website basic analytics use kar sakti hai taaki samjha ja sake ki visitors kaunse pages dekhte hain.
            Yeh data anonymous hota hai aur personally identifiable nahi hota.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights</h2>
          <p>
            Aap kabhi bhi apni personal information dekhne, correct karne, ya delete karne ka request kar sakte hain.
            Aise kisi bhi request ke liye {siteConfig.email} par email karein ya {siteConfig.phone} par call karein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">7. Contact</h2>
          <p className="text-sm">
            Privacy ke baare mein kisi bhi sawaal ke liye:<br />
            {siteConfig.clinicName}<br />
            {siteConfig.address}<br />
            Phone: {siteConfig.phone} | Email: {siteConfig.email}
          </p>
        </section>
      </div>
    </div>
    </>
  );
}
