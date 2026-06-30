'use client';

import { useEffect, useRef } from 'react';

/**
 * Per-section reading-progress indicators.
 *
 * Injects a thin (2px) gradient progress bar at the very top of each
 * `<section>` inside `<main>`. The bar fills from 0→100% as the user
 * scrolls through that section, giving constant "how far am I through
 * this section?" feedback.
 *
 * Uses direct DOM writes inside a passive scroll listener (no React
 * state, no re-renders) — buttery smooth alongside the 3D scene,
 * ScrollProgress bar, and FlowGauge.
 */
export default function SectionProgress() {
  const barsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    if (sections.length === 0) return;

    // Create a progress bar element for each section and prepend it.
    const bars: HTMLDivElement[] = [];
    sections.forEach((sec) => {
      // Skip if the section already has a progress bar (HMR safety).
      if (sec.querySelector('[data-section-progress]')) return;
      const bar = document.createElement('div');
      bar.setAttribute('data-section-progress', 'true');
      bar.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        height: 2px;
        width: 0%;
        background: linear-gradient(to right, var(--vibe-sage), var(--vibe-terracotta));
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 5;
        pointer-events: none;
      `;
      // Ensure the section is positioned so the absolute bar anchors correctly.
      if (getComputedStyle(sec).position === 'static') {
        sec.style.position = 'relative';
      }
      sec.prepend(bar);
      bars.push(bar);
    });

    barsRef.current = bars;

    let raf = 0;
    const update = () => {
      raf = 0;
      const viewportH = window.innerHeight;
      sections.forEach((sec, i) => {
        const bar = bars[i];
        if (!bar) return;
        const rect = sec.getBoundingClientRect();
        // Progress = how much of the section's height has scrolled past
        // the viewport top. 0 when the section's top is at the viewport top,
        // 1 when the section's bottom has reached the viewport top.
        // This works for both tall and short sections (the old formula
        // broke when section height < viewport height).
        const scrolled = Math.max(0, -rect.top);
        const p = Math.max(0, Math.min(1, scrolled / Math.max(1, rect.height)));
        bar.style.width = `${p * 100}%`;
        // Show the bar only when the section is in view.
        const inView = rect.bottom > 0 && rect.top < viewportH;
        bar.style.opacity = inView ? '0.6' : '0';
      });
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
      // Clean up the injected bars.
      bars.forEach((bar) => bar.remove());
    };
  }, []);

  return null;
}
