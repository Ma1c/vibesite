'use client';

import { useVibeScrolled } from './store';
import FlowGauge from './FlowGauge';

export default function Nav() {
  const scrolled = useVibeScrolled();

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-md bg-vibe-light/70 border-b border-vibe-earth/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <button
          onClick={() => go('hero')}
          className="group flex items-center gap-2.5 shrink-0"
          aria-label="Vibe Coding — наверх"
        >
          <span className="relative inline-flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-vibe-terracotta transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute inset-1.5 rounded-full bg-vibe-light" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-vibe-terracotta animate-vibe-pulse" />
          </span>
          <span className="font-mono-tech text-sm tracking-tight text-vibe-earth hidden sm:inline">
            vibe<span className="text-vibe-terracotta">{'//'}</span>coding
          </span>
        </button>

        {/* Center: flow % gauge (desktop only) */}
        <div className="hidden md:block">
          <FlowGauge />
        </div>

        {/* Right CTA */}
        <button
          onClick={() => go('cta')}
          className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider px-4 py-2 rounded-full bg-vibe-earth text-vibe-light hover:bg-vibe-terracotta transition-colors shrink-0"
        >
          войти в поток →
        </button>
      </div>
    </header>
  );
}
