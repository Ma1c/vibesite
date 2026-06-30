'use client';

import { motion } from 'framer-motion';

/**
 * A thin organic divider that bridges sections — a gradient hairline
 * with a small terracotta node. Variants: 'line' (centred node) and
 * 'offset' (node left-aligned).
 */
export default function SectionDivider({
  variant = 'line',
  className = '',
}: {
  variant?: 'line' | 'offset';
  className?: string;
}) {
  const justify = variant === 'offset' ? 'justify-start pl-8' : 'justify-center';
  return (
    <div className={`relative flex items-center ${justify} ${className}`} aria-hidden>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full max-w-3xl origin-center bg-gradient-to-r from-transparent via-vibe-earth/25 to-transparent"
      />
      <span className="absolute h-1.5 w-1.5 rounded-full bg-vibe-terracotta/80 animate-vibe-pulse" />
    </div>
  );
}
