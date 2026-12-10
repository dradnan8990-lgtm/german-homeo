import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WebVitals from '@/components/WebVitals';
import { diseases } from '@/lib/diseases';
import EnquirySlider from '@/components/EnquirySlider';
import ConversionTracker from '@/components/ConversionTracker';
import { OrganizationSchema } from '@/components/StructuredData';
import { siteConfig } from '@/lib/site-config';
import { ogImage } from '@/lib/og';

// Fonts are self-hosted by next/font (no Google request at runtime), swap so text shows at once.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap', variable: '--font-display' });
// Hindi font: not preloaded; the browser only downloads it on pages that show Devanagari text.
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '600', '700'], display: 'swap', preload: false, variable: '--font-hindi' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  verification: { google: 'sayYnVBZoviHRTyQgV6rIJQ6Bj_hgmAQweg5pTtwHXs' },
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.clinicName}, Prayagraj`,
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
        <OrganizationSchema />
      </head>
      <body className={`${inter.variable} ${jakarta.variable} ${devanagari.variable} font-sans`}>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
        <Footer topics={diseases.slice(0, 8).map(({ slug, name }) => ({ slug, name }))} />
        <WebVitals />
        <EnquirySlider />
        <ConversionTracker />
      </body>
    </html>
  );
}
