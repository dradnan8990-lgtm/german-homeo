import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { siteConfig, DISCLAIMER } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Use | Dr Adnan Ahmad Homeopathy',
  description: 'Website use ki terms and conditions, medical disclaimer aur liability information.',
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <>
    <Breadcrumbs width="max-w-3xl" items={[{ name: 'Terms of Use', path: '/terms' }]} />
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Use</h1>
      <p className="text-gray-500 text-sm mb-8">Last updated: 10 December 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
          <p>
            Is website ko use karke aap in terms se agree karte hain. Agar aap in terms se agree nahi karte,
            toh please website ka use na karein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">2. Medical Disclaimer</h2>
          <p>{DISCLAIMER}</p>
          <p className="mt-2">
            Yeh website sirf informational purposes ke liye hai. Is par diya gaya content professional medical
            advice, diagnosis, ya treatment ka substitute nahi hai. Emergency medical situation mein turant
            apne doctor ya nearest emergency service ko contact karein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">3. No Guarantee of Results</h2>
          <p>
            Homeopathic treatment ke results individual vary karte hain. Hum kisi bhi specific result ki
            guarantee nahi dete. Patient success stories website par sirf real experiences ko share karne ke liye hain,
            outcome promise karne ke liye nahi.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">4. Consultation Terms</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            <li>Consultation booking request confirm hone ke baad hi valid hoti hai</li>
            <li>Online consultation ke liye stable internet connection zaroori hai</li>
            <li>Cancellation ya rescheduling ke liye 24 ghante pehle notify karein</li>
            <li>Medicines ka alag charge ho sakta hai</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">5. Website Content</h2>
          <p>
            Is website ka saara content (text, images, videos) {siteConfig.clinicName} ki property hai.
            Bina permission content copy, reproduce, ya distribute karna prohibited hai. Personal,
            non-commercial use ke liye content dekhna aur share karna allowed hai.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">6. Limitation of Liability</h2>
          <p>
            Website ke use se hone wale kisi bhi direct ya indirect damage ke liye {siteConfig.clinicName}
            responsible nahi hoga. Website &quot;as is&quot; provide ki jaati hai without warranties of any kind.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">7. Changes to Terms</h2>
          <p>
            Hum in terms ko kabhi bhi update kar sakte hain. Updated terms website par publish hote hi
            effective ho jayenge.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">8. Contact</h2>
          <p className="text-sm">
            Terms ke baare mein kisi bhi sawaal ke liye:<br />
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
