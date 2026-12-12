import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, verifiedBranches, isPublic } from '@/lib/clinic';
import LeadForm from '@/components/LeadForm';
import LocationVideo from '@/components/LocationVideo';
import CTASection from '@/components/CTASection';
import { withSeo } from '@/lib/seo/metadata';

export const metadata: Metadata = withSeo('/contact', {
  title: 'Contact Dr Adnan Ahmad – Homeopathy Clinic Allahabad',
  description:
    'Contact Dr Adnan Ahmad, homeopathic doctor in Allahabad (Prayagraj). Call, WhatsApp, or send an online enquiry for homeopathy visit across India.',
  alternates: { canonical: `${siteConfig.url}/contact` },
});

export default function ContactPage() {
  const waUrl = waHref(siteConfig.whatsappMessage);
  const branches = verifiedBranches();

  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Contact Dr Adnan Ahmad</h1>
          <p className="text-gray-300">
            Call, use WhatsApp, or send the form below. We will reply soon.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact details */}
          <div className="space-y-4">
            <a
              href={telHref()}
              className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5 hover:border-green-400 transition-colors"
            >
              <div className="h-11 w-11 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="font-bold text-gray-900">Call the Clinic</div>
                <div className="text-gray-600 text-sm">{siteConfig.phone}</div>
                <div className="text-xs text-gray-400 mt-1">{siteConfig.openingHours || 'Timings will be listed after verification'}</div>
              </div>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5 hover:border-green-400 transition-colors"
            >
              <div className="h-11 w-11 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <MessageCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="font-bold text-gray-900">WhatsApp Consultation</div>
                <div className="text-gray-600 text-sm">Send a message to the clinic</div>
                <div className="text-xs text-gray-400 mt-1">Replies during clinic hours</div>
              </div>
            </a>

            <div className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5">
              <div className="h-11 w-11 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="font-bold text-gray-900">{branches.length > 1 ? 'Clinic Addresses' : 'Clinic Address'}</div>
                <div className="text-gray-600 text-sm">{siteConfig.clinicName}</div>
                {branches.length > 0 ? (
                  <ul className="mt-2 space-y-2">
                    {branches.map((b) => (
                      <li key={b.id} className="text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">{b.locality}:</span> {b.address.value.replace(new RegExp(`^${b.locality},\\s*`), '')}
                        {isPublic(b.mapUrl) && (
                          <>
                            {' · '}
                            <a href={b.mapUrl.value} target="_blank" rel="noopener noreferrer" className="text-green-700 underline">Directions</a>
                          </>
                        )}
                        {b.video && <LocationVideo {...b.video} />}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-xs text-gray-400 mt-1">{siteConfig.address}</div>
                )}
                <div className="text-xs text-gray-400 mt-2"><Link href="/clinic-locations" className="underline">Branch locations</Link></div>
              </div>
            </div>

            {siteConfig.email && (
            <div className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5">
              <div className="h-11 w-11 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="font-bold text-gray-900">Email</div>
                <div className="text-gray-600 text-sm">{siteConfig.email}</div>
              </div>
            </div>
            )}

            <div className="flex items-start gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5">
              <div className="h-11 w-11 bg-white border border-gray-200 rounded-full flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <div className="font-bold text-gray-900">Timing</div>
                <div className="text-gray-600 text-sm">{siteConfig.openingHours || 'Please call or message the clinic for current timings'}</div>
                <div className="text-xs text-gray-400 mt-1">Answered during clinic hours</div>
              </div>
            </div>
          </div>

          {/* Lead form */}
          <div>
            <LeadForm
              title="Online Contact Form"
              subtitle="Leave your name and number. The clinic will call you back during clinic hours."
            />
          </div>
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
