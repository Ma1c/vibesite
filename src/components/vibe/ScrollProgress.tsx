'use client';

import { useEffect, useRef } from 'react';

/**
 * A thin gradient progress bar fixed to the very top of the viewport,
 * directly beneath the nav. It mirrors the page scroll progress (0 → 1)
 * in real time and gives the user constant orientation feedback — an
 * elegant replacement for the removed right-side section dots.
 *
 * Uses a direct DOM write inside a passive scroll listener (no React
 * state, no re-renders) so it stays buttery smooth even on the 3D scene.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const glow = glowRef.current;
    if (!bar || !glow) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const clamped = Math.max(0, Math.min(1, p));
      // Scale the bar width + reposition the travelling glow.
      bar.style.transform = `scaleX(${clamped})`;
      glow.style.left = `${clamped * 100}%`;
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
    <div
      aria-hidden
      className="fixed top-16 inset-x-0 z-40 h-[3px] pointer-events-none"
    >
      {/* track */}
      <div className="absolute inset-0 bg-vibe-earth/8" />
      {/* progress fill — scales from left, full-width at 100% */}
      <div
        ref={barRef}
        className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-vibe-terracotta via-vibe-sage to-vibe-terracotta"
        style={{ transform: 'scaleX(0)' }}
      />
      {/* travelling glow that rides the leading edge of the fill */}
      <div
        ref={glowRef}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-vibe-light border-2 border-vibe-terracotta shadow-[0_0_10px_rgba(115,49,255,0.7)] transition-[left] duration-75"
        style={{ left: '0%' }}
      />
    </div>
  );
}
