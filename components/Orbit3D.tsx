'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const items = [
  { label: 'Hair Fall', icon: '💇' },
  { label: 'Piles', icon: '🩹' },
  { label: 'Skin Care', icon: '✨' },
  { label: 'PCOS', icon: '🌸' },
  { label: 'Kidney Stone', icon: '🫘' },
  { label: 'Migraine', icon: '🧠' },
  { label: 'Arthritis', icon: '🦴' },
  { label: 'Asthma', icon: '🫁' },
  { label: 'Acidity', icon: '🩺' },
  { label: 'Anxiety', icon: '💆' },
] as const;

const orbitKeys = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export default function Orbit3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      role="img"
      aria-label="Animated display of conditions discussed in homeopathic consultation"
      className="relative flex items-center justify-center w-full max-w-lg mx-auto h-[26rem] sm:h-[30rem] [perspective:1000px]"
    >
      <div
        className={`relative h-full w-full [transform-style:preserve-3d] ${
          mounted ? 'animate-[spinY_24s_linear_infinite]' : ''
        }`}
      >
        {orbitKeys.map((i) => {
          const angle = (360 / orbitKeys.length) * i;
          const item = items[i];
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 -mt-16 -ml-16 [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${angle}deg) translateZ(190px)` }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center gap-1.5 rounded-2xl border border-green-400/30 bg-white/10 shadow-lg shadow-green-900/40 backdrop-blur-sm [transform:rotateY(-90deg)] hover:[transform:rotateY(0deg)] hover:scale-110 transition-all duration-500">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-semibold text-green-100 text-center px-2">
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full border border-green-400/40 bg-gradient-to-br from-green-600 to-green-800 shadow-2xl shadow-green-900/60 animate-[pulseGlow_3s_ease-in-out_infinite]">
          <Sparkles className="h-7 w-7 text-green-200" />
          <span className="text-lg font-semibold">Ask the</span>
          <span className="text-[11px] font-medium text-green-100 text-center leading-tight px-3">
            clinic
          </span>
        </div>
      </div>
    </div>
  );
}
