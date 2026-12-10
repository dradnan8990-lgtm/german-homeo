import type { Metadata } from 'next';
import { CalendarCheck, PhoneCall, MessageCircle, Stethoscope, ArrowRight } from 'lucide-react';
import { tokens } from '@/lib/design/tokens';
import { Section, SectionHeader, Card, IconBadge, Badge, Notice } from '@/components/ds/Section';
import { Button } from '@/components/ds/Button';
import DesignSystemForms from './DesignSystemForms';

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
};

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
/** Picks white or navy text, whichever has more contrast on the swatch. */
const swatchText = (hex: string) => {
  const l = lum(hex);
  return (1.05 / (l + 0.05)) >= ((l + 0.05) / (lum('#0a1628') + 0.05)) ? '#ffffff' : '#0a1628';
};

/** Living reference for the site's design system. Not linked from the site, not indexed. */
export default function DesignSystemPage() {
  return (
    <>
      <Section tone="navy">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-300">German Homoeopathic Clinic</p>
        <h1 className="mt-2 text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] font-extrabold">Design system</h1>
        <p className="mt-3 max-w-2xl text-lg text-navy-200">Tokens and components used on every page. Source: lib/design/tokens.ts and components/ds/.</p>
      </Section>

      <Section aria-labelledby="ds-color">
        <SectionHeader id="ds-color" eyebrow="Tokens" title="Colour" intro="Navy for text and dark bands, green for actions, teal for information. All text pairs below meet WCAG 2.2 AA (4.5:1)." />
        {(['navy', 'green', 'teal'] as const).map((name) => (
          <div key={name} className="mb-6">
            <h3 className="mb-2 font-bold capitalize text-navy-950">{name}</h3>
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
              {Object.entries(tokens.color[name]).map(([k, hex]) => (
                <li key={k} className="overflow-hidden rounded-xl ring-1 ring-navy-100">
                  <div className="flex h-16 items-end p-2 text-xs font-semibold" style={{ background: hex, color: swatchText(hex) }}>{k}</div>
                  <div className="bg-white px-2 py-1 font-mono text-[11px] text-navy-700">{hex}</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['White on green-700', 'bg-green-700 text-white', '6.6:1'],
            ['Green-700 on white', 'bg-white text-green-700 ring-1 ring-navy-100', '6.6:1'],
            ['Navy-500 on white', 'bg-white text-navy-500 ring-1 ring-navy-100', '5.2:1'],
            ['Green-300 on navy-950', 'bg-navy-950 text-green-300', '10.2:1'],
          ].map(([label, cls, ratio]) => (
            <div key={label} className={`rounded-xl p-4 ${cls}`}><p className="font-semibold">{label}</p><p className="text-sm">Contrast {ratio}</p></div>
          ))}
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="ds-type">
        <SectionHeader id="ds-type" eyebrow="Tokens" title="Typography" intro="Plus Jakarta Sans for headings, Inter for reading, Noto Sans Devanagari for Hindi. All sizes in rem, so text grows with browser zoom." />
        <Card className="space-y-5">
          <p className="font-display text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] font-extrabold leading-tight text-navy-950">Display: Homeopathic doctor</p>
          <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] font-bold text-navy-950">Heading 2: Consultation options</p>
          <p className="font-display text-xl font-bold text-navy-950">Heading 3: Visit the clinic</p>
          <p className="max-w-prose text-base leading-relaxed text-navy-700">Body (16px): The doctor listens to your problem, looks at your reports and explains your care in simple words.</p>
          <p className="text-sm text-navy-600">Small (14px): Your details stay private.</p>
          <p lang="hi" className="text-lg text-navy-900">हिंदी: डॉक्टर आपकी बात ध्यान से सुनते हैं।</p>
        </Card>
      </Section>

      <Section aria-labelledby="ds-space">
        <SectionHeader id="ds-space" eyebrow="Tokens" title="Spacing, radius and shadow" intro="A 4px grid. Sections use 56px (mobile) and 80px (desktop) vertical space. Content width is 1280px." />
        <div className="flex flex-wrap items-end gap-3">
          {[1, 2, 3, 4, 6, 8, 10, 14, 20].map((n) => (
            <div key={n} className="text-center text-xs text-navy-600"><div className="mb-1 bg-green-200" style={{ width: n * 4, height: n * 4 }} />{n * 4}px</div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {Object.entries(tokens.shadow).map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white p-6 text-sm font-semibold text-navy-800" style={{ boxShadow: v }}>shadow-{k}</div>
          ))}
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="ds-buttons">
        <SectionHeader id="ds-buttons" eyebrow="Components" title="Buttons" intro="Every button is at least 44px tall, has a clear focus ring and a text label." />
        <div className="flex flex-wrap gap-3">
          <Button><CalendarCheck aria-hidden="true" /> Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline"><PhoneCall aria-hidden="true" /> Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="whatsapp"><MessageCircle aria-hidden="true" /> WhatsApp</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Icon button example"><ArrowRight aria-hidden="true" /></Button>
        </div>
        <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-2xl bg-navy-950 p-6">
          <Button variant="inverse">Inverse</Button>
          <Button variant="inverseOutline">Inverse outline</Button>
        </div>
      </Section>

      <Section aria-labelledby="ds-forms">
        <SectionHeader id="ds-forms" eyebrow="Components" title="Form fields and states" intro="Visible labels, hints, errors in words, country-aware phone input, and clear loading, success, error and not-switched-on states." />
        <DesignSystemForms />
      </Section>

      <Section tone="muted" aria-labelledby="ds-cards">
        <SectionHeader id="ds-cards" eyebrow="Components" title="Cards, badges and notices" />
        <div className="grid gap-5 md:grid-cols-3">
          <Card><IconBadge><Stethoscope /></IconBadge><h3 className="mt-4 text-lg font-bold text-navy-950">Card</h3><p className="mt-2 text-navy-600">White surface, soft border and shadow.</p></Card>
          <Card interactive><IconBadge tone="teal"><PhoneCall /></IconBadge><h3 className="mt-4 text-lg font-bold text-navy-950">Interactive card</h3><p className="mt-2 text-navy-600">Border turns green on hover and focus.</p></Card>
          <Card><div className="flex flex-wrap gap-2"><Badge>Green</Badge><Badge tone="amber">Being confirmed</Badge><Badge tone="muted">Being checked</Badge><Badge tone="navy">Navy</Badge></div></Card>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <Notice tone="info" title="Info">General information for patients.</Notice>
          <Notice tone="success" title="Success">Your request was sent.</Notice>
          <Notice tone="warning" title="Warning">This page is being checked by a doctor.</Notice>
          <Notice tone="danger" title="Emergency">Go to the nearest hospital or call 112.</Notice>
        </div>
      </Section>
    </>
  );
}
