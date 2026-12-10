'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, Youtube, Instagram, ArrowRight, Clock } from 'lucide-react';

export interface ShowcaseVideo {
  slug: string;
  platformId: string;
  title: string;
  titleHi: string;
  duration: string;
}

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@Thehomeopath07';
const INSTAGRAM = 'https://www.instagram.com/german_homeopath_clinic/';

/**
 * Hero video showcase: a featured player that loads YouTube only when clicked
 * (fast page load, no tracking until the visitor presses play), plus a playlist.
 */
export default function HeroVideoShowcase({ videos }: { videos: ShowcaseVideo[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = videos[active];
  if (!v) return null;

  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-green-500/10 blur-3xl rounded-[3rem] pointer-events-none" aria-hidden />
      <div className="relative rounded-2xl bg-white/[0.04] ring-1 ring-white/10 backdrop-blur-sm p-3 shadow-2xl shadow-black/40">
        {/* Featured player */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.platformId}?autoplay=1&rel=0&modestbranding=1`}
              title={v.title}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full text-left" aria-label={`Play video: ${v.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v.platformId}/hqdefault.jpg`} alt={`Dr Adnan Ahmad explains in Hindi: ${v.title}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-green-700 shadow-xl transition-transform group-hover:scale-110">
                  <span className="absolute inset-0 rounded-full bg-white/50 animate-ping [animation-duration:2s]" />
                  <Play className="relative h-7 w-7 translate-x-0.5 fill-current" />
                </span>
              </span>
              <span className="absolute left-4 right-4 bottom-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
                  <Youtube className="h-3.5 w-3.5" /> Watch · {v.duration}
                </span>
                <span className="mt-2 block text-lg font-semibold leading-snug text-white drop-shadow">{v.title}</span>
                <span className="block text-sm text-gray-300" lang="hi">{v.titleHi}</span>
              </span>
            </button>
          )}
        </div>

        {/* Playlist */}
        {videos.length > 1 && (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {videos.slice(0, 6).map((item, i) => i === active ? null : (
              <button
                key={item.slug}
                type="button"
                onClick={() => { setActive(i); setPlaying(false); }}
                className="group text-left rounded-lg overflow-hidden ring-1 ring-white/10 hover:ring-green-400/70 transition"
                aria-label={`Show video: ${item.title}`}
              >
                <span className="relative block aspect-video">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${item.platformId}/mqdefault.jpg`} alt={`Dr Adnan Ahmad explains in Hindi: ${item.title}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition" loading="lazy" />
                  <span className="absolute bottom-1 right-1 flex items-center gap-0.5 rounded bg-black/75 px-1 text-[10px] text-white"><Clock className="h-2.5 w-2.5" />{item.duration}</span>
                </span>
                <span className="block px-1.5 py-1 text-[11px] leading-tight text-gray-300 line-clamp-2 group-hover:text-white">{item.title}</span>
              </button>
            )).filter(Boolean).slice(0, 3)}
          </div>
        )}

        {/* Channels */}
        <div className="mt-3 flex flex-wrap items-center gap-2 px-1 pb-1 text-sm">
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white hover:bg-red-600 transition-colors">
            <Youtube className="h-4 w-4" /> YouTube
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white hover:bg-gradient-to-r hover:from-fuchsia-600 hover:to-orange-500 transition-colors">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <Link href={`/videos/${v.slug}`} className="ml-auto inline-flex items-center gap-1 font-medium text-green-300 hover:text-green-200">
            Summary &amp; transcript <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
