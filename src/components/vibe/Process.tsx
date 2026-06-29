'use client';

import { motion } from 'framer-motion';
import { Brain, Wand2, Cpu, Rocket, ChevronRight } from 'lucide-react';

const steps = [
  {
    n: '01',
    icon: Brain,
    title: 'Думаешь',
    desc: 'Формулируешь идею словами. Без ТЗ, без диаграмм — просто мысль.',
    example: '«хочу лендинг как тёплый джаз»',
    code: 'idea.formulate()',
    accent: 'sand',
  },
  {
    n: '02',
    icon: Wand2,
    title: 'Вайбуешь',
    desc: 'Описываешь вайб промптом. AI считывает контекст с полуслова.',
    example: 'prompt("amber glow, slow tempo")',
    code: 'prompt("feels like calm jazz")',
    accent: 'sage',
  },
  {
    n: '03',
    icon: Cpu,
    title: 'Собирается',
    desc: 'Код рождается сам. Компоненты, стили, логика — синхронно.',
    example: '→ 200 модулей за 4 секунды',
    code: 'build → 200 modules',
    accent: 'terracotta',
  },
  {
    n: '04',
    icon: Rocket,
    title: 'Улетает',
    desc: 'Деплой в один клик. Продукт живёт. Ты — в потоке.',
    example: '✓ live в 42 регионах',
    code: 'deploy --prod ✓',
    accent: 'earth',
  },
];

const accentMap: Record<string, { dot: string; bg: string; text: string; border: string; glow: string; bar: string; numBase: string; numHover: string; codeBorder: string }> = {
  sand: { dot: 'bg-vibe-sand', bg: 'bg-vibe-sand/15', text: 'text-vibe-terracotta', border: 'bg-vibe-sand', glow: 'from-vibe-sand/20', bar: 'bg-vibe-sand', numBase: 'text-vibe-sand/20', numHover: 'group-hover/card:text-vibe-sand/40', codeBorder: 'border-l-vibe-sand/70' },
  sage: { dot: 'bg-vibe-sage', bg: 'bg-vibe-sage/20', text: 'text-vibe-terracotta', border: 'bg-vibe-sage', glow: 'from-vibe-sage/20', bar: 'bg-vibe-sage', numBase: 'text-vibe-sage/20', numHover: 'group-hover/card:text-vibe-sage/40', codeBorder: 'border-l-vibe-sage/70' },
  terracotta: { dot: 'bg-vibe-terracotta', bg: 'bg-vibe-terracotta/15', text: 'text-vibe-terracotta', border: 'bg-vibe-terracotta', glow: 'from-vibe-terracotta/20', bar: 'bg-vibe-terracotta', numBase: 'text-vibe-terracotta/20', numHover: 'group-hover/card:text-vibe-terracotta/40', codeBorder: 'border-l-vibe-terracotta/70' },
  earth: { dot: 'bg-vibe-earth', bg: 'bg-vibe-earth/10', text: 'text-vibe-earth', border: 'bg-vibe-earth', glow: 'from-vibe-earth/15', bar: 'bg-vibe-earth', numBase: 'text-vibe-earth/20', numHover: 'group-hover/card:text-vibe-earth/40', codeBorder: 'border-l-vibe-earth/50' },
};

export default function Process() {
  return (
    <section
      id="process"
      className="relative px-5 sm:px-8 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              002b — ритуал
            </div>
            <h2 className="mt-3 font-sans font-bold leading-[1.05] tracking-tight text-vibe-earth text-[clamp(1.9rem,5vw,3.75rem)]">
              Четыре такта{' '}
              <span className="text-vibe-terracotta">потока</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm text-vibe-earth/70 max-w-xs leading-relaxed">
            от мысли до деплоя — один вдох.
            <br />
            без единой строчки рутины.
          </p>
        </motion.div>

        {/* timeline */}
        <div className="relative">
          {/*
            All elements on the bar share the same vertical center (top-10 → 2.5rem
            from the parent top, then -translate-y-1/2 to perfectly centre each
            element on that axis). The gradient line now spans 5%→95% so the
            travelling dot (whose centre travels 6%→94% with its body extending
            ±6px around the centre) always stays well within the line's bounds.
          */}
          {/* connecting line (desktop) — extended gradient with a subtle pulse */}
          <div className="hidden md:block absolute top-10 -translate-y-1/2 left-[5%] right-[5%] h-0.5 rounded-full bg-gradient-to-r from-vibe-sand via-vibe-sage to-vibe-terracotta opacity-60" />
          {/* soft glow underlay following the same path */}
          <div className="hidden md:block absolute top-10 -translate-y-1/2 left-[5%] right-[5%] h-2 -z-0 rounded-full bg-gradient-to-r from-vibe-sand/0 via-vibe-sage/25 to-vibe-terracotta/0 blur-md" />
          {/* animated travelling dot along the line — centred on its `left` anchor */}
          <motion.div
            aria-hidden
            className="hidden md:block absolute top-10 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-vibe-light border-2 border-vibe-terracotta shadow-[0_0_12px_rgba(115,49,255,0.6)] z-10"
            initial={{ left: '6%' }}
            animate={{ left: ['6%', '94%', '6%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="grid md:grid-cols-4 gap-8 md:gap-5 relative">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const a = accentMap[s.accent];
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="relative group"
                >
                  {/* node dot on the line — larger, with ring + accent, vertically centred on the bar */}
                  <div className="hidden md:flex absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <span className={`relative h-5 w-5 rounded-full ${a.dot} ring-4 ring-vibe-light transition-transform duration-300 group-hover:scale-130`}>
                      <span className={`absolute inset-0 rounded-full ${a.dot} animate-vibe-pulse opacity-50`} />
                    </span>
                  </div>

                  {/* flow arrow between cards (desktop) — vertically centred on the bar */}
                  {i < steps.length - 1 && (
                    <ChevronRight className="hidden md:block absolute top-10 -translate-y-1/2 -right-3 z-20 h-5 w-5 text-vibe-earth/30" aria-hidden />
                  )}

                  {/* card — testimonial-style */}
                  <div className="md:pt-24">
                    <div className="group/card relative rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-vibe-terracotta/50 hover:shadow-brutal-sm overflow-hidden">
                      {/* per-step top accent bar — distinct colour for each stage */}
                      <span className={`absolute left-0 right-0 top-0 h-1 ${a.bar}`} />
                      {/* accent glow on hover */}
                      <div className={`pointer-events-none absolute -inset-px opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${a.glow} to-transparent rounded-2xl`} />

                      <div className="relative">
                        {/* large prominent icon + number — the number now uses the step's own accent colour */}
                        <div className="flex items-center justify-between mb-5">
                          <span className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl ${a.bg} ${a.text} transition-all duration-300 group-hover/card:scale-110 group-hover/card:-rotate-3`}>
                            <Icon className="h-7 w-7" strokeWidth={1.8} />
                            {/* pulse ring on hover */}
                            <span className={`absolute inset-0 rounded-2xl ${a.border} opacity-0 group-hover/card:opacity-30 group-hover/card:animate-vibe-pulse`} />
                          </span>
                          <span className={`font-sans font-black text-3xl ${a.numBase} ${a.numHover} transition-colors tabular-nums`}>
                            {s.n}
                          </span>
                        </div>

                        <h3 className="font-sans font-bold text-xl text-vibe-earth">{s.title}</h3>
                        <p className="mt-2 font-mono-tech text-xs leading-relaxed text-vibe-earth/70">
                          {s.desc}
                        </p>

                        {/* relatable example — the concrete cue the VLM flagged as missing */}
                        <p className="mt-2 font-sans text-xs italic text-vibe-terracotta/80">
                          напр. {s.example}
                        </p>

                        {/* code chip with per-step accent left-border */}
                        <div className={`mt-4 rounded-lg bg-vibe-earth/[0.04] border border-vibe-earth/10 border-l-2 ${a.codeBorder} px-3 py-2 font-mono-tech text-[11px] text-vibe-earth/80 overflow-x-auto`}>
                          <span className="text-vibe-terracotta select-none">$ </span>
                          {s.code}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14 text-center font-mono-tech text-xs text-vibe-earth/55"
        >
          {'// цикл повторяется. каждый раз — быстрее.'}
        </motion.p>
      </div>
    </section>
  );
}
