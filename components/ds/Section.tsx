import * as React from 'react';
import { cn } from '@/lib/utils';

type Tone = 'white' | 'muted' | 'navy' | 'mint';

const toneClass: Record<Tone, string> = {
  white: 'bg-white text-navy-900',
  muted: 'bg-navy-50 text-navy-900',
  mint: 'bg-green-50/70 text-navy-900',
  navy: 'on-dark bg-navy-950 text-white',
};

/** Page section with the standard vertical rhythm and a 1280px content width. */
export function Section({
  tone = 'white',
  className,
  children,
  containerClassName,
  narrow = false,
  ...props
}: React.HTMLAttributes<HTMLElement> & { tone?: Tone; containerClassName?: string; narrow?: boolean }) {
  return (
    <section className={cn('px-4 py-14 sm:px-6 sm:py-20', toneClass[tone], className)} {...props}>
      <div className={cn('mx-auto', narrow ? 'max-w-4xl' : 'max-w-7xl', containerClassName)}>{children}</div>
    </section>
  );
}

/** Eyebrow + heading + intro. `id` goes on the heading so the section can use aria-labelledby. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = 'left',
  dark = false,
  action,
  as: Heading = 'h2',
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  action?: React.ReactNode;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={cn('mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between', align === 'center' && 'md:flex-col md:items-center text-center')}>
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className={cn('mb-2 text-sm font-semibold uppercase tracking-[0.14em]', dark ? 'text-green-300' : 'text-green-700')}>{eyebrow}</p>}
        <Heading id={id} className={cn('text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] font-bold leading-tight', dark ? 'text-white' : 'text-navy-950')}>
          {title}
        </Heading>
        {intro && <p className={cn('mt-3 text-base leading-relaxed sm:text-lg', dark ? 'text-navy-300' : 'text-navy-600')}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Card({ className, interactive = false, ...props }: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-navy-100 bg-white p-6 shadow-card',
        interactive && 'transition-[border-color,box-shadow] duration-150 hover:border-green-300 hover:shadow-raised focus-within:border-green-400',
        className,
      )}
      {...props}
    />
  );
}

export function IconBadge({ children, tone = 'green', className }: { children: React.ReactNode; tone?: 'green' | 'navy' | 'teal' | 'dark'; className?: string }) {
  const t = {
    green: 'bg-green-50 text-green-700 ring-green-100',
    teal: 'bg-teal-50 text-teal-700 ring-teal-100',
    navy: 'bg-navy-50 text-navy-700 ring-navy-100',
    dark: 'bg-white/10 text-green-300 ring-white/10',
  }[tone];
  return <span aria-hidden="true" className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 [&_svg]:h-5 [&_svg]:w-5', t, className)}>{children}</span>;
}

export function Badge({ children, tone = 'green', className }: { children: React.ReactNode; tone?: 'green' | 'navy' | 'amber' | 'muted'; className?: string }) {
  const t = {
    green: 'bg-green-50 text-green-800 ring-green-200',
    navy: 'bg-navy-900 text-white ring-navy-900',
    amber: 'bg-amber-50 text-amber-900 ring-amber-200',
    muted: 'bg-navy-50 text-navy-700 ring-navy-200',
  }[tone];
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset', t, className)}>{children}</span>;
}

/** Callout box for info, warnings and urgent-care notes. */
export function Notice({ tone = 'info', title, children, className }: { tone?: 'info' | 'warning' | 'danger' | 'success'; title?: React.ReactNode; children: React.ReactNode; className?: string }) {
  const t = {
    info: 'border-teal-200 bg-teal-50 text-teal-900',
    warning: 'border-amber-200 bg-amber-50 text-amber-900',
    danger: 'border-red-200 bg-red-50 text-red-900',
    success: 'border-green-200 bg-green-50 text-green-900',
  }[tone];
  return (
    <div className={cn('rounded-xl border p-4 text-sm leading-relaxed', t, className)}>
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
