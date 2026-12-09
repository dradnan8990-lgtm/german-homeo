'use client';

import Link from 'next/link';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'compact' | 'banner';
}

export default function CTASection({
  title = 'Aaj Hi Consultation Lein',
  subtitle = 'Online + Offline available. India aur International patients ke liye. Free first consultation ke liye call karein.',
  variant = 'default',
}: CTASectionProps) {
  const waUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  if (variant === 'compact') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6">
        <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{subtitle}</p>
        <div className="flex flex-wrap gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <Link
            href="/consultation"
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:border-green-500 hover:text-green-700 transition-colors"
          >
            <Calendar className="h-4 w-4" />
            Book Online
          </Link>
        </div>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <section className="bg-green-700 text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h2>
          <p className="text-green-100 mb-6 max-w-xl mx-auto">{subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Consultation
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-green-700 transition-colors"
            >
              <Phone className="h-5 w-5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-br from-green-700 to-green-900 text-white rounded-2xl p-8 sm:p-12 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold mb-3">{title}</h2>
      <p className="text-green-100 mb-8 max-w-xl mx-auto text-sm sm:text-base">{subtitle}</p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-white text-green-700 px-6 py-3.5 rounded-xl font-bold text-base hover:bg-green-50 transition-colors shadow-lg"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp Pe Message Karein
        </a>
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3.5 rounded-xl font-bold text-base hover:bg-green-600 transition-colors"
        >
          <Phone className="h-5 w-5" />
          {siteConfig.phone}
        </a>
        <Link
          href="/consultation"
          className="flex items-center justify-center gap-2 bg-green-600 border border-green-500 text-white px-6 py-3.5 rounded-xl font-bold text-base hover:bg-green-500 transition-colors"
        >
          <Calendar className="h-5 w-5" />
          Online Form
        </Link>
      </div>
      <p className="text-green-200 text-xs mt-4">
        Mon–Sat: 10 AM – 7 PM | Online consultation available 24x7 via form
      </p>
    </section>
  );
}
