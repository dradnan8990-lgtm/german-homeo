import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, Award, Users, Star, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About Dr Adnan Ahmad – Homeopathic Doctor Allahabad (Prayagraj)',
  description:
    'Meet Dr Adnan Ahmad, BHMS, MD (Homeopathy), a homeopathic doctor in Allahabad (Prayagraj) with 15+ years of experience. Online consultation is available across India.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

const credentials = [
  'BHMS – Bachelor of Homeopathic Medicine and Surgery',
  'MD (Homeopathy) – Specialized post-graduate degree',
  '15+ years of clinical experience',
  '10,000+ patients cared for',
  'Care for chronic health, autoimmune, and hormonal conditions',
  'Online consultation for India and international patients',
];

const expertise = [
  {
    title: 'Chronic Diseases',
    desc: 'Hair fall, skin diseases, piles, kidney stone, digestive disorders – long-term conditions ka root-cause treatment.',
  },
  {
    title: 'Hormonal Disorders',
    desc: 'PCOS, thyroid imbalance, menstrual disorders – personalized hormonal care without lifelong pills.',
  },
  {
    title: 'Autoimmune Conditions',
    desc: 'Psoriasis, rheumatoid arthritis, asthma – immunity ko modulate karne wala homeopathic approach.',
  },
  {
    title: 'Paediatric Cases',
    desc: 'Bacchon ki recurrent infections, tonsillitis, allergies – safe aur side-effect-free treatment.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">About Dr Adnan Ahmad</h1>
          <p className="text-gray-300">
            {siteConfig.doctorDegree} | {siteConfig.experience} Experience | {siteConfig.patientsServed} Patients Treated
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <img
              src="https://images.pexels.com/photos/4989166/pexels-photo-4989166.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Dr Adnan Ahmad – Homeopathic Doctor Allahabad"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
            />
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                <Award className="h-6 w-6 text-green-600 mx-auto mb-1" />
                <div className="font-bold text-gray-900 text-sm">{siteConfig.experience}</div>
                <div className="text-xs text-gray-500">Experience</div>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                <Users className="h-6 w-6 text-green-600 mx-auto mb-1" />
                <div className="font-bold text-gray-900 text-sm">{siteConfig.patientsServed}</div>
                <div className="text-xs text-gray-500">Patients</div>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                <Star className="h-6 w-6 text-green-600 mx-auto mb-1" />
                <div className="font-bold text-gray-900 text-sm">{siteConfig.googleRating}</div>
                <div className="text-xs text-gray-500">Google Rating</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">A Personal Homeopathy Practice in Allahabad</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr Adnan Ahmad is a homeopathic doctor in Allahabad (Prayagraj). He has {siteConfig.experience} of clinical experience in chronic health, hormonal concerns, autoimmune conditions, and child care. He has cared for more than {siteConfig.patientsServed} patients in India and around the world.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Every patient is different. The doctor first listens to your symptoms, health history, and daily habits. Your care plan is then made for your needs. Results can be different for each person, so regular follow-up is important.
            </p>

            <h3 className="font-bold text-gray-900 mb-3">Qualifications & Credentials</h3>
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
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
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
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 text-center">Specialization Areas</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Dr Adnan Ahmad has experience in these areas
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
