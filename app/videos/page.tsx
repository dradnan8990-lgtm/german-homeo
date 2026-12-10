import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';

/**
 * The previous gallery embedded placeholder YouTube IDs that were not clinic videos.
 * This page stays noindex until real clinic videos (with ownership, transcript, speaker
 * and date) are added — see CONTENT_TEMPLATES.md "Video transcript page".
 */
export const metadata: Metadata = {
  title: 'Videos – German Homoeopathic Clinic',
  description: 'Health education videos from German Homoeopathic Clinic, Prayagraj. Coming soon.',
  alternates: { canonical: `${siteConfig.url}/videos` },
  robots: { index: false, follow: true },
};

export default function VideosPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Videos</h1>
          <p className="text-gray-300">Short health education videos with full transcripts are being prepared.</p>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 py-12 text-gray-700 space-y-4">
        <p>Until then, read our <Link href="/guides" className="text-green-700 underline">patient guides</Link>, including{' '}
          <Link href="/guides/first-homeopathy-consultation" className="text-green-700 underline">what happens at a first consultation</Link>.</p>
      </section>
      <CTASection variant="banner" />
    </>
  );
}
