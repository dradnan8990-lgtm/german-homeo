import type { ReactNode } from 'react';

/**
 * Review aid: outlines new or rewritten sections in pink with a label, so the
 * clinic can see what the SEO work changed. Development / preview only
 * (NODE_ENV !== 'production' or CONTENT_PREVIEW=1). In production it renders
 * the children untouched, with no extra markup.
 */
const SHOW = process.env.NODE_ENV !== 'production' || process.env.CONTENT_PREVIEW === '1';

export default function Changed({ label, children, inline = false }: { label: string; children: ReactNode; inline?: boolean }) {
  if (!SHOW) return <>{children}</>;
  const Tag = inline ? 'span' : 'div';
  return (
    <Tag data-changed={label} className="seo-changed">
      {children}
    </Tag>
  );
}
