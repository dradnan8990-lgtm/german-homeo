import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { waHref, doctor } from '@/lib/clinic';
import CTASection from '@/components/CTASection';
import Breadcrumbs from '@/components/Breadcrumbs';
import { DoctorProfileSchema } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'About Dr Adnan Ahmad – Homeopathic Doctor Allahabad (Prayagraj)',
  description:
    'About Dr Adnan Ahmad, homeopathic doctor at German Homoeopathic Clinic in Mundera and Kareli, Prayagraj (Allahabad). How visits work and how to contact the clinic.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

const credentials = [
  doctor.qualification.status === 'verified' ? `Qualification: ${doctor.qualification.value}` : 'Qualification: being verified',
  doctor.registration.status === 'verified' ? `Registration: ${doctor.registration.value}` : 'Registration details: being verified',
  doctor.experienceYears.status === 'verified' ? `Experience: ${doctor.experienceYears.value}` : 'Years of practice: being verified',
  'Practises at German Homoeopathic Clinic, Prayagraj',
];

const expertise = [
  {
    title: 'Listening First',
    desc: 'At the first visit, the doctor asks about your problem, your past health, your medicines and your reports.',
  },
  {
    title: 'Working With Your Doctors',
    desc: 'Keep taking the medicines your doctor gave you. Tell your other doctors what you take.',
  },
  {
    title: 'Clear Limits',
    desc: 'If a problem is serious, sudden or getting worse, you need a hospital check. We will tell you when.',
  },
  {
    title: 'Follow-up',
    desc: 'We check how you are doing at each visit. Results are not the same for everyone, and nobody can promise them.',
  },
];

export default function AboutPage() {
  return (
    <>
      <DoctorProfileSchema />
      <Breadcrumbs items={[{ name: 'About Dr Adnan Ahmad', path: '/about' }]} />
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">About Dr Adnan Ahmad</h1>
          <p className="text-gray-300">
            Homeopathic doctor · {siteConfig.clinicName} · Prayagraj (Allahabad)
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <img
              src="/images/dr-adnan-ahmad-portrait.webp"
              alt="Dr Adnan Ahmad, homeopathic doctor, at German Homoeopathic Clinic, Prayagraj"
              width={960}
              height={1200}
              className="rounded-2xl w-full max-w-md object-cover aspect-[4/5] shadow-xl ring-1 ring-gray-200"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">A Homeopathy Clinic in Allahabad That Listens</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr Adnan Ahmad is a homeopathic doctor at {siteConfig.clinicName} in Prayagraj (Allahabad). We only show facts that we have checked.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Every patient is different. First, the doctor listens to your problem and asks about your daily life. Then he makes a plan for you. Results are not the same for everyone, so come back for check-ups.
            </p>

            <h3 className="font-bold text-gray-900 mb-3">Credentials</h3>
            <ul className="space-y-2 mb-6">
              {credentials.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={waHref(siteConfig.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <Link
                href="/consultation"
                className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise areas */}
      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center">How Consultations Work</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            What you can expect at the clinic
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((area) => (
              <div key={area.title} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-md transition-all">
                <h3 className="font-bold text-gray-900 mb-2">{area.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
