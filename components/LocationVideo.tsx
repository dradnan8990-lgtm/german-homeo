'use client';

import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

/**
 * Click-to-load Facebook video for a clinic location. Nothing loads from Facebook
 * (no cookies, no scripts) until the visitor taps Play.
 */
export default function LocationVideo({ url, title, credit, durationLabel }: { url: string; title: string; credit: string; durationLabel: string }) {
  const [open, setOpen] = useState(false);
  const embed = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=320`;

  return (
    <div className="mt-4">
      {open ? (
        <div className="w-full max-w-[320px] aspect-[9/16] overflow-hidden rounded-xl border border-gray-200 bg-black">
          <iframe
            src={embed}
            title={title}
            className="h-full w-full"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full max-w-[320px] items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 text-left hover:border-green-400 transition-colors"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
            <Play className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-gray-900">Watch: {title} ({durationLabel})</span>
            <span className="block text-xs text-gray-500">Plays from Facebook when you tap</span>
          </span>
        </button>
      )}
      <p className="mt-2 text-xs text-gray-500">
        {credit}.{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline">
          Open on Facebook <ExternalLink className="h-3 w-3" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
