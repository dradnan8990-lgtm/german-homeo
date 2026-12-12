import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChevronRight, AlertTriangle, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import { BreadcrumbSchema, VideoSchema } from '@/components/StructuredData';
import { videos, getVideo, isVideoVisible, isVideoLive, isVideoUnreviewed, formatDuration, isoDuration } from '@/lib/content/videos';
import { getDiseaseBySlug } from '@/lib/diseases';
import { STATUS_LABEL } from '@/lib/content';
import { withSeo, trimToWord } from '@/lib/seo/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return videos.filter(isVideoVisible).map((v) => ({ slug: v.slug }));
}

function readTranscript(id: string): string | null {
  try {
    return fs.readFileSync(path.join(process.cwd(), 'content', 'video-transcripts', `${id}.txt`), 'utf8').trim();
  } catch {
    return null;
  }
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const v = getVideo(params.slug);
  if (!v || !isVideoVisible(v)) return { title: 'Not Found' };
  const url = `${siteConfig.url}/videos/${v.slug}`;
  return withSeo(`/videos/${v.slug}`, {
    title: v.title,
    description: trimToWord(v.summary, 155),
    alternates: { canonical: url },
    robots: isVideoLive(v) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: v.title, description: trimToWord(v.summary, 155), url, type: 'video.other', images: [{ url: v.platform === 'youtube' ? `https://i.ytimg.com/vi/${v.platformId}/hqdefault.jpg` : '/images/og-dr-adnan-ahmad.jpg' }] },
  });
}

export default function VideoPage({ params }: { params: { slug: string } }) {
  const v = getVideo(params.slug);
  if (!v || !isVideoVisible(v)) notFound();

  const url = `${siteConfig.url}/videos/${v.slug}`;
  const embedUrl = v.platform === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${v.platformId}?rel=0`
    : `https://www.instagram.com/reel/${v.platformId}/embed`;
  const transcript = v.transcript === 'youtube-auto-hi' ? readTranscript(v.platformId) : null;
  const live = isVideoLive(v);
  const relatedConditions = v.related.filter((r) => !r.includes('/')).map((s) => getDiseaseBySlug(s)).filter(Boolean);
  const relatedGuides = v.related.filter((r) => r.includes('/'));

  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: siteConfig.url },
        { name: 'Videos', url: `${siteConfig.url}/videos` },
        { name: v.title, url },
      ]} />
      {live && transcript && (
        <VideoSchema
          name={v.title}
          description={v.summary}
          url={url}
          embedUrl={embedUrl}
          thumbnailUrl={v.platform === 'youtube' ? `https://i.ytimg.com/vi/${v.platformId}/hqdefault.jpg` : undefined}
          uploadDate={v.publishedOn}
          duration={isoDuration(v.durationSec)}
          transcript={transcript.replace(/^\d\d:\d\d /gm, '')}
        />
      )}

      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-1 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-700">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/videos" className="hover:text-green-700">Videos</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 font-medium line-clamp-1">{v.topic}</span>
          </nav>
        </div>
      </div>

      {!live && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-5xl mx-auto px-4 py-2.5">
            Draft ({STATUS_LABEL[v.status]}, {v.suitability}). Visible only on localhost. Review note: {v.reviewNote}{v.legalFlag ? ` ${v.legalFlag}` : ""}
          </div>
        </div>
      )}

      {live && isVideoUnreviewed(v) && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-5xl mx-auto px-4 py-2.5">
            <strong>Not yet checked by a doctor.</strong> This video page is general education only. Do not choose or take any medicine named in a video without seeing a doctor. If you feel very unwell, go to a hospital or call 112.
          </div>
        </div>
      )}

        <article className="max-w-5xl mx-auto px-4 py-10" lang="en">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{v.title}</h1>
          <p className="text-lg text-gray-600 mt-2" lang="hi">{v.titleHi}</p>
          <p className="text-sm text-gray-500 mt-3">
            Speaker: Dr Adnan Ahmad · Published {v.publishedOn}{v.durationSec ? ` · ${formatDuration(v.durationSec)}` : ''} · Language: Hindi ·{' '}
            <a href={v.url} target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-1">Watch on {v.platform === 'youtube' ? 'YouTube' : 'Instagram'} <ExternalLink className="h-3 w-3" /></a>
          </p>

          <div className={`mt-6 rounded-xl overflow-hidden bg-black ${v.platform === 'youtube' ? 'aspect-video' : 'max-w-sm mx-auto aspect-[9/16]'}`}>
            <iframe src={embedUrl} title={v.title} className="w-full h-full" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>

          <section className="mt-8 bg-green-50 border border-green-200 rounded-xl p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-green-800 mb-2">Summary</h2>
            <p className="text-gray-800 leading-relaxed">{v.summary}</p>
          </section>

          {v.keyPoints.length > 0 && (
            <section className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">What the Video Covers</h2>
              <ul className="space-y-2">
                {v.keyPoints.map((k) => (
                  <li key={k} className="flex gap-3 text-gray-800">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 bg-red-50 border border-red-200 rounded-xl p-5 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-red-800 mb-1">Safety Note</h2>
              <p className="text-red-900 text-sm leading-relaxed">{v.safetyNote}</p>
              <p className="text-red-900 text-xs mt-2">Emergency in India: call 112. <Link href="/guides/when-to-seek-urgent-medical-care" className="underline">Warning signs guide</Link></p>
            </div>
          </section>

          {(relatedConditions.length > 0 || relatedGuides.length > 0) && (
            <section className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Read More</h2>
              <ul className="list-disc pl-6 space-y-1 text-green-700">
                {relatedConditions.map((d) => d && <li key={d.slug}><Link href={`/${d.slug}`} className="underline">{d.name}: symptoms, warning signs and care</Link></li>)}
                {relatedGuides.map((g) => <li key={g}><Link href={`/${g}`} className="underline">{g.replace('guides/', '').replace(/-/g, ' ')}</Link></li>)}
              </ul>
            </section>
          )}

          {v.sources && v.sources.length > 0 && (
            <section className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Sources for the Safety Information</h2>
              <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
                {v.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline text-green-700">{s.title}</a> ({s.publisher}, accessed {s.accessed})</li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Transcript (Hindi)</h2>
            {transcript ? (
              <details className="border border-gray-200 rounded-xl">
                <summary className="cursor-pointer px-4 py-3 font-medium text-gray-800">Show transcript</summary>
                <div className="px-4 pb-4">
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2 mb-3">
                    Auto-generated by YouTube from the video audio. It contains recognition errors and is being checked by the doctor.
                    It includes remedy names mentioned in the video; this is not a prescription.
                  </p>
                  <pre lang="hi" className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed font-sans">{transcript}</pre>
                </div>
              </details>
            ) : (
              <p className="text-gray-600 text-sm">Transcript coming soon. We only publish transcripts made from the actual video audio.</p>
            )}
          </section>
        </article>

      <CTASection variant="banner" title="Questions About This Topic?" subtitle="Contact the clinic to ask about a visit. Bring your reports and a list of your current medicines." />
    </>
  );
}
