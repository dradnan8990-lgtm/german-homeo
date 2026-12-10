import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getContent, visibleContent } from '@/lib/content';
import ContentPageView, { contentMetadata } from '@/components/ContentPageView';

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleContent('hi').map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getContent('hi', params.slug);
  return p ? contentMetadata(p) : { title: 'Not found', robots: { index: false } };
}

export default function HindiPage({ params }: { params: { slug: string } }) {
  const p = getContent('hi', params.slug);
  if (!p) notFound();
  return <ContentPageView page={p} />;
}
