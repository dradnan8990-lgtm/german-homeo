'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-green-800 hover:bg-green-50">
      <Printer className="h-5 w-5" /> Print or save as PDF
    </button>
  );
}
