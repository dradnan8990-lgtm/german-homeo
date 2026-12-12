import './globals.css';
import BookingDialog from '@/components/booking/BookingDialog';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';
import EnquirySlider from '@/components/EnquirySlider';
import ConversionTracker from '@/components/ConversionTracker';
import { MedicalBusinessSchema, PersonSchema, WebSiteSchema } from '@/components/StructuredData';
import { siteConfig } from '@/lib/site-config';
import { ogImage } from '@/lib/og';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  // Chrome on Android: shrink the page when the keyboard opens, so fixed popups move up above it
  viewport: { width: 'device-width', initialScale: 1, interactiveWidget: 'resizes-content' },
  metadataBase: new URL(siteConfig.url),
  verification: { google: 'sayYnVBZoviHRTyQgV6rIJQ6Bj_hgmAQweg5pTtwHXs' },
  // No site-wide suffix: the old template added " | German Homoeopathic Clinic, Prayagraj" to
  // every page, which pushed most titles past 60 characters and repeated the city and brand.
  // Each page's title now comes from lib/seo/page-metadata.json (see lib/seo/metadata.ts).
  title: {
    default: siteConfig.title,
    template: '%s',
  },
  description: siteConfig.description,
  applicationName: siteConfig.clinicName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.clinicName,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImage('Dr Adnan Ahmad – Homeopathy Doctor in Prayagraj (Allahabad)', 'German Homoeopathic Clinic')],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImage('Dr Adnan Ahmad – Homeopathy Doctor in Prayagraj (Allahabad)', 'German Homoeopathic Clinic').url],
  },
  // Canonicals are set per page. A global canonical here would point every page without
  // its own canonical at the homepage.
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <MedicalBusinessSchema />
        <PersonSchema />
        <WebSiteSchema />
      </head>
      <body className={`${inter.className} pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0`}>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingCTA />
        <EnquirySlider />
        <BookingDialog />
        <ConversionTracker />
      </body>
    </html>
  );
}
