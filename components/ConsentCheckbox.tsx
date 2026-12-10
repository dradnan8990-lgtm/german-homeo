'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/i18n/client';

/** Explicit, unticked consent for being contacted (DPDP Act 2023: specific, informed consent). */
export default function ConsentCheckbox({
  checked,
  onChange,
  id,
  invalid,
  describedBy,
  lang,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
  invalid?: boolean;
  describedBy?: string;
  lang?: 'en' | 'hi';
}) {
  const fromPath = useLocale();
  const locale = lang ?? fromPath.locale;
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-green-700"
      />
      <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-navy-700">
        {locale === 'hi' ? (
          <>
            मैं सहमत हूँ कि जर्मन होम्योपैथिक क्लिनिक इस बारे में मुझसे फ़ोन या WhatsApp पर संपर्क कर सकता है। यहाँ अपनी बीमारी की गहरी जानकारी न लिखें।{' '}
            <Link href="/privacy-policy" className="font-medium text-green-800 underline underline-offset-2">प्राइवेसी पॉलिसी</Link> पढ़ें।
          </>
        ) : (
          <>
            I agree that German Homoeopathic Clinic may contact me about this request by phone or WhatsApp. Please do not share
            private medical details here. Read the <Link href="/privacy-policy" className="font-medium text-green-800 underline underline-offset-2">privacy policy</Link>.
          </>
        )}
      </label>
    </div>
  );
}
