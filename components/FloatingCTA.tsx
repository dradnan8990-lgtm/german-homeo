'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function FloatingCTA() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-4 z-50 hidden flex-col gap-3 lg:flex">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Consultation"
        className="flex items-center justify-center h-14 w-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label="Call Dr Adnan Ahmad"
        className="flex items-center justify-center h-14 w-14 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 hover:scale-105 transition-all duration-200"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
