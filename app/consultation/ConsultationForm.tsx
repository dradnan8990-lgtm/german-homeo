'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarCheck, Globe2, Building2, Video, Clock, IndianRupee, CircleCheck, CircleSlash, CircleDashed } from 'lucide-react';
import ConsentCheckbox from '@/components/ConsentCheckbox';
import { getAttribution } from '@/lib/attribution';
import { track } from '@/lib/track';
import { clinic } from '@/lib/clinic';
import { countries, getCountry, DEFAULT_COUNTRY, validatePhone, toE164, timeZoneOptions, CLINIC_TIME_ZONE, type Country } from '@/lib/intl';
import { TextField, TextAreaField, SelectField, RadioCards } from '@/components/ds/Field';
import { PhoneField } from '@/components/ds/PhoneField';
import { Button } from '@/components/ds/Button';
import { FormStatusMessage, Spinner, useLeadSubmit } from '@/components/ds/FormStatus';
import { cn } from '@/lib/utils';

type Lang = 'en' | 'hi';
type VisitType = 'offline' | 'online';
type Errors = Partial<Record<'name' | 'phone' | 'email' | 'date' | 'type' | 'consent', string>>;

const PROBLEMS = [
  { en: 'Hair fall', hi: 'बाल झड़ना' },
  { en: 'Piles / fissure / fistula', hi: 'बवासीर / फ़िशर / फ़िस्टुला' },
  { en: 'Skin problem (eczema, psoriasis, acne)', hi: 'त्वचा रोग (एक्ज़िमा, सोरायसिस, मुँहासे)' },
  { en: 'Kidney stone', hi: 'पथरी' },
  { en: 'PCOS / thyroid', hi: 'PCOS / थायरॉइड' },
  { en: 'Migraine / headache', hi: 'माइग्रेन / सिरदर्द' },
  { en: 'Stomach and digestion', hi: 'पेट और पाचन' },
  { en: 'Joint pain', hi: 'जोड़ों का दर्द' },
  { en: 'Something else', hi: 'कुछ और' },
];

const T = {
  en: {
    s1: 'Where are you?', s1Hint: 'This tells us which kinds of visit we can offer you.',
    country: 'Country you live in',
    elig: 'What you can book from', clinicOk: 'Clinic visit in Prayagraj: yes', onlinePending: 'Online visit: being confirmed. You can ask, and the clinic will tell you if it is possible.',
    onlineNo: 'Online visit: not offered in your country yet. You can book a clinic visit for when you are in Prayagraj.',
    s2: 'Your visit', type: 'Type of visit', clinic: 'Clinic visit', clinicD: 'Meet the doctor in Prayagraj.', online: 'Ask about an online visit', onlineD: 'Only for patients in India, if the doctor thinks it is safe.', onlineOff: 'Not offered in your country yet.',
    problem: 'Main health concern', date: 'Preferred day', dateHint: 'Optional. The clinic will confirm the real time with you.',
    tz: 'Your time zone', time: 'Best time to call you', timeHint: 'Optional. In your own time.', inIndia: (t: string) => `That is ${t} in India (IST).`,
    branch: 'Preferred clinic', noPref: 'No preference / please advise', lang: 'Language you prefer', email: 'Email', emailHint: 'Optional.',
    details: 'Anything else the doctor should know?', detailsHint: 'Optional. How long you have had the problem, and medicines you take. Please do not upload reports here.',
    s3: 'Your contact details',
    fee: 'Fees', feeText: 'Fees are paid in Indian Rupees (₹). The clinic will tell you the fee before your visit.', feeConvert: (c: string) => `If you pay from abroad, your bank will change it from ₹ to ${c}.`,
    submit: 'Send booking request', sending: 'Sending…',
    successTitle: 'Thank you. Your booking request was sent.', successBody: 'The clinic will call you to confirm a day and time. If you feel very unwell, go to the nearest hospital or call 112.',
    errorTitle: 'Sorry, your request did not send.', errorBody: 'Please check your internet and try again.',
    unavailableTitle: 'Online booking is not switched on yet.', unavailableBody: 'We are setting up this form. Your details were not sent. Please try again later.',
    tryAgain: 'Try again', another: 'Make another booking',
    e: { name: 'Please type your name.', phone: 'Please type your mobile number.', phoneLen: 'This number looks too short or too long. Please check it.', email: 'This email does not look right. Please check it, or leave it empty.', date: 'Please pick today or a later day.', type: 'Online visits are not offered in your country yet. Please choose a clinic visit.', consent: 'Please tick the box so the clinic can contact you.', summary: 'Please fix the items marked below.' },
    required: 'required', name: 'Your name', namePh: 'For example: Asha Verma', phone: 'Mobile number', code: 'Country code', phoneHint: 'We only use this to contact you about your visit.',
  },
  hi: {
    s1: 'आप कहाँ हैं?', s1Hint: 'इससे हमें पता चलता है कि हम आपको कौन-सी मुलाक़ात दे सकते हैं।',
    country: 'आप किस देश में रहते हैं',
    elig: 'आप क्या बुक कर सकते हैं', clinicOk: 'प्रयागराज में क्लिनिक विज़िट: हाँ', onlinePending: 'ऑनलाइन विज़िट: अभी पक्की हो रही है। आप पूछ सकते हैं, क्लिनिक बताएगा कि यह हो सकती है या नहीं।',
    onlineNo: 'ऑनलाइन विज़िट: आपके देश में अभी नहीं। प्रयागराज आने पर आप क्लिनिक विज़िट बुक कर सकते हैं।',
    s2: 'आपकी मुलाक़ात', type: 'मुलाक़ात का तरीक़ा', clinic: 'क्लिनिक विज़िट', clinicD: 'प्रयागराज में डॉक्टर से मिलें।', online: 'ऑनलाइन विज़िट के बारे में पूछें', onlineD: 'सिर्फ़ भारत के मरीज़ों के लिए, अगर डॉक्टर इसे सुरक्षित समझें।', onlineOff: 'आपके देश में अभी नहीं।',
    problem: 'मुख्य परेशानी', date: 'पसंद का दिन', dateHint: 'ज़रूरी नहीं। क्लिनिक आपसे असली समय पक्का करेगा।',
    tz: 'आपका टाइम ज़ोन', time: 'आपको कॉल करने का सही समय', timeHint: 'ज़रूरी नहीं। आपके अपने समय में।', inIndia: (t: string) => `भारत में यह ${t} (IST) होगा।`,
    branch: 'पसंद का क्लिनिक', noPref: 'कोई भी / आप बताएँ', lang: 'पसंद की भाषा', email: 'ईमेल', emailHint: 'ज़रूरी नहीं।',
    details: 'डॉक्टर को और कुछ बताना है?', detailsHint: 'ज़रूरी नहीं। परेशानी कब से है और कौन-सी दवाएँ ले रहे हैं। यहाँ रिपोर्ट न भेजें।',
    s3: 'आपका संपर्क',
    fee: 'फ़ीस', feeText: 'फ़ीस भारतीय रुपये (₹) में ली जाती है। क्लिनिक मुलाक़ात से पहले फ़ीस बताएगा।', feeConvert: (c: string) => `विदेश से पैसे देने पर आपका बैंक ₹ को ${c} में बदल देगा।`,
    submit: 'बुकिंग रिक्वेस्ट भेजें', sending: 'भेज रहे हैं…',
    successTitle: 'धन्यवाद। आपकी बुकिंग रिक्वेस्ट भेज दी गई है।', successBody: 'क्लिनिक आपको कॉल करके दिन और समय पक्का करेगा। तबीयत बहुत ख़राब हो तो पास के अस्पताल जाएँ या 112 पर कॉल करें।',
    errorTitle: 'माफ़ कीजिए, आपकी रिक्वेस्ट नहीं गई।', errorBody: 'कृपया इंटरनेट जाँचें और फिर से कोशिश करें।',
    unavailableTitle: 'ऑनलाइन बुकिंग अभी चालू नहीं है।', unavailableBody: 'हम यह फ़ॉर्म तैयार कर रहे हैं। आपकी जानकारी नहीं भेजी गई। कृपया बाद में कोशिश करें।',
    tryAgain: 'फिर से कोशिश करें', another: 'एक और बुकिंग करें',
    e: { name: 'कृपया अपना नाम लिखें।', phone: 'कृपया अपना मोबाइल नंबर लिखें।', phoneLen: 'यह नंबर बहुत छोटा या बहुत लंबा है। कृपया जाँच लें।', email: 'यह ईमेल सही नहीं लग रहा। जाँचें या ख़ाली छोड़ दें।', date: 'कृपया आज या आगे का दिन चुनें।', type: 'आपके देश में ऑनलाइन विज़िट अभी नहीं है। कृपया क्लिनिक विज़िट चुनें।', consent: 'कृपया बॉक्स पर टिक करें, ताकि क्लिनिक आपसे संपर्क कर सके।', summary: 'कृपया नीचे लाल निशान वाली जगहें ठीक करें।' },
    required: 'ज़रूरी', name: 'आपका नाम', namePh: 'जैसे: आशा वर्मा', phone: 'मोबाइल नंबर', code: 'देश का कोड', phoneHint: 'हम इसका इस्तेमाल सिर्फ़ मुलाक़ात के बारे में संपर्क के लिए करेंगे।',
  },
};

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** Converts "HH:MM" in one zone, today, into the time shown in another zone. */
function convertTime(hhmm: string, fromZone: string, toZone: string, locale: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const now = new Date();
  // Offset of fromZone at this moment, in minutes.
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: fromZone, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const zoneNowUTC = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'));
  const offset = (zoneNowUTC - now.getTime()) / 60000;
  const target = Date.UTC(get('year'), get('month') - 1, get('day'), h, m) - offset * 60000;
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: toZone }).format(new Date(target));
}

export default function ConsultationForm({ lang = 'en', initialType = 'offline' }: { lang?: Lang; initialType?: VisitType }) {
  const t = T[lang];
  const intlLocale = lang === 'hi' ? 'hi-IN' : 'en-IN';
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [timeZone, setTimeZone] = useState(CLINIC_TIME_ZONE);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    problem: PROBLEMS[0].en,
    message: '',
    preferred_date: '',
    best_time: '',
    consultation_type: initialType as VisitType,
    preferred_branch: '',
    preferred_language: lang === 'hi' ? 'hi' : 'en',
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const { state, submit, reset } = useLeadSubmit('/api/consultation');
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Default the time zone to the visitor's own, and guess the country from it.
  useEffect(() => {
    try {
      const raw = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const tz = raw === 'Asia/Calcutta' ? CLINIC_TIME_ZONE : raw; // old alias some browsers still return
      if (tz) {
        setTimeZone(tz);
        const match = countries.find((c) => c.timeZone === tz);
        if (match) setCountry(match);
      }
    } catch {
      /* keep defaults */
    }
  }, []);

  const onlineAllowed = country.online === 'approved' || (country.code === 'IN' && country.online === 'pending');
  useEffect(() => {
    if (!onlineAllowed && form.consultation_type === 'online') setForm((f) => ({ ...f, consultation_type: 'offline' }));
  }, [onlineAllowed, form.consultation_type]);

  const zones = useMemo(() => timeZoneOptions(timeZone), [timeZone]);
  const istTime = form.best_time && timeZone !== CLINIC_TIME_ZONE ? convertTime(form.best_time, timeZone, CLINIC_TIME_ZONE, intlLocale) : '';
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  function validate(): Errors {
    const e: Errors = {};
    if (!form.name.trim()) e.name = t.e.name;
    const p = validatePhone(country, form.phone);
    if (p) e.phone = p === 'required' ? t.e.phone : t.e.phoneLen;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.e.email;
    if (form.preferred_date && form.preferred_date < todayISO()) e.date = t.e.date;
    if (form.consultation_type === 'online' && !onlineAllowed) e.type = t.e.type;
    if (!consent) e.consent = t.e.consent;
    return e;
  }

  const fieldIds: Record<keyof Errors, string> = { name: 'cf-name', phone: 'cf-phone', email: 'cf-email', date: 'cf-date', type: 'cf-type', consent: 'cf-consent' };

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const keys = Object.keys(e) as Array<keyof Errors>;
    if (keys.length) {
      formRef.current?.querySelector<HTMLElement>(`#${fieldIds[keys[0]]}`)?.focus();
      return;
    }
    const extra = [
      `Country: ${country.name}`,
      `Time zone: ${timeZone}`,
      form.best_time ? `Best time to call: ${form.best_time} (${timeZone})${istTime ? ` = ${istTime} IST` : ''}` : '',
    ].filter(Boolean).join(' | ');
    const result = await submit({
      ...form,
      phone: toE164(country, form.phone),
      message: [form.message.trim(), `[${extra}]`].filter(Boolean).join('\n\n'),
      ...getAttribution(),
      consent,
      page_url: window.location.pathname,
    });
    if (result === 'success') track('appointment_request_submit', { consultation_type: form.consultation_type });
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (state === 'success') {
    return (
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <FormStatusMessage
          ref={statusRef}
          state="success"
          title={t.successTitle}
          body={t.successBody}
          action={<Button variant="outline" size="sm" onClick={() => { setConsent(false); reset(); }}>{t.another}</Button>}
        />
      </div>
    );
  }

  const sectionCls = 'rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-7';
  const legendCls = 'flex items-center gap-2 font-display text-lg font-bold text-navy-950';

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5" lang={lang === 'hi' ? 'hi' : undefined}>
      {Object.keys(errors).length > 1 && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{t.e.summary}</p>}

      {/* Step 1: country and eligibility */}
      <fieldset id="eligibility" className={sectionCls}>
        <legend className="sr-only">{t.s1}</legend>
        <p aria-hidden="true" className={legendCls}><span className="grid h-7 w-7 place-items-center rounded-full bg-green-700 text-sm text-white">1</span>{t.s1}</p>
        <p className="mt-1 text-sm text-navy-600">{t.s1Hint}</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField id="cf-country" label={<span className="inline-flex items-center gap-1.5"><Globe2 aria-hidden="true" className="h-4 w-4" />{t.country}</span>} value={country.code} onChange={(e) => setCountry(getCountry(e.target.value))} autoComplete="country">
            {countries.map((c) => <option key={c.code} value={c.code}>{lang === 'hi' ? c.nameHi : c.name}</option>)}
          </SelectField>
          <div aria-live="polite" className="rounded-xl bg-navy-50 p-4">
            <p className="text-sm font-semibold text-navy-900">{t.elig}</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="flex gap-2 text-navy-800"><CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />{t.clinicOk}</li>
              <li className="flex gap-2 text-navy-800">
                {onlineAllowed ? <CircleDashed aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" /> : <CircleSlash aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-navy-500" />}
                {onlineAllowed ? t.onlinePending : t.onlineNo}
              </li>
            </ul>
          </div>
        </div>
      </fieldset>

      {/* Step 2: visit details */}
      <fieldset className={sectionCls}>
        <legend className="sr-only">{t.s2}</legend>
        <p aria-hidden="true" className={legendCls}><span className="grid h-7 w-7 place-items-center rounded-full bg-green-700 text-sm text-white">2</span>{t.s2}</p>
        <div className="mt-5 space-y-5">
          <div id="cf-type" tabIndex={-1} className="outline-none">
            <RadioCards<VisitType>
              name="consultation_type"
              legend={t.type}
              value={form.consultation_type}
              onChange={(v) => setForm({ ...form, consultation_type: v })}
              error={errors.type}
              options={[
                { value: 'offline', label: <span className="inline-flex items-center gap-1.5"><Building2 aria-hidden="true" className="h-4 w-4" />{t.clinic}</span>, description: t.clinicD },
                { value: 'online', label: <span className="inline-flex items-center gap-1.5"><Video aria-hidden="true" className="h-4 w-4" />{t.online}</span>, description: onlineAllowed ? t.onlineD : t.onlineOff, disabled: !onlineAllowed },
              ]}
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <SelectField id="cf-problem" label={t.problem} value={form.problem} onChange={set('problem')}>
              {PROBLEMS.map((p) => <option key={p.en} value={p.en}>{lang === 'hi' ? p.hi : p.en}</option>)}
            </SelectField>
            <TextField id="cf-date" type="date" label={t.date} hint={t.dateHint} min={todayISO()} value={form.preferred_date} onChange={set('preferred_date')} error={errors.date} />
            <SelectField id="cf-tz" label={<span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="h-4 w-4" />{t.tz}</span>} value={timeZone} onChange={(e) => setTimeZone(e.target.value)}>
              {zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, ' ')}</option>)}
            </SelectField>
            <div>
              <TextField id="cf-time" type="time" label={t.time} hint={t.timeHint} value={form.best_time} onChange={set('best_time')} />
              {istTime && <p className="mt-1.5 text-sm font-medium text-teal-700" aria-live="polite">{t.inIndia(istTime)}</p>}
            </div>
            {form.consultation_type === 'offline' && (
              <SelectField id="cf-branch" label={t.branch} value={form.preferred_branch} onChange={(e) => { set('preferred_branch')(e); track('branch_select'); }}>
                <option value="">{t.noPref}</option>
                {clinic.branches.map((b) => <option key={b.id} value={b.id}>{b.locality}</option>)}
              </SelectField>
            )}
            <SelectField id="cf-lang" label={t.lang} value={form.preferred_language} onChange={set('preferred_language')}>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="en">English</option>
              <option value="ur">اردو (Urdu)</option>
            </SelectField>
          </div>
          <TextAreaField id="cf-details" label={t.details} hint={t.detailsHint} rows={4} value={form.message} onChange={set('message')} maxLength={2000} />
          <div className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-900">
            <IndianRupee aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <p><span className="font-semibold">{t.fee}: </span>{t.feeText}{country.currency !== 'INR' && <> {t.feeConvert(country.currency)}</>}</p>
          </div>
        </div>
      </fieldset>

      {/* Step 3: contact */}
      <fieldset className={sectionCls}>
        <legend className="sr-only">{t.s3}</legend>
        <p aria-hidden="true" className={legendCls}><span className="grid h-7 w-7 place-items-center rounded-full bg-green-700 text-sm text-white">3</span>{t.s3}</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <TextField id="cf-name" label={t.name} required requiredText={t.required} autoComplete="name" placeholder={t.namePh} value={form.name} onChange={set('name')} error={errors.name} maxLength={120} />
          <PhoneField id="cf-phone" label={t.phone} countryLabel={t.code} country={country} onCountryChange={setCountry} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required requiredText={t.required} error={errors.phone} hint={t.phoneHint} locale={lang} />
          <TextField id="cf-email" type="email" label={t.email} hint={t.emailHint} autoComplete="email" inputMode="email" value={form.email} onChange={set('email')} error={errors.email} wrapperClassName="md:col-span-2" />
        </div>
        <div className="mt-5">
          <ConsentCheckbox id="cf-consent" checked={consent} onChange={setConsent} invalid={!!errors.consent} describedBy={errors.consent ? 'cf-consent-error' : undefined} />
          {errors.consent && <p id="cf-consent-error" className="mt-1.5 text-sm font-medium text-red-700"><span className="sr-only">Error: </span>{errors.consent}</p>}
        </div>
      </fieldset>

      {(state === 'error' || state === 'unavailable') && (
        <FormStatusMessage ref={statusRef} state={state} title={state === 'error' ? t.errorTitle : t.unavailableTitle} body={state === 'error' ? t.errorBody : t.unavailableBody} />
      )}

      <div className={cn('sticky bottom-0 -mx-4 border-t border-navy-100 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0')}>
        <Button type="submit" size="lg" block disabled={state === 'loading'}>
          {state === 'loading' ? <><Spinner /> {t.sending}</> : <><CalendarCheck aria-hidden="true" /> {state === 'error' ? t.tryAgain : t.submit}</>}
        </Button>
      </div>
      <span className="sr-only" aria-live="polite">{state === 'loading' ? t.sending : ''}</span>
    </form>
  );
}
