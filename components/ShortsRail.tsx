'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X, Youtube } from 'lucide-react';
import { shorts, YT_CHANNEL_SHORTS, type Short } from '@/lib/content/shorts';

/**
 * Compact row of vertical Shorts thumbnails. Nothing from YouTube loads until a card is tapped;
 * then a 9:16 player opens in a lightbox (youtube-nocookie). Arrow keys move between Shorts.
 */
export default function ShortsRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % shorts.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + shorts.length) % shorts.length));
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="relative">
      <div className="flex items-end justify-between mb-3 gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-300">Watch &amp; learn</p>
          <h2 className="text-lg sm:text-xl font-bold text-white">60-second health Shorts<span className="hidden sm:inline"> by Dr Adnan Ahmad</span></h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={YT_CHANNEL_SHORTS}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            <Youtube className="h-4 w-4 text-red-500" /> All Shorts
          </a>
          <button
            type="button"
            aria-label="Scroll Shorts left"
            onClick={() => scrollBy(-1)}
            disabled={!canLeft}
            className="hidden md:grid place-items-center h-9 w-9 rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-30 transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Scroll Shorts right"
            onClick={() => scrollBy(1)}
            disabled={!canRight}
            className="hidden md:grid place-items-center h-9 w-9 rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-30 transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        onScroll={update}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {shorts.map((s, i) => (
          <ShortCard key={s.id} s={s} onOpen={() => setOpen(i)} />
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={shorts[open].label}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setOpen(null)}
        >
          <div className="relative flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Previous Short"
              onClick={() => setOpen((open - 1 + shorts.length) % shorts.length)}
              className="hidden sm:grid place-items-center h-11 w-11 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="relative w-[min(88vw,calc(86vh*9/16))] aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/10">
              <iframe
                key={shorts[open].id}
                src={`https://www.youtube-nocookie.com/embed/${shorts[open].id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&cc_load_policy=1&cc_lang_pref=hi`}
                title={shorts[open].label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <button
              type="button"
              aria-label="Next Short"
              onClick={() => setOpen((open + 1) % shorts.length)}
              className="hidden sm:grid place-items-center h-11 w-11 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute -top-12 right-0 grid place-items-center h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-400 px-4">
            These videos teach about health. They do not replace a doctor. Do not start or stop any medicine on your own.
          </p>
        </div>
      )}
    </div>
  );
}

function ShortCard({ s, onOpen }: { s: Short; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative shrink-0 snap-start w-[118px] sm:w-[132px] aspect-[9/16] rounded-xl overflow-hidden bg-gray-800 ring-1 ring-white/10 hover:ring-green-400/70 focus-visible:ring-2 focus-visible:ring-green-400 outline-none transition"
      aria-label={`Play Short: ${s.label}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/shorts/${s.id}.webp`}
        alt={`Dr Adnan Ahmad explains in Hindi: ${s.label}`}
        loading="lazy"
        decoding="async"
        width={288}
        height={512}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <span className="absolute top-2 left-2 grid place-items-center rounded-full bg-black/55 p-1 text-[10px] font-semibold text-white">
        <Youtube className="h-3 w-3 text-red-500" />
      </span>
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid place-items-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm ring-1 ring-white/40 opacity-90 group-hover:bg-green-500 group-hover:opacity-100 transition">
          <Play className="h-4 w-4 fill-white text-white ml-0.5" />
        </span>
      </span>
      <span className="absolute bottom-0 left-0 right-0 p-2 text-left">
        <span className="block text-[12px] font-semibold leading-tight text-white line-clamp-2">{s.label}</span>
        {s.labelHi && (
          <span lang="hi" className="block text-[10.5px] leading-tight text-gray-300 mt-0.5 line-clamp-1">
            {s.labelHi}
          </span>
        )}
      </span>
    </button>
  );
}
