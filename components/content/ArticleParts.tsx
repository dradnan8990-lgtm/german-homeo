import Link from 'next/link';
import type { ReactNode } from 'react';
import { AlertTriangle, BadgeCheck, BookOpen, Clock, ExternalLink, Info, Phone, ShieldAlert, ArrowRight } from 'lucide-react';
import type { EvidenceLevel, ReviewRecord, Source, TreatmentOption } from '@/lib/content/types';
import { cn } from '@/lib/utils';

/**
 * The shared parts of the medical article standard (review box, short answer, treatment
 * table, urgent care box, safety line, references, related resources). Used by condition
 * pages, guide pages and blog posts so every health page looks and behaves the same.
 */

type Lang = 'en' | 'hi';

const T = {
  en: {
    review: 'About this page',
    writtenBy: 'Written by',
    medReview: 'Medical review',
    reviewedBy: (name: string, date: string) => `Medically reviewed by ${name} on ${date}`,
    awaiting: 'Awaiting medical review',
    awaitingNote: 'A doctor has not checked this page yet. Use it to learn, not to decide on treatment.',
    updated: 'Facts last checked',
    nextReview: 'Next review',
    nextReviewPending: 'Set after the medical review',
    shortAnswer: 'Short answer',
    urgentTitle: 'Go to hospital now if…',
    urgentCall: 'In an emergency in India, call 112.',
    urgentMore: 'More warning signs',
    safety: 'Do not stop or change any medicine your doctor gave you without asking them.',
    refs: 'References',
    refsIntro: 'We used these sources for the facts on this page.',
    checked: 'Checked',
    newTab: '(opens in a new tab)',
    related: 'Related resources',
  },
  hi: {
    review: 'इस पेज के बारे में',
    writtenBy: 'लेखक',
    medReview: 'डॉक्टर की जाँच',
    reviewedBy: (name: string, date: string) => `${date} को ${name} ने जाँचा`,
    awaiting: 'डॉक्टर की जाँच बाकी है',
    awaitingNote: 'इस पेज को अभी किसी डॉक्टर ने नहीं जाँचा है। इसे सिर्फ़ जानकारी के लिए पढ़ें, इलाज तय करने के लिए नहीं।',
    updated: 'जानकारी आख़िरी बार जाँची गई',
    nextReview: 'अगली जाँच',
    nextReviewPending: 'डॉक्टर की जाँच के बाद तय होगी',
    shortAnswer: 'छोटा जवाब',
    urgentTitle: 'तुरंत अस्पताल जाएँ अगर…',
    urgentCall: 'इमरजेंसी में 112 पर कॉल करें।',
    urgentMore: 'और ख़तरे के लक्षण',
    safety: 'डॉक्टर की दी हुई कोई भी दवा उनसे पूछे बिना बंद न करें और न बदलें।',
    refs: 'स्रोत',
    refsIntro: 'इस पेज की जानकारी इन स्रोतों से ली गई है।',
    checked: 'जाँचा',
    newTab: '(नए टैब में खुलेगा)',
    related: 'और पढ़ें',
  },
} as const;

export function formatDate(iso: string | undefined, lang: Lang = 'en'): string {
  if (!iso) return '';
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** True only when the record names a reviewer AND a review date. Nothing else may say "Medically reviewed". */
export function isMedicallyReviewed(r: Pick<ReviewRecord, 'medicalReviewer' | 'reviewedOn'>): boolean {
  return Boolean(r.medicalReviewer?.trim() && r.reviewedOn?.trim());
}

/** Latest "accessed" date among the sources, as the date the facts were last checked. */
export function latestCheck(sources: Source[]): string | undefined {
  return sources.map((s) => s.accessed).filter(Boolean).sort().pop();
}

/* ------------------------------------------------------------------ Review box */

export function ReviewBox({ record, lang = 'en', className }: { record: ReviewRecord; lang?: Lang; className?: string }) {
  const t = T[lang];
  const reviewed = isMedicallyReviewed(record);
  return (
    <aside
      aria-label={t.review}
      className={cn(
        'rounded-2xl border p-4 text-sm sm:p-5',
        reviewed ? 'border-green-200 bg-green-50/70' : 'border-amber-300 bg-amber-50',
        className,
      )}
    >
      <p className={cn('flex items-center gap-2 font-semibold', reviewed ? 'text-green-800' : 'text-amber-900')}>
        {reviewed ? <BadgeCheck className="h-5 w-5 shrink-0" aria-hidden="true" /> : <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />}
        {reviewed ? t.reviewedBy(record.medicalReviewer!, formatDate(record.reviewedOn, lang)) : t.awaiting}
      </p>
      {!reviewed && <p className="mt-1 text-amber-900">{t.awaitingNote}</p>}
      <dl className="mt-3 grid gap-x-6 gap-y-2 text-navy-700 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500">{t.writtenBy}</dt>
          <dd>{record.author}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500">{t.medReview}</dt>
          <dd>{reviewed ? `${record.medicalReviewer}, ${formatDate(record.reviewedOn, lang)}` : t.awaiting}</dd>
        </div>
        {record.updatedOn && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500">{t.updated}</dt>
            <dd>{formatDate(record.updatedOn, lang)}</dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500">{t.nextReview}</dt>
          <dd>{reviewed && record.nextReviewDue ? formatDate(record.nextReviewDue, lang) : t.nextReviewPending}</dd>
        </div>
      </dl>
    </aside>
  );
}

/* ------------------------------------------------------------------ Short answer */

export function ShortAnswer({ children, lang = 'en', className }: { children: ReactNode; lang?: Lang; className?: string }) {
  return (
    <div className={cn('rounded-2xl border-l-4 border-green-600 bg-green-50/70 p-5', className)}>
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-green-800">{T[lang].shortAnswer}</p>
      <div className="text-base leading-relaxed text-navy-900 sm:text-lg">{children}</div>
    </div>
  );
}

/** Splits text into its first `n` sentences and the rest (used when a page has no written short answer). */
export function splitSentences(text: string, n = 2): [string, string] {
  const parts = text.match(/[^.!?]+[.!?]+(\s+|$)/g) ?? [text];
  return [parts.slice(0, n).join('').trim(), parts.slice(n).join('').trim()];
}

/* ------------------------------------------------------------------ Treatment table */

const EVIDENCE: Record<EvidenceLevel, { label: string; className: string }> = {
  strong: { label: 'Strong evidence', className: 'bg-green-100 text-green-900 border-green-300' },
  some: { label: 'Some evidence', className: 'bg-teal-50 text-teal-900 border-teal-300' },
  little: { label: 'Little or no reliable evidence', className: 'bg-amber-50 text-amber-900 border-amber-300' },
  unrated: { label: 'Not rated yet', className: 'bg-navy-50 text-navy-700 border-navy-200' },
};

export function EvidenceBadge({ level }: { level: EvidenceLevel }) {
  const e = EVIDENCE[level];
  return <span className={cn('inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5', e.className)}>{e.label}</span>;
}

export function TreatmentTable({ id, title, rows, note }: { id: string; title: string; rows: TreatmentOption[]; note?: ReactNode }) {
  const hasUnrated = rows.some((r) => r.evidence === 'unrated');
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-2xl font-bold text-navy-950">{title}</h2>
      <div className="overflow-hidden rounded-2xl border border-navy-100">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{title}. Each option and how strong the evidence for it is.</caption>
          <thead className="bg-navy-50 text-navy-800">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Option</th>
              <th scope="col" className="w-[38%] px-4 py-3 font-semibold sm:w-[30%]">How strong is the evidence?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100 bg-white">
            {rows.map((r) => (
              <tr key={r.option} className="align-top">
                <th scope="row" className="px-4 py-3 font-normal text-navy-800">
                  <span className="block font-semibold text-navy-950">{r.option}</span>
                  {r.detail && <span className="mt-0.5 block text-navy-600">{r.detail}</span>}
                </th>
                <td className="px-4 py-3">
                  <EvidenceBadge level={r.evidence} />
                  {r.sourceUrl && (
                    <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block min-h-[24px] text-xs text-green-700 underline underline-offset-2">
                      Source<span className="sr-only"> for this rating {T.en.newTab}</span>
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(note || hasUnrated) && (
        <div className="mt-3 space-y-2 text-sm text-navy-600">
          {hasUnrated && <p>“Not rated yet” means the evidence for that option has not been checked for this page. Ask your doctor what fits you.</p>}
          {note}
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ Urgent care box */

/** General red-flag signs (NHS "When to go to A&E", stroke and heart attack pages). */
export const GENERAL_RED_FLAGS = {
  en: [
    'Chest pain or tightness, or pain that spreads to the arm, jaw or back.',
    'Hard or fast breathing, or lips turning blue.',
    'Face drooping on one side, a weak arm, or slurred speech.',
    'Bleeding that will not stop.',
    'Fainting, a fit, or being very confused or hard to wake.',
    'A sudden, very bad headache, the worst ever.',
    'Swelling of the lips, face or throat.',
  ],
  hi: [
    'सीने में दर्द या जकड़न, या दर्द जो हाथ, जबड़े या पीठ तक जाए।',
    'साँस लेने में बहुत तकलीफ़, या होंठ नीले पड़ना।',
    'चेहरा एक तरफ़ लटकना, एक हाथ में कमज़ोरी, या बोली लड़खड़ाना।',
    'ख़ून जो रुक नहीं रहा।',
    'बेहोशी, दौरा, या बहुत उलझन या जगाने पर भी न जागना।',
    'अचानक बहुत तेज़ सिरदर्द, जैसा पहले कभी न हुआ हो।',
    'होंठ, चेहरे या गले में सूजन।',
  ],
};

export function UrgentCareBox({
  items,
  lang = 'en',
  title,
  moreHref,
  className,
}: {
  items?: string[];
  lang?: Lang;
  title?: string;
  moreHref?: string | null;
  className?: string;
}) {
  const t = T[lang];
  const list = items && items.length > 0 ? items : GENERAL_RED_FLAGS[lang];
  const headingId = `urgent-${lang}`;
  return (
    <section aria-labelledby={headingId} className={cn('rounded-2xl border-2 border-red-300 bg-red-50 p-5 sm:p-6', className)}>
      <h2 id={headingId} className="flex items-center gap-2 text-xl font-bold text-red-900">
        <ShieldAlert className="h-6 w-6 shrink-0" aria-hidden="true" />
        {title ?? t.urgentTitle}
      </h2>
      <ul className="mt-3 space-y-2 text-red-950">
        {list.map((x) => (
          <li key={x} className="flex gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-semibold text-red-900">
        <a href="tel:112" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-700 px-4 text-white hover:bg-red-800">
          <Phone className="h-4 w-4" aria-hidden="true" /> {t.urgentCall}
        </a>
        {moreHref && (
          <Link href={moreHref} className="min-h-[24px] text-sm text-red-900 underline underline-offset-2">{t.urgentMore}</Link>
        )}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ Safety line */

export function SafetyLine({ lang = 'en', className }: { lang?: Lang; className?: string }) {
  return (
    <p className={cn('flex items-start gap-2 rounded-xl border border-navy-100 bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-900', className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" aria-hidden="true" />
      {T[lang].safety}
    </p>
  );
}

/* ------------------------------------------------------------------ References */

export function ReferencesList({ sources, lang = 'en', id = 'references' }: { sources: Source[]; lang?: Lang; id?: string }) {
  if (sources.length === 0) return null;
  const t = T[lang];
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-2 flex items-center gap-2 text-xl font-bold text-navy-950">
        <BookOpen className="h-5 w-5 text-green-700" aria-hidden="true" /> {t.refs}
      </h2>
      <p className="mb-3 text-sm text-navy-600">{t.refsIntro}</p>
      <ol className="list-decimal space-y-2 pl-6 text-sm text-navy-700 marker:text-navy-500">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en" className="font-medium text-green-700 underline underline-offset-2">
              {s.title}
              <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
              <span className="sr-only"> {t.newTab}</span>
            </a>
            <span lang="en">. {s.publisher}.</span> <span className="text-navy-500">{t.checked}: {formatDate(s.accessed, lang)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ Related resources */

export interface RelatedItem {
  href: string;
  label: string;
  /** Short tag such as "Hub", "Video", "First visit", "हिंदी" */
  kind?: string;
  hrefLang?: string;
  lang?: string;
}

export function RelatedResources({ items, lang = 'en', title, id = 'related-resources' }: { items: RelatedItem[]; lang?: Lang; title?: string; id?: string }) {
  const seen = new Set<string>();
  const list = items.filter((i) => (seen.has(i.href) ? false : (seen.add(i.href), true)));
  if (list.length === 0) return null;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-xl font-bold text-navy-950">{title ?? T[lang].related}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {list.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              hrefLang={i.hrefLang}
              className="group flex h-full min-h-[44px] items-start gap-3 rounded-xl border border-navy-100 bg-white p-4 transition-colors hover:border-green-400 hover:bg-green-50/50"
            >
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-green-700 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              <span>
                {i.kind && <span className="mb-0.5 block text-xs font-semibold uppercase tracking-wide text-navy-500">{i.kind}</span>}
                <span lang={i.lang} className="font-semibold leading-snug text-navy-950">{i.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
