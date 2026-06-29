'use client';

import { useEffect, useRef } from 'react';
import { Gauge } from 'lucide-react';

/**
 * A lightweight "flow %" gauge that sits in the nav and tracks scroll depth.
 * Uses a passive scroll listener + rAF to write the percentage directly to
 * the DOM (no React state, no re-renders) — buttery smooth alongside the
 * 3D scene and the ScrollProgress bar.
 *
 * The % maps scroll progress (0→1) to a "flow depth" percentage, giving
 * users a constant sense of how deep they are in the sanctuary — a
 * lightweight re-engagement signal without the removed gamification system.
 */
export default function FlowGauge() {
  const numRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const num = numRef.current;
    const ring = ringRef.current;
    if (!num || !ring) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const clamped = Math.max(0, Math.min(1, p));
      const pct = Math.round(clamped * 100);
      num.textContent = `${pct}`;
      // Conic-gradient ring fill: rotate the gradient's stop with the %.
      // Use rgba() for the track (not var() with opacity — that syntax is invalid).
      ring.style.background = `conic-gradient(#7331FF ${pct * 3.6}deg, rgba(7,8,10,0.10) 0deg)`;
    };

    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hidden md:flex items-center gap-2 font-mono-tech text-[11px] text-vibe-earth/70">
      <span className="relative inline-flex h-7 w-7 items-center justify-center">
        {/* conic-gradient ring */}
        <span
          ref={ringRef}
          className="absolute inset-0 rounded-full"
          style={{ background: 'conic-gradient(var(--vibe-terracotta) 0deg, rgba(7,8,10,0.08) 0deg)' }}
        />
        {/* inner cutout to make it a ring */}
        <span className="absolute inset-[3px] rounded-full bg-vibe-light" />
        <Gauge className="relative h-3 w-3 text-vibe-terracotta" strokeWidth={2.2} />
      </span>
      <span className="tabular-nums font-bold text-vibe-earth">
        <span ref={numRef}>0</span>%
      </span>
      <span className="uppercase tracking-widest text-vibe-earth/50 text-[9px] hidden lg:inline">
        flow
      </span>
    </div>
  );
}
