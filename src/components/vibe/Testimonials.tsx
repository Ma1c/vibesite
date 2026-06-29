'use client';

import { motion } from 'framer-motion';
import { Quote, BadgeCheck } from 'lucide-react';

const testimonials = [
  { quote: 'Я перестал гуглить синтаксис. Теперь гуглю только вдохновение.', author: 'Лена К.', role: 'frontend shaman', accent: 'terracotta', rating: 5 },
  { quote: 'Деплой за клик. Вайб за секунду. Баги — никогда.', author: 'Макс Д.', role: 'indie hacker', accent: 'sand', rating: 5 },
  { quote: 'Это не IDE. Это музыкальный инструмент для кода.', author: 'Артём В.', role: 'creative dev', accent: 'sage', rating: 5 },
  { quote: 'Первый раз за 10 лет я кайфую от сборки проекта.', author: 'Ника П.', role: 'staff engineer', accent: 'terracotta', rating: 5 },
  { quote: 'AI понимает мой грязный промпт лучше, чем я сам.', author: 'Гриша Т.', role: 'founder', accent: 'sand', rating: 4 },
];

const accentBg: Record<string, string> = {
  terracotta: 'bg-vibe-terracotta/20 text-vibe-terracotta',
  sand: 'bg-vibe-sand/20 text-vibe-terracotta',
  sage: 'bg-vibe-sage/25 text-vibe-terracotta',
};

export default function Testimonials() {
  // Two rows: row 1 scrolls left, row 2 scrolls right (reverse via animation-delay trick).
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()];

  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between gap-6"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              003b — эхо потока
            </div>
            <h2 className="mt-3 font-sans font-bold leading-tight tracking-tight text-vibe-earth text-[clamp(1.7rem,4.5vw,3rem)]">
              Голоса из{' '}
              <span className="text-vibe-terracotta">санктуария</span>
            </h2>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-vibe-earth/50">
            <span className="h-1.5 w-1.5 rounded-full bg-vibe-sage animate-vibe-pulse" />
            live
          </span>
        </motion.div>
      </div>

      {/* edge fades */}
      <div className="relative space-y-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-vibe-light to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-vibe-light to-transparent z-10" />

        {/*
          Each marquee row has `overflow-hidden` for horizontal clipping but
          also `py-4 -my-4` so cards still have vertical breathing room when
          they lift on hover (hover:-translate-y-1) — this prevents the top
          of the review card from being clipped on hover.
        */}
        {/* marquee row 1 (left → right) */}
        <div className="overflow-hidden py-4 -my-4">
          <div className="flex gap-5 animate-marquee w-max">
            {row1.map((t, i) => (
              <TestimonialCard key={`r1-${i}`} t={t} />
            ))}
          </div>
        </div>

        {/* marquee row 2 (right → left, via reverse animation) */}
        <div className="overflow-hidden py-4 -my-4">
          <div
            className="flex gap-5 w-max"
            style={{ animation: 'vibe-marquee 36s linear infinite reverse' }}
          >
            {row2.map((t, i) => (
              <TestimonialCard key={`r2-${i}`} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="group w-[19rem] sm:w-[22rem] shrink-0 rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-vibe-terracotta/50 hover:shadow-brutal-sm">
      {/* quote icon + rating */}
      <div className="flex items-center justify-between mb-3">
        <Quote className="h-5 w-5 text-vibe-terracotta/40 fill-vibe-terracotta/10" />
        <span className="flex gap-0.5" aria-label={`${t.rating} из 5`}>
          {Array.from({ length: 5 }).map((_, k) => (
            <span
              key={k}
              className={`text-xs ${k < t.rating ? 'text-vibe-terracotta' : 'text-vibe-earth/15'}`}
            >
              ✦
            </span>
          ))}
        </span>
      </div>

      <blockquote className="font-sans text-base sm:text-lg leading-relaxed text-vibe-earth">
        {t.quote}
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3">
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-mono-tech text-xs font-bold ${accentBg[t.accent]}`}>
          {t.author.charAt(0)}
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex items-center gap-1">
            <span className="block font-mono-tech text-sm font-semibold text-vibe-earth truncate">{t.author}</span>
            <BadgeCheck className="h-3.5 w-3.5 text-vibe-terracotta shrink-0" />
          </span>
          <span className="block font-mono-tech text-[11px] text-vibe-earth/55 truncate">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
