'use client';

import { motion } from 'framer-motion';
import { setHoveredFeature } from './store';
import { Sparkles, Palette, Rocket } from 'lucide-react';

const features = [
  {
    n: '01',
    icon: Sparkles,
    title: 'AI-Напарник',
    body: 'Нейросеть понимает тебя с полуслова. Пиши промпты, как думаешь.',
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
            наведи на карточку — кристалл за ней оживёт.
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
                onMouseLeave={() => setHoveredFeature(-1)}
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-vibe-terracotta/50 hover:shadow-brutal-sm cursor-default"
              >
                {/* icon + index row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-vibe-terracotta/15 text-vibe-terracotta transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
                    {f.n}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-xl text-vibe-earth">
                  {f.title}
                </h3>
                <p className="mt-2 font-mono-tech text-sm leading-relaxed text-vibe-earth/70">
                  {f.body}
                </p>

                {/* code snippet block */}
                <div className="mt-4 rounded-xl border border-vibe-earth/10 bg-vibe-earth/[0.04] px-3 py-2 font-mono-tech text-[11px] leading-relaxed overflow-x-auto">
                  <span className="text-vibe-earth/30 select-none mr-2">$</span>
                  {f.lines.map((l, k) => (
                    <span key={k} className={colorMap[l.c]}>
                      {l.t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/55">
                    {f.tag}
                  </span>
                  <span className="font-mono-tech text-xs text-vibe-terracotta opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    explore →
                  </span>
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
