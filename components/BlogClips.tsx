'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, Youtube } from 'lucide-react';

export type BlogClip = { id: string; label: string; short?: boolean; videoPage?: string };

/** Click-to-play clips from the clinic's YouTube channel. Nothing loads from YouTube until a tap. */
export default function BlogClips({ clips, lang }: { clips: BlogClip[]; lang?: 'en' | 'hi' }) {
  const shorts = clips.filter((c) => c.short);
  const videos = clips.filter((c) => !c.short);
  return (
    <section aria-labelledby="clips-title" className="not-prose my-8 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Youtube className="h-5 w-5 text-red-600" aria-hidden="true" />
        <h2 id="clips-title" className="text-lg font-bold text-gray-900" lang={lang === 'hi' ? 'hi' : undefined}>
          {lang === 'hi' ? 'वीडियो: डॉ अदनान अहमद से समझें' : 'Watch: Dr Adnan Ahmad explains'}
        </h2>
      </div>
      {videos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {videos.map((c) => (
            <ClipPlayer key={c.id} clip={c} />
          ))}
        </div>
      )}
      {shorts.length > 0 && (
        <div className={`flex flex-wrap gap-4 ${videos.length ? 'mt-4' : ''}`}>
          {shorts.map((c) => (
            <div key={c.id} className="w-[170px] sm:w-[200px]">
              <ClipPlayer clip={c} />
            </div>
          ))}
        </div>
      )}
      <p className="mt-4 text-xs text-gray-500">
        Videos are in Hindi. They teach about health. They do not replace a doctor’s check-up. Do not start or stop any medicine on your own.
      </p>
    </section>
  );
}

function ClipPlayer({ clip }: { clip: BlogClip }) {
  const [playing, setPlaying] = useState(false);
  const ratio = clip.short ? 'aspect-[9/16]' : 'aspect-video';
  const thumb = clip.short ? `/images/shorts/${clip.id}.webp` : `https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg`;
  return (
    <figure>
      <div className={`relative ${ratio} overflow-hidden rounded-xl bg-gray-900`}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0&playsinline=1`}
            title={clip.label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${clip.label}`} className="group absolute inset-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-500">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb} alt={`Dr Adnan Ahmad explains in Hindi: ${clip.label}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 shadow-lg group-hover:bg-green-500 transition">
                <Play className="ml-1 h-6 w-6 fill-green-700 text-green-700 group-hover:fill-white group-hover:text-white" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm font-medium text-gray-800">
        {clip.label}
        {clip.videoPage && (
          <>
            {' · '}
            <Link href={clip.videoPage} className="text-green-700 underline-offset-2 hover:underline">
              Summary and transcript
            </Link>
          </>
        )}
      </figcaption>
    </figure>
  );
}
