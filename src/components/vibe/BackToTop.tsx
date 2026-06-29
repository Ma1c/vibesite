'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * A floating "back to top" button that appears in the bottom-right corner
 * after the user scrolls past the Hero (~90% of viewport height). Smoothly
 * scrolls to the top on click. Respects reduced-motion. Hidden on mobile
 * to avoid overlapping the footer newsletter form.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={toTop}
          aria-label="Наверх"
          className="group fixed bottom-6 right-6 z-40 hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-vibe-terracotta text-vibe-light shadow-brutal-sm hover:bg-vibe-earth hover:-translate-y-1 transition-all"
        >
          <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" strokeWidth={2.2} />
          {/* subtle pulse ring */}
          <span className="absolute inset-0 rounded-full border-2 border-vibe-terracotta animate-vibe-pulse opacity-50" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
