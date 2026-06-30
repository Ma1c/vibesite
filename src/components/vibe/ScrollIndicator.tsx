'use client';

import { useVibeSection } from './store';

const labels = ['поток', 'манифест', 'фичи', 'вход'];

export default function ScrollIndicator() {
  const section = useVibeSection();

  const go = (i: number) => {
    const ids = ['hero', 'manifesto', 'features', 'cta'];
    const el = document.getElementById(ids[i]);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3">
      {labels.map((l, i) => (
        <button
          key={l}
          onClick={() => go(i)}
          className="group flex items-center gap-2"
          aria-label={`Перейти к секции: ${l}`}
        >
          <span
            className={`font-mono-tech text-[10px] uppercase tracking-widest transition-all duration-300 ${
              section === i
                ? 'text-vibe-terracotta opacity-100 translate-x-0'
                : 'text-vibe-earth/50 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
            }`}
          >
            {l}
          </span>
          <span
            className={`block rounded-full transition-all duration-300 ${
              section === i
                ? 'h-6 w-1.5 bg-vibe-terracotta'
                : 'h-1.5 w-1.5 bg-vibe-earth/30 group-hover:bg-vibe-earth/60'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
