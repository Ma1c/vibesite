'use client';

import { useEffect, useSyncExternalStore } from 'react';

/**
 * Vibe Coding — shared mutable state.
 *
 * This is intentionally a plain module-level mutable object (not React state)
 * because the 3D scene reads it inside `useFrame` every frame. Using React
 * state would cause a re-render storm on every scroll / mousemove tick.
 *
 * UI components that need React reactivity subscribe via `useVibeSection`.
 */

export type VibeState = {
  /** Scroll progress across the whole page, 0 → 1. */
  scrollProgress: number;
  /** Raw scroll offset in px. */
  scrollY: number;
  /** Normalized pointer position, -1 → 1 on each axis. */
  mouseX: number;
  mouseY: number;
  /** Currently hovered feature card index, or -1. */
  hoveredFeature: number;
  /** Active section index 0..3 (hero, manifesto, features, cta). */
  section: number;
  /** Whether the user has scrolled past the very top (for nav style). */
  scrolled: boolean;
  /**
   * Energy / intensity of the 3D scene (0 → 1), driven by the floating
   * "vibe frequency" control. Amplifies noise, rotation speed, particle
   * size pulse. Read every frame; not a React value.
   */
  energy: number;
  /**
   * Scroll-progress anchor points (0 → 1) for the 4 morph shapes, derived
   * from the actual centres of the hero / manifesto / features / cta
   * sections. Shape i is fully reached at shapeAnchors[i]. The 3D scene
   * interpolates between consecutive anchors so each section shows its
   * intended shape. Recomputed on scroll/resize.
   */
  shapeAnchors: [number, number, number, number];
  /**
   * Whether the dark "night sanctuary" theme is active. The 3D scene reads
   * this to lift/brighten particle colours for extra glow on dark surfaces.
   * Mirrors the `.vibe-night` class on <html>.
   */
  isNight: boolean;
  /**
   * Count of Vibe Library prompt interactions (chip clicks / 1-4 keys) this
   * session. Feeds the "vibe score" composite metric.
   */
  promptInteractions: number;
  /**
   * Count of times the user shared their vibe score / achievement. Feeds the
   * "vibe ambassador" achievement. Persisted to localStorage (lifetime).
   */
  shareCount: number;
};

/** Even fallback anchors (used before layout is measured / if sections missing). */
const DEFAULT_ANCHORS: [number, number, number, number] = [0, 0.333, 0.667, 1];

export const vibeState: VibeState = {
  scrollProgress: 0,
  scrollY: 0,
  mouseX: 0,
  mouseY: 0,
  hoveredFeature: -1,
  section: 0,
  scrolled: false,
  energy: 0.5,
  shapeAnchors: DEFAULT_ANCHORS,
  isNight: false,
  promptInteractions: 0,
  shareCount: 0,
};

/* ---------- imperative setters (called from event handlers) ---------- */

export function setHoveredFeature(i: number) {
  vibeState.hoveredFeature = i;
}

/** Measure the scroll-progress at which each key section's TOP enters the
 *  viewport. Anchoring shape i here means the morph completes exactly when
 *  section i arrives — so each section shows its intended 3D state. */
function computeShapeAnchors(max: number): [number, number, number, number] {
  if (max <= 0) return DEFAULT_ANCHORS;
  const ids = ['hero', 'manifesto', 'features', 'cta'];
  const tops = ids.map((id) => {
    const el = document.getElementById(id);
    if (!el) return null;
    // Anchor 15% into the section so the shape "locks" just after the
    // section settles (feels more intentional than the very top edge).
    const anchor = el.offsetTop + el.offsetHeight * 0.15;
    return Math.max(0, Math.min(1, anchor / max));
  });
  // Fallback to evenly-spaced anchors for any missing section, but keep
  // ordering strictly increasing so interpolation is well-defined.
  const out: number[] = [];
  let prev = 0;
  for (let i = 0; i < 4; i++) {
    let v = tops[i];
    if (v === null || Number.isNaN(v)) v = i / 3;
    v = Math.max(prev + 0.02, Math.min(1, v));
    if (i === 3) v = 1; // last anchor is always the very bottom
    out.push(v);
    prev = v;
  }
  return out as [number, number, number, number];
}

function recompute() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? window.scrollY / max : 0;
  vibeState.scrollProgress = Math.max(0, Math.min(1, progress));
  vibeState.scrollY = window.scrollY;
  vibeState.shapeAnchors = computeShapeAnchors(max);
  // Active section = the shape anchor closest behind the current progress.
  const a = vibeState.shapeAnchors;
  let section = 0;
  for (let i = 0; i < 4; i++) {
    if (progress >= a[i] - 0.001) section = i;
  }
  vibeState.section = Math.max(0, Math.min(3, section));
  vibeState.scrolled = window.scrollY > 24;
  notify();
}

/* ---------- React subscription for UI bits that need it ---------- */

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribeVibe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** React hook returning the active section index (0..3). Re-renders only on section change. */
export function useVibeSection(): number {
  return useSyncExternalStore(
    subscribeVibe,
    () => vibeState.section,
    () => 0,
  );
}

/** React hook returning whether the page has been scrolled past the top. */
export function useVibeScrolled(): boolean {
  return useSyncExternalStore(
    subscribeVibe,
    () => vibeState.scrolled,
    () => false,
  );
}

/** React hook returning the current vibe energy (0 → 1). */
export function useVibeEnergy(): number {
  return useSyncExternalStore(
    subscribeVibe,
    () => vibeState.energy,
    () => 0.5,
  );
}

/* ---------- hook: wire up global listeners (mount once) ---------- */

export function useVibeScroll() {
  useEffect(() => {
    const onScroll = () => recompute();
    const onMouse = (e: MouseEvent) => {
      vibeState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      vibeState.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => recompute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    // Initialise after mount so layout is measured.
    const id = requestAnimationFrame(recompute);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(id);
    };
  }, []);
}
