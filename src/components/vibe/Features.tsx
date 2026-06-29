'use client';

import { motion } from 'framer-motion';
import { setHoveredFeature } from './store';
import { Sparkles, Palette, Rocket } from 'lucide-react';

/**
 * Mouse-driven 3D parallax tilt. Called on mousemove over a card — calculates
 * the pointer's offset from the card centre and applies a rotateX/rotateY
 * transform directly to the DOM (no React state, no re-renders). The tilt
 * is subtle (±6°) so it feels organic, not gimmicky.
 */
function handleTilt(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / (rect.width / 2); // -1 → 1
  const dy = (e.clientY - cy) / (rect.height / 2); // -1 → 1
  const maxTilt = 6; // degrees
  const ry = dx * maxTilt; // horizontal mouse → rotateY
  const rx = -dy * maxTilt; // vertical mouse → rotateX (inverted)
  el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
}

function resetTilt(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

const features = [
  {
    n: '01',
    icon: Sparkles,
    title: 'AI-Напарник',
    body: 'Нейросеть понимает тебя с полуслова. Пиши промпты, как думаешь.',
    benefit: 'экономит 2+ часа в день на бойлерплейте',
    stat: '~2ч',
    statLabel: 'день',
    tag: 'natural language',
    lines: [
      { t: 'prompt(', c: 'earth' },
      { t: '"мне нужен лендинг вайба"', c: 'sand' },
      { t: ')', c: 'earth' },
    ],
  },
  {
    n: '02',
    icon: Palette,
    title: 'Эстетика Потока',
    body: 'Интерфейсы, которые приятно кастомизировать. Твой терминал — твое искусство.',
    benefit: '12 готовых тем + свой CSS в один клик',
    stat: '12',
    statLabel: 'тем',
    tag: 'your canvas',
    lines: [
      { t: 'theme.', c: 'earth' },
      { t: 'apply(', c: 'earth' },
      { t: '"warm-sanctuary"', c: 'sand' },
      { t: ')', c: 'earth' },
    ],
  },
  {
    n: '03',
    icon: Rocket,
    title: 'Быстрый Деплой',
    body: 'От мысли до готового продукта в один клик. Без боли в консоли.',
    benefit: '42 региона за 42 секунды — edge по умолчанию',
    stat: '42сек',
    statLabel: 'до прод',
    tag: 'ship it',
    lines: [
      { t: 'vibe ', c: 'earth' },
      { t: 'deploy ', c: 'sage' },
      { t: '--prod', c: 'sand' },
      { t: '  ✓', c: 'terracotta' },
    ],
  },
];

const colorMap: Record<string, string> = {
  earth: 'text-vibe-earth',
  sand: 'text-vibe-terracotta',
  sage: 'text-vibe-terracotta',
  terracotta: 'text-vibe-terracotta',
};

export default function Features() {
  return (
    <section
      id="features"
      className="relative min-h-screen flex flex-col justify-center px-5 sm:px-8 py-24"
      style={{ perspective: '1200px' }}
    >
      <div className="mx-auto max-w-7xl w-full">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              003 — инструментарий
            </div>
            <h2 className="mt-3 font-sans font-bold leading-tight tracking-tight text-vibe-earth text-[clamp(1.9rem,5vw,3.75rem)]">
              Три опоры{' '}
              <span className="text-vibe-terracotta">вайба</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm text-vibe-earth/70 max-w-xs leading-relaxed">
            наведи — кристалл оживёт.
            <br />
            двигай мышью — карточка наклонится.
          </p>
        </motion.div>

        {/* cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.article
                key={f.n}
                initial={{ opacity: 0, y: 30, rotateX: -12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={(e) => { setHoveredFeature(-1); resetTilt(e); }}
                onMouseMove={handleTilt}
                style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out' }}
                className="group relative rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-6 hover:border-vibe-terracotta/50 hover:shadow-brutal-sm cursor-default"
              >
                {/* icon + stat badge row — cleaner hierarchy: icon left, stat right */}
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-vibe-terracotta/15 text-vibe-terracotta transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  {/* stat badge — moved up to replace the old number + bottom tag row */}
                  <span className="inline-flex items-baseline gap-1 rounded-lg bg-vibe-sage/15 px-2.5 py-1">
                    <span className="font-sans font-black text-sm text-vibe-terracotta tabular-nums">{f.stat}</span>
                    <span className="font-mono-tech text-[9px] uppercase tracking-wider text-vibe-earth/50">{f.statLabel}</span>
                  </span>
                </div>

                {/* title + number inline — the number now acts as a subtle eyebrow */}
                <div className="flex items-baseline gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/35">{f.n}</span>
                  <h3 className="font-sans font-bold text-xl text-vibe-earth">
                    {f.title}
                  </h3>
                </div>

                {/* body — now includes the benefit inline (was a separate line) */}
                <p className="mt-2 font-mono-tech text-sm leading-relaxed text-vibe-earth/70">
                  {f.body}{' '}
                  <span className="text-vibe-terracotta font-medium">{f.benefit}</span>
                </p>

                {/* code snippet block — simplified header (removed "read-only") */}
                <div className="mt-4 rounded-xl border border-vibe-earth/10 bg-vibe-earth/[0.04] overflow-hidden">
                  <div className="px-3 py-1 border-b border-vibe-earth/10 bg-vibe-earth/[0.02]">
                    <span className="font-mono-tech text-[9px] uppercase tracking-widest text-vibe-earth/35">
                      {f.n === '01' ? 'prompt.ts' : f.n === '02' ? 'theme.config' : 'cli'}
                    </span>
                  </div>
                  <div className="px-3 py-2 font-mono-tech text-[11px] leading-relaxed overflow-x-auto">
                    <span className="text-vibe-earth/30 select-none mr-2">$</span>
                    {f.lines.map((l, k) => (
                      <span key={k} className={colorMap[l.c]}>
                        {l.t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* tag + "try it" button row — VLM feedback: "add a Try it button to reduce friction" */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/55">
                    {f.tag}
                  </span>
                  <a
                    href="#cheatsheet"
                    className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-vibe-terracotta opacity-70 group-hover:opacity-100 transition-opacity"
                  >
                    попробовать
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center font-mono-tech text-xs text-vibe-earth/55"
        >
          {'// каждое нажатие клавиши — нота в твоей симфонии кода'}
        </motion.p>
      </div>
    </section>
  );
}
