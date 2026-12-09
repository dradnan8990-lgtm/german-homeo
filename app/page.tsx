import Link from 'next/link';
import { CheckCircle, Star, Phone, MessageCircle, ArrowRight, Shield, Award, Users, Clock } from 'lucide-react';
import { diseases } from '@/lib/diseases';
import { blogPosts } from '@/lib/blog-data';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import Orbit3D from '@/components/Orbit3D';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';

const stats = [
  { icon: Users, label: 'Patients Treated', value: siteConfig.patientsServed },
  { icon: Award, label: 'Years Experience', value: siteConfig.experience },
  { icon: Star, label: 'Google Rating', value: siteConfig.googleRating },
  { icon: Clock, label: 'Avg Wait Time', value: '< 30 min' },
];

const conditions = diseases.slice(0, 12).map((d) => ({ name: d.name, slug: d.slug }));

const testimonials = [
  { name: 'Priya Sharma', city: 'Allahabad', rating: 5, text: 'I asked Dr Adnan Ahmad about hair fall four months ago. He listened to my concerns and explained the care plan clearly.', condition: 'Hair Fall' },
  { name: 'Ramesh Kumar', city: 'Prayagraj', rating: 5, text: 'I was worried about piles and surgery. The consultation helped me understand my options and the next steps.', condition: 'Piles' },
  { name: 'Anjali Singh', city: 'Allahabad', rating: 5, text: 'I had questions about PCOS and irregular periods. Dr Adnan Ahmad gave me time to explain my health history.', condition: 'PCOS' },
  { name: 'Suresh Pandey', city: 'Lucknow', rating: 5, text: 'The online consultation was easy to attend from Lucknow. I received clear guidance for my kidney stone concern.', condition: 'Kidney Stone' },
];

const whyChoose = [
  { title: 'Personal Care Plan', desc: 'We listen to your symptoms, history, and daily life before suggesting a care plan.' },
  { title: 'Guided and Careful Support', desc: 'Your doctor explains the care plan clearly and helps you understand the next step.' },
  { title: 'Online and Clinic Visits', desc: 'Patients in India and other countries can ask about online consultation or clinic visits.' },
  { title: 'Care for Your Needs', desc: 'Every patient is different. Your questions and health history guide the consultation.' },
  { title: 'Trusted by Patients', desc: `${siteConfig.patientsServed} patients cared for and a ${siteConfig.googleRating}-star Google rating.` },
  { title: 'Clear Treatment Information', desc: 'Ask about the consultation process, expected follow-up, and available care options.' },
];

export default function HomePage() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white py-16 sm:py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-700/40 border border-green-600/40 rounded-full px-4 py-1.5 text-sm text-green-300 mb-6">
              <Star className="h-4 w-4 fill-green-400 text-green-400" />
              {siteConfig.googleRating} Star Rating | {siteConfig.reviewCount} Reviews
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Best Homeopathic Doctor in{' '}
              <span className="text-green-400">Allahabad</span>
            </h1>
            <p className="text-xl text-gray-300 mb-2 font-medium">Dr Adnan Ahmad – {siteConfig.doctorDegree}</p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              With {siteConfig.experience} of experience, Dr Adnan Ahmad offers homeopathy care for 50+ health conditions. Online homeopathy consultation is available across India and for international patients.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['Hair Fall', 'Piles', 'Skin Disease', 'PCOS', 'Kidney Stone', '+45 more'].map((tag) => (
                <span key={tag} className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-sm text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-400 transition-colors">
                <MessageCircle className="h-5 w-5" />
                WhatsApp Consultation
              </a>
              <EnquirySliderButton />
              <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2 border-2 border-white/30 text-white px-6 py-4 rounded-xl font-bold hover:border-green-400 hover:text-green-400 transition-colors">
                <Phone className="h-5 w-5" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div>
            <Orbit3D />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-green-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="h-6 w-6 mx-auto mb-2 text-green-200" />
              <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
              <div className="text-green-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Conditions Treated */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Homeopathy Care for 50+ Health Conditions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn about symptoms, common causes, homeopathy care, and questions for each condition. Choose the right page for your health concern.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {conditions.map((cond) => (
              <Link key={cond.slug} href={`/${cond.slug}`} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-green-400 hover:shadow-md transition-all group">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-green-700 font-bold text-xs">{cond.name.charAt(0)}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{cond.name}</span>
                  <div className="text-xs text-green-600 font-medium">Learn More</div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/diseases" className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
              View All 50+ Conditions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/4989166/pexels-photo-4989166.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Dr Adnan Ahmad – Homeopathic Doctor Allahabad"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-green-700 uppercase tracking-wide mb-2">About the Doctor</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Dr Adnan Ahmad – {siteConfig.doctorDegree}</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr Adnan Ahmad is a homeopathic doctor in Allahabad (Prayagraj) with {siteConfig.experience} of clinical experience. He has cared for more than {siteConfig.patientsServed} patients.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              He meets patients with chronic health concerns, hormonal concerns, autoimmune conditions, and child health questions. His approach is calm, personal, and easy to understand.
            </p>
            <ul className="space-y-2 mb-6">
              {[`${siteConfig.experience} Clinical Experience`, 'Online + Offline Consultation', 'India + International Patients', 'Child-friendly Treatment', 'Confidential Consultation'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Read Full Bio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Why Patients Choose Dr Adnan Ahmad</h2>
            <p className="text-gray-600">Clear advice, personal care, and support for long-term health goals</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-md transition-all">
                <Shield className="h-8 w-8 text-green-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">What Our Patients Say</h2>
            <p className="text-gray-600">Stories from patients who chose personal homeopathy care</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex gap-0.5 mb-3">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="border-t border-gray-100 pt-3">
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.city} · {t.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">How to Book a Homeopathy Consultation</h2>
          <p className="text-gray-600 mb-10">Start in three simple steps</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Tell Us Your Concern', desc: 'Send a message, call, or fill in the form. Tell us what health problem you need help with.' },
              { step: '02', title: 'Talk to the Doctor', desc: 'Dr Adnan Ahmad will ask about your symptoms, health history, and daily routine.' },
              { step: '03', title: 'Follow Your Care Plan', desc: 'Get personal guidance, medicine advice, and follow-up support based on your case.' },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-gray-200 rounded-xl p-6 relative overflow-hidden">
                <div className="text-5xl font-bold text-green-50 absolute top-2 right-3 select-none">{item.step}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2 relative">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed relative">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Homeopathy and Health Blog</h2>
              <p className="text-gray-600">Simple health guides for patients and families</p>
            </div>
            <Link href="/blog" className="hidden sm:flex items-center gap-1 text-green-700 font-semibold hover:text-green-800 transition-colors">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-md transition-all group">
                <div className="p-6">
                  <span className="text-xs font-semibold text-green-700 uppercase tracking-wide bg-green-50 px-2 py-1 rounded">{post.category}</span>
                  <h3 className="font-bold text-gray-900 mt-3 mb-2 leading-tight group-hover:text-green-700 transition-colors">{post.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="text-green-700 text-sm font-semibold mt-4 flex items-center gap-1">Read More <ArrowRight className="h-3.5 w-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
