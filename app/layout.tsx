import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';
import EnquirySlider from '@/components/EnquirySlider';
import { MedicalBusinessSchema, PersonSchema } from '@/components/StructuredData';
import { siteConfig } from '@/lib/site-config';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | Dr Adnan Ahmad – Homeopathy Doctor Allahabad`
  },
  description: siteConfig.description,
  keywords: [
    'best homeopathic doctor in Allahabad',
    'homeopathy clinic in Prayagraj',
    'homeopathic doctor near me Allahabad',
    'online homeopathy consultation India',
    'hair fall treatment in homeopathy',
    'piles treatment without surgery',
    'PCOS natural treatment India',
    'kidney stone treatment without surgery',
    'eczema and psoriasis homeopathy treatment',
  ],
  authors: [{ name: 'Dr Adnan Ahmad' }],
  creator: 'Dr Adnan Ahmad',
  publisher: 'Dr Adnan Ahmad Homeopathy Clinic',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Dr Adnan Ahmad – Best Homeopathic Doctor in Allahabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og-image.jpg`],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <MedicalBusinessSchema />
        <PersonSchema />
      </head>
      <body className={inter.className}>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="pb-20 lg:pb-0">{children}</main>
        <Footer />
        <FloatingCTA />
        <EnquirySlider />
      </body>
    </html>
  );
}
