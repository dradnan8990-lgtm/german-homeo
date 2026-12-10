import Changed from '@/components/Changed';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Instagram } from 'lucide-react';
import { siteConfig, DISCLAIMER } from '@/lib/site-config';
import { telHref, waHref } from '@/lib/clinic';
import { diseases } from '@/lib/diseases';

export default function Footer() {
  const featuredDiseases = diseases.slice(0, 12);

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Dr Adnan Ahmad</h3>
          <p className="text-sm leading-relaxed mb-4">
            {siteConfig.clinicName}<br />
            Homeopathic consultation in Prayagraj (Allahabad)
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-green-400 shrink-0" />
              <span>{siteConfig.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-green-400 shrink-0" />
              <span>{siteConfig.openingHours || 'Timings: please call or message the clinic'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-green-400 shrink-0" />
              <a href={telHref()} className="hover:text-green-400 transition-colors">
                {siteConfig.phone}
              </a>
            </div>
          </div>
          {siteConfig.socialLinks.instagram && (
            <div className="flex gap-3 mt-4">
              <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          )}
        </div>

        {/* Conditions */}
        <div>
          <h3 className="text-white font-bold mb-4">Health Topics</h3>
          <ul className="space-y-1.5 text-sm">
            {featuredDiseases.map((d) => (
              <li key={d.slug}>
                <Link href={`/${d.slug}`} className="hover:text-green-400 transition-colors">
                  {d.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diseases" className="text-green-400 hover:text-green-300 transition-colors font-medium">
                View All Conditions →
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-bold mb-4">Quick Links</h3>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/" className="hover:text-green-400 transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-green-400 transition-colors">About Dr Adnan</Link></li>
            <li><Link href="/diseases" className="hover:text-green-400 transition-colors">All Diseases</Link></li>
            <li><Link href="/blog" className="hover:text-green-400 transition-colors">Health Blog</Link></li>
            <li><Link href="/videos" className="hover:text-green-400 transition-colors">Video Gallery</Link></li>
            <li><Link href="/consultation" className="hover:text-green-400 transition-colors">Book Consultation</Link></li>
            <li><Link href="/contact" className="hover:text-green-400 transition-colors">Contact Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-green-400 transition-colors">Terms of Use</Link></li>
            <li><Changed inline label="New"><Link href="/guides" className="hover:text-green-400 transition-colors">Patient Guides</Link></Changed></li>
            <li><Changed inline label="New"><Link href="/clinic-locations" className="hover:text-green-400 transition-colors">Clinic Locations</Link></Changed></li>
            <li><Changed inline label="New"><Link href="/policies/medical-disclaimer" className="hover:text-green-400 transition-colors">Medical Disclaimer</Link></Changed></li>
            <li><Changed inline label="New"><Link href="/policies/editorial-policy" className="hover:text-green-400 transition-colors">Editorial Policy</Link></Changed></li>
          </ul>
        </div>

        {/* Contact CTA */}
        <div>
          <h3 className="text-white font-bold mb-4">Consultation Book Karein</h3>
          <p className="text-sm mb-4">Appointment availability ke liye call, WhatsApp ya form ka use karein.</p>
          <div className="space-y-3">
            <a
              href={waHref(siteConfig.whatsappMessage)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors w-full justify-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Consultation
            </a>
            <a
              href={telHref()}
              className="flex items-center gap-2 border border-gray-600 text-white px-4 py-3 rounded-lg text-sm font-medium hover:border-green-500 hover:text-green-400 transition-colors w-full justify-center"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <Link
              href="/consultation"
              className="flex items-center gap-2 bg-gray-700 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors w-full justify-center"
            >
              Online Form
            </Link>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <p className="text-xs text-gray-500 text-center leading-relaxed">{DISCLAIMER}</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} {siteConfig.clinicName}. All rights reserved.</p>
          <p className="text-xs text-gray-600">Allahabad (Prayagraj), Uttar Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
