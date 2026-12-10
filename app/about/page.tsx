import Changed from '@/components/Changed';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { waHref, doctor } from '@/lib/clinic';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About Dr Adnan Ahmad – Homeopathic Doctor Allahabad (Prayagraj)',
  description:
    'About Dr Adnan Ahmad, homeopathic doctor at German Homoeopathic Clinic, Prayagraj (Allahabad): consultation approach, verified credentials and how to contact the clinic.',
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
    desc: 'The first consultation covers your symptoms, health history, current medicines and reports.',
  },
  {
    title: 'Working With Your Doctors',
    desc: 'You are encouraged to continue prescribed treatment and keep your regular doctor informed.',
  },
  {
    title: 'Clear Limits',
    desc: 'Serious, sudden or worsening symptoms need medical assessment. We will tell you when to seek it.',
  },
  {
    title: 'Follow-up',
    desc: 'Progress is reviewed at follow-up visits. Results differ between people and are not guaranteed.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Changed label="About page rewritten: unverified credentials marked, fake stats removed">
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
              src="https://images.pexels.com/photos/4989166/pexels-photo-4989166.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Illustrative stock photo of a consultation room"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
            />
            <p className="text-xs text-gray-500 mt-2">Illustrative stock photo. A real clinic photo will replace it.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">A Personal Homeopathy Practice in Allahabad</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr Adnan Ahmad is a homeopathic doctor at {siteConfig.clinicName} in Prayagraj (Allahabad). This page only lists details that have been checked. Credentials still being verified are marked as such.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Every patient is different. The doctor first listens to your symptoms, health history, and daily habits. Your care plan is then made for your needs. Results can be different for each person, so regular follow-up is important.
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
      </Changed>
    </>
  );
}
