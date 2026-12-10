import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import HomeView from '@/components/home/HomeView';

const HOME_TITLE = 'Homeopathic Doctor in Prayagraj | Dr Adnan Ahmad, Mundera';
const HOME_DESCRIPTION =
  'See Dr Adnan Ahmad at German Homoeopathic Clinic in Mundera or Kareli, Prayagraj. Care for skin, hair, piles, stomach and more. Call or WhatsApp to book.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: siteConfig.url, languages: { 'en-IN': siteConfig.url, 'hi-IN': `${siteConfig.url}/hi`, 'x-default': siteConfig.url } },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: siteConfig.url },
  twitter: { title: HOME_TITLE, description: HOME_DESCRIPTION },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
