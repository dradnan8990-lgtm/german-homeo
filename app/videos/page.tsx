import Link from 'next/link';
import type { Metadata } from 'next';
import { PlayCircle, Clock, AlertTriangle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import CTASection from '@/components/CTASection';
import Changed from '@/components/Changed';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { videos, visibleVideos, isVideoLive, formatDuration } from '@/lib/content/videos';
import { PREVIEW, STATUS_LABEL } from '@/lib/content';

const anyLive = videos.some(isVideoLive);

export const metadata: Metadata = {
  title: 'Health Videos in Hindi by Dr Adnan Ahmad',
  description:
    'Hindi health education videos by Dr Adnan Ahmad, German Homoeopathic Clinic, Prayagraj: arthritis, kidney stones, fatty liver, piles, hair fall, cough, fever and child health, with summaries, transcripts and safety notes.',
  alternates: { canonical: `${siteConfig.url}/videos` },
  robots: anyLive ? { index: true, follow: true } : { index: false, follow: true },
};

const thumb = (v: { platform: string; platformId: string }) =>
  v.platform === 'youtube' ? `https://i.ytimg.com/vi/${v.platformId}/hqdefault.jpg` : null;

export default function VideosPage() {
  const list = visibleVideos();
  const topics = Array.from(new Set(list.map((v) => v.topic)));
  const excluded = videos.filter((v) => v.suitability === 'not-for-website');

  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', url: siteConfig.url }, { name: 'Videos', url: `${siteConfig.url}/videos` }]} />
      <Changed label="New: video library (replaces placeholder gallery)">
        <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">Health Videos in Hindi by Dr Adnan Ahmad</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Short explainers from Dr Adnan Ahmad&apos;s YouTube channel and Instagram. Each page has a plain-language summary,
              the key points with timestamps, a transcript and safety notes on when to see a doctor.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-sm mb-10 flex gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <p>
              Videos are general education, not a diagnosis or prescription. Do not choose or give medicines from a video. Keep taking
              prescribed medicine, and for warning signs see our{' '}
              <Link href="/guides/when-to-seek-urgent-medical-care" className="underline font-medium">urgent care guide</Link> or call 112.
            </p>
          </div>

          {topics.map((topic) => (
            <div key={topic} className="mb-12">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="h-1 w-6 bg-green-600 rounded inline-block" />
                {topic}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {list.filter((v) => v.topic === topic).map((v) => {
                  const t = thumb(v);
                  return (
                    <Link key={v.slug} href={`/videos/${v.slug}`} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-md transition-all">
                      <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                        {t ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={t} alt={`Thumbnail: ${v.title}`} className="w-full h-full object-cover opacity-90" loading="lazy" />
                        ) : (
                          <span className="text-gray-400 text-sm">Instagram reel</span>
                        )}
                        <PlayCircle className="absolute h-12 w-12 text-white drop-shadow" />
                        {v.durationSec && (
                          <span className="absolute bottom-2 right-2 bg-black/75 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
                            <Clock className="h-3 w-3" />{formatDuration(v.durationSec)}
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="font-semibold text-gray-900 group-hover:text-green-700 leading-snug">{v.title}</div>
                        <div className="text-sm text-gray-500 mt-1" lang="hi">{v.titleHi}</div>
                        {PREVIEW && !isVideoLive(v) && (
                          <div className="text-[11px] mt-2 inline-block bg-amber-100 text-amber-800 px-2 py-0.5 rounded">{STATUS_LABEL[v.status]} · {v.suitability}</div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {PREVIEW && excluded.length > 0 && (
            <div className="mt-6 border border-red-200 bg-red-50 rounded-xl p-5 text-sm text-red-900">
              <h2 className="font-bold mb-2">Review note (visible only on localhost): videos kept off the website</h2>
              <ul className="list-disc pl-5 space-y-1">
                {excluded.map((v) => (
                  <li key={v.slug}><a href={v.url} className="underline" target="_blank" rel="noopener noreferrer">{v.originalTitle}</a>: {v.reviewNote}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </Changed>
      <CTASection variant="banner" />
    </>
  );
}
