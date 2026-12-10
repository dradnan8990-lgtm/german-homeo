import type { Metadata } from 'next';
import Link from 'next/link';
import { PhoneCall, ClipboardList, ShieldCheck, Siren, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import LeadForm from '@/components/LeadForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Card, IconBadge, Notice } from '@/components/ds/Section';
import { EnquirySliderButton } from '@/components/EnquirySliderButton';

export const metadata: Metadata = {
  title: 'Book a Consultation | Dr Adnan Ahmad, Homeopathy Prayagraj',
  description:
    'Book a visit with Dr Adnan Ahmad at German Homoeopathic Clinic, Prayagraj. Choose a clinic visit or ask about an online visit. The clinic will call you to confirm.',
  alternates: { canonical: `${siteConfig.url}/consultation` },
};

const steps = {
  en: ['Send this short form. It takes less than a minute.', 'The clinic calls you to fix a day and time.', 'Bring your reports and medicine list to your visit.'],
  hi: ['यह छोटा फ़ॉर्म भेजें। इसमें एक मिनट से कम लगता है।', 'क्लिनिक आपको कॉल करके दिन और समय तय करेगा।', 'मुलाक़ात पर अपनी रिपोर्ट और दवाओं की लिस्ट लाएँ।'],
};

export default function ConsultationPage({ searchParams }: { searchParams: { lang?: string; type?: string; clinic?: string } }) {
  const lang = searchParams.lang === 'hi' ? 'hi' : 'en';
  const hi = lang === 'hi';
  const location = searchParams.clinic === 'mundera' || searchParams.clinic === 'kareli' ? searchParams.clinic : '';
  const initialType = searchParams.type === 'online' ? 'online' : 'offline';

  return (
    <div className={`bg-navy-50 pb-16 ${hi ? 'font-hindi-page' : ''}`} lang={hi ? 'hi' : undefined}>
      <Breadcrumbs items={[{ name: hi ? 'परामर्श बुक करें' : 'Book a consultation', path: '/consultation' }]} />
      <section className="on-dark bg-navy-950 px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-300">{siteConfig.clinicName}</p>
          <h1 className="mt-2 max-w-3xl text-[clamp(1.9rem,1.4rem+2vw,2.75rem)] font-extrabold leading-tight">{hi ? 'परामर्श बुक करें' : 'Book a consultation'}</h1>
          <p className="mt-3 max-w-2xl text-lg text-navy-200">
            {hi ? 'मुंडेरा या करेली क्लिनिक में डॉ. अदनान अहमद से मिलने के लिए छोटा सा संदेश भेजें।' : 'Send a short message to see Dr Adnan Ahmad at our Mundera or Kareli clinic.'}
          </p>
          <p className="mt-4 text-sm">
            <Link href={hi ? '/consultation' : '/consultation?lang=hi'} hrefLang={hi ? 'en' : 'hi'} className="font-semibold text-green-300 underline underline-offset-4 hover:text-green-200">
              {hi ? 'Read this page in English' : 'यह पेज हिंदी में पढ़ें'}
            </Link>
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div>
          <LeadForm
            lang={lang}
            idPrefix="cf"
            titleAs="h2"
            placement="consultation_page"
            location={location}
            defaultProblem={initialType === 'online' ? 'Online visit enquiry' : ''}
            title={hi ? 'अपनी विज़िट के लिए संदेश भेजें' : 'Send us a short message to book'}
            subtitle={hi ? 'बस नाम और नंबर। क्लिनिक आपको कॉल या WhatsApp करके दिन और समय पक्का करेगा।' : 'Just your name and number. The clinic will call or WhatsApp you to fix a day and time.'}
          />
          {initialType === 'online' && (
            <Notice tone="info" title={hi ? 'ऑनलाइन विज़िट' : 'Online visits'} className="mt-5">
              {hi ? 'ऑनलाइन विज़िट अभी पक्की की जा रही है। संदेश भेजें, क्लिनिक बताएगा कि यह आपके लिए उपलब्ध है या नहीं।' : 'Online visits are still being confirmed. Send a message and the clinic will tell you if one is possible for you.'}
            </Notice>
          )}
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label={hi ? 'मदद' : 'Help'}>
          <Card>
            <h2 className="text-lg font-bold text-navy-950">{hi ? 'आगे क्या होगा' : 'What happens next'}</h2>
            <ol className="mt-4 space-y-4">
              {steps[lang].map((s, i) => (
                <li key={s} className="flex gap-3 text-navy-700">
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-green-50 text-sm font-bold text-green-800 ring-1 ring-green-200">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <IconBadge tone="teal"><PhoneCall /></IconBadge>
              <h2 className="text-lg font-bold text-navy-950">{hi ? 'जल्दी में हैं?' : 'In a hurry?'}</h2>
            </div>
            <p className="mt-3 text-navy-700">{hi ? 'सिर्फ़ नाम और नंबर छोड़ें। क्लिनिक आपको कॉल करेगा।' : 'Just leave your name and number. The clinic will call you.'}</p>
            <EnquirySliderButton label={hi ? 'कॉलबैक माँगें' : 'Request a callback'} variant="outline" size="md" block className="mt-4" />
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <IconBadge><ClipboardList /></IconBadge>
              <h2 className="text-lg font-bold text-navy-950">{hi ? 'क्या साथ लाएँ' : 'What to bring'}</h2>
            </div>
            <Link href="/consultation-checklist" className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-green-800 underline-offset-4 hover:underline">
              {hi ? 'मुफ़्त चेकलिस्ट खोलें' : 'Open the free checklist'} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Card>
          <Notice tone="danger" title={<span className="inline-flex items-center gap-1.5"><Siren aria-hidden="true" className="h-4 w-4" />{hi ? 'इमरजेंसी?' : 'Emergency?'}</span>}>
            {hi ? 'यह फ़ॉर्म इमरजेंसी के लिए नहीं है। सीने में दर्द, साँस में तकलीफ़ या ज़्यादा ख़ून बहने पर पास के अस्पताल जाएँ या 112 पर कॉल करें।' : 'This form is not for emergencies. For chest pain, trouble breathing or heavy bleeding, go to the nearest hospital or call 112.'}
          </Notice>
          <p className="flex gap-2 text-sm text-navy-600"><ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />{hi ? 'आपकी जानकारी सिर्फ़ आपकी मुलाक़ात के लिए इस्तेमाल होती है।' : 'Your details are only used for your visit.'}</p>
        </aside>
      </div>
    </div>
  );
}
