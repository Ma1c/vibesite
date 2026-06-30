'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};
const item = {
  hidden: { opacity: 0, y: 24, rotateX: -8 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-5 sm:px-8 pt-28 pb-20"
      style={{ perspective: '1200px' }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-7xl w-full"
      >
        {/* eyebrow badge */}
        <motion.div variants={item} className="flex items-center gap-3 mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-vibe-earth/25 bg-vibe-light/75 backdrop-blur-sm pl-2 pr-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-vibe-terracotta opacity-70 animate-vibe-pulse" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vibe-terracotta" />
            </span>
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-vibe-earth">
              001 — digital sanctuary
            </span>
          </span>
        </motion.div>

        {/* headline */}
        <motion.h1
          variants={item}
          className="font-sans font-bold leading-[0.94] tracking-tight text-vibe-earth text-[clamp(2.6rem,8.5vw,6.75rem)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          Кодинг как
          <br />
          чистое{' '}
          <span className="relative inline-block">
            <span className="relative z-10 italic text-vibe-terracotta">творчество.</span>
            <span className="absolute left-0 -bottom-1 sm:-bottom-2 h-1.5 sm:h-2 w-full bg-vibe-terracotta rounded-full" />
          </span>
        </motion.h1>

        {/* benefit tagline — concrete value prop (VLM feedback: clarify "10× faster") */}
        <motion.div variants={item} className="mt-4 flex items-center gap-2 font-mono-tech text-sm sm:text-base text-vibe-terracotta font-semibold">
          <span className="inline-block w-8 h-px bg-vibe-terracotta" />
          создавай приложения в 10× быстрее — без синтаксиса, без рутины
        </motion.div>

        {/* subheadline */}
        <motion.p
          variants={item}
          className="mt-5 max-w-xl font-mono-tech text-base sm:text-lg leading-relaxed text-vibe-earth"
        >
          Забудь про синтаксис. Погрузись в{' '}
          <span className="font-semibold text-vibe-terracotta">состояние потока</span>. Твори
          приложения силой мысли и правильного вайба.
          <span className="inline-block w-[0.6em] h-4 ml-1 bg-vibe-terracotta align-middle animate-caret" />
        </motion.p>

        {/* CTA row */}
        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#manifesto"
            className="group relative inline-flex items-center gap-3 rounded-full bg-vibe-terracotta px-7 py-4 text-vibe-light font-mono-tech text-sm uppercase tracking-wider shadow-brutal-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            Поймать флоу
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#features"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-vibe-earth/25 bg-vibe-light/40 backdrop-blur-sm px-6 py-4 font-mono-tech text-sm uppercase tracking-wider text-vibe-earth hover:border-vibe-earth hover:bg-vibe-earth hover:text-vibe-light transition-all"
          >
            что внутри
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </motion.div>

        {/* meta stats row — quick-glance credibility numbers */}
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-6 sm:gap-10">
          {[
            { v: '42сек', l: 'до деплоя' },
            { v: '1 247', l: 'в потоке' },
            { v: '99%', l: 'вайба' },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline gap-2">
              <span className="font-sans font-black text-2xl sm:text-3xl text-vibe-earth tabular-nums">{s.v}</span>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/50">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-vibe-earth"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <span className="relative h-9 w-px bg-vibe-earth/30 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-vibe-terracotta animate-[vibe-scrolldot_1.8s_ease-in-out_infinite]" />
        </span>
      </motion.div>
    </section>
  );
}
