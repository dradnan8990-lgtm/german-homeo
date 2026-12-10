import Link from 'next/link';
import { PlayCircle, Youtube, Instagram, ArrowRight } from 'lucide-react';
import { videos, isVideoVisible, formatDuration } from '@/lib/content/videos';

/** Owner-supplied channel links (status 'reported' in lib/clinic.ts; profile links, not claims). */
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@Thehomeopath07';
const INSTAGRAM = 'https://www.instagram.com/german_homeopath_clinic/';

const ORDER: Record<string, number> = { educational: 0, 'needs-edit': 1, 'not-for-website': 9 };

/**
 * Video strip shown directly under the header on the home page.
 * Only videos allowed by isVideoVisible appear: in production that means published
 * (doctor-approved) videos only; until then the strip shows the channel links.
 */
export default function HomeVideoStrip() {
  const list = videos
    .filter(isVideoVisible)
    .sort((a, b) => ORDER[a.suitability] - ORDER[b.suitability] || (a.platform === 'youtube' ? -1 : 1))
    .slice(0, 8);

  return (
    <section aria-label="Health videos by Dr Adnan Ahmad" className="bg-gray-950 text-white border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="text-base sm:text-lg font-bold">
            Health videos in Hindi by Dr Adnan Ahmad
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-full font-medium">
              <Youtube className="h-4 w-4" /> YouTube
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-gradient-to-r from-fuchsia-600 to-orange-500 hover:opacity-90 px-3 py-1.5 rounded-full font-medium">
              <Instagram className="h-4 w-4" /> Instagram
            </a>
            {list.length > 0 && (
              <Link href="/videos" className="inline-flex items-center gap-1 text-green-300 hover:text-green-200 font-medium px-2">
                All videos <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {list.length > 0 && (
          <ul className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:thin]">
            {list.map((v) => (
              <li key={v.slug} className="snap-start shrink-0 w-56 sm:w-60">
                <Link href={`/videos/${v.slug}`} className="group block rounded-lg overflow-hidden bg-gray-900 border border-gray-800 hover:border-green-500 transition-colors">
                  <div className="relative aspect-video bg-gradient-to-br from-fuchsia-700 to-orange-500 flex items-center justify-center">
                    {v.platform === 'youtube' ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`https://i.ytimg.com/vi/${v.platformId}/mqdefault.jpg`} alt="" className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <Instagram className="h-8 w-8 text-white/80" />
                    )}
                    <PlayCircle className="absolute h-10 w-10 text-white drop-shadow group-hover:scale-110 transition-transform" />
                    {v.durationSec ? (
                      <span className="absolute bottom-1.5 right-1.5 bg-black/75 text-[11px] px-1.5 py-0.5 rounded">{formatDuration(v.durationSec)}</span>
                    ) : (
                      <span className="absolute bottom-1.5 right-1.5 bg-black/75 text-[11px] px-1.5 py-0.5 rounded">Reel</span>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-green-300">{v.title.replace(/ \((Hindi Video|Hindi Reel)\)$/, '')}</p>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-1" lang="hi">{v.titleHi}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="text-[11px] text-gray-500 mt-1">General health education, not a prescription. Do not choose medicines from a video. Emergency: call 112.</p>
      </div>
    </section>
  );
}
