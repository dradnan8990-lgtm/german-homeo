'use client';

import Link from 'next/link';

/** Explicit, unticked consent for being contacted (DPDP Act 2023: specific, informed consent). */
export default function ConsentCheckbox({ checked, onChange, id }: { checked: boolean; onChange: (v: boolean) => void; id: string }) {
  return (
    <label htmlFor={id} className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 text-green-600 focus:ring-green-500"
      />
      <span>
        I agree that German Homoeopathic Clinic may contact me about this enquiry by phone or WhatsApp. Please do not share
        sensitive medical details here. See the <Link href="/privacy-policy" className="underline">privacy policy</Link>.
      </span>
    </label>
  );
}
