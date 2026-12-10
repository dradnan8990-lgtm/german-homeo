import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import HomeView from '@/components/home/HomeView';

const TITLE = 'प्रयागराज में होम्योपैथिक डॉक्टर | डॉ. अदनान अहमद';
const DESCRIPTION =
  'जर्मन होम्योपैथिक क्लिनिक, प्रयागराज में डॉ. अदनान अहमद से मिलें। त्वचा, बाल, बवासीर, पेट और दूसरी परेशानियों के बारे में आसान हिंदी में जानकारी। अपॉइंटमेंट बुक करें या कॉलबैक माँगें।';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/hi`, languages: { 'en-IN': siteConfig.url, 'hi-IN': `${siteConfig.url}/hi`, 'x-default': siteConfig.url } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/hi`, locale: 'hi_IN' },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function HindiHomePage() {
  return <HomeView locale="hi" />;
}
