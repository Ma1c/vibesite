'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -10 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative px-5 sm:px-8 py-24 sm:py-32"
      style={{ perspective: '1200px' }}
    >
      <div className="mx-auto max-w-5xl w-full">
        {/* index row */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-terracotta">
            002 — манифест
          </div>
          <div className="h-px flex-1 max-w-16 bg-vibe-earth/20" />
        </motion.div>

        {/* headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans font-bold leading-[1.02] tracking-tight text-vibe-earth text-[clamp(2rem,5.5vw,4.5rem)]"
        >
          Что такое{' '}
          <span className="text-vibe-terracotta">Vibe Coding?</span>
        </motion.h2>

        {/* body text — simple, beautiful */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-8 max-w-3xl space-y-6"
        >
          <p className="font-sans text-lg sm:text-xl md:text-2xl leading-relaxed text-vibe-earth/85">
            Это новый слой разработки. Когда ИИ берет на себя рутину, ты
            становишься{' '}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-vibe-terracotta">дирижёром кода</span>
              <span className="absolute left-0 -bottom-1 h-1.5 w-full bg-vibe-terracotta rounded-full" />
            </span>
            .
          </p>
          <p className="font-sans text-base sm:text-lg leading-relaxed text-vibe-earth/70">
            Никаких бесконечных поисков багов — только чистая концепция, музыка
            в наушниках и работающая идея за минуты.
          </p>
        </motion.div>

        {/* side-by-side before/after code comparison — the visual the VLM flagged as missing.
            Now with explanation captions + a transition arrow between the cards. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 max-w-4xl"
        >
          {/* explanation caption row above the cards */}
          <div className="flex items-center justify-between mb-3 font-mono-tech text-[11px] uppercase tracking-widest text-vibe-earth/50">
            <span>ручная сборка · боль</span>
            <span className="text-vibe-terracotta hidden sm:inline">— vibe →</span>
            <span>AI-дирижёр · поток</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 relative">
            {/* БЫЛО — the old way (red-tinted = painful) */}
            <div className="relative rounded-2xl border-2 border-red-500/20 bg-vibe-light overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-red-500/15 bg-red-500/[0.03]">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-red-500/70">
                  <span className="text-red-500">✗</span>
                  было
                </span>
                <span className="font-mono-tech text-[10px] text-red-500/50 tabular-nums">~3 часа</span>
              </div>
              <pre className="p-4 font-mono-tech text-[11px] leading-relaxed text-red-900/45 overflow-x-auto whitespace-pre">
{`✗ mkdir app && cd app
✗ npm init -y
✗ npm i react next tailwind...
✗ touch 47 files
✗ fix import errors...
✗ google "css center div"
✗ debug hydration mismatch
✗ git commit -m "wip"
✗ repeat × 12
✗ deploy → fail → retry`}
              </pre>
              <div className="px-4 py-2 border-t border-red-500/15 bg-red-500/[0.03] font-mono-tech text-[10px] text-red-500/55">
                47 файлов руками · 12 итераций отладки
              </div>
            </div>

            {/* СТАЛО — the vibe way (green-tinted = flow) */}
            <div className="relative rounded-2xl border-2 border-vibe-terracotta bg-vibe-terracotta overflow-hidden shadow-brutal-sm">
              <div className="flex items-center justify-between px-4 py-2 border-b border-vibe-light/20">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-vibe-light/80">
                  <span className="text-emerald-300">✓</span>
                  стало
                </span>
                <span className="font-mono-tech text-[10px] text-vibe-light/70 tabular-nums">~42 сек</span>
              </div>
              <pre className="p-4 font-mono-tech text-[11px] leading-relaxed text-vibe-light overflow-x-auto whitespace-pre">
{`✓ vibe init --sanctuary
✓ prompt("лендинг как джаз")
✓ assembling 200 modules
✓ styling + motion + 3D
✓ responsive + a11y
✓ vibe deploy --prod
✓ live in 42 regions

flow: ∞   bugs: 0`}
              </pre>
              <div className="px-4 py-2 border-t border-vibe-light/20 font-mono-tech text-[10px] text-emerald-300/80">
                ✓ 1 промпт · 200 модулей · 0 багов
              </div>
            </div>

            {/* centre transition arrow (desktop only) */}
            <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-vibe-light border-2 border-vibe-terracotta text-vibe-terracotta shadow-brutal-sm pointer-events-none">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* quote card — same design as testimonials */}
        <motion.figure
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10%' }}
          className="group mt-12 w-full max-w-2xl rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-vibe-terracotta/50 hover:shadow-brutal-sm"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center justify-between mb-3">
            <Quote className="h-5 w-5 text-vibe-terracotta/40 fill-vibe-terracotta/10" />
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
              манифест · 001
            </span>
          </div>

          <blockquote className="font-sans text-xl sm:text-2xl leading-relaxed text-vibe-earth">
            «Ты больше не пишешь код. Ты дирижируешь им.»
          </blockquote>

          <figcaption className="mt-5 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-vibe-terracotta/15 text-vibe-terracotta font-mono-tech text-xs font-bold">
              V
            </span>
            <span className="flex-1 min-w-0">
              <span className="block font-mono-tech text-sm font-semibold text-vibe-earth">
                vibe//coding
              </span>
              <span className="block font-mono-tech text-[11px] text-vibe-earth/55">
                манифест потока
              </span>
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
