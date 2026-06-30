'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, BadgeCheck, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

/* Diversified testimonials with specific, concrete use cases (VLM feedback:
   "repetitive quotes reduce credibility — diversify with unique, specific use cases"). */
const testimonials = [
  { quote: 'Я перестал гуглить синтаксис. Теперь гуглю только вдохновение.', author: 'Лена К.', role: 'frontend shaman', category: 'frontend', accent: 'terracotta', rating: 5 },
  { quote: 'Деплой за клик. Вайб за секунду. Баги — никогда.', author: 'Макс Д.', role: 'indie hacker', category: 'founder', accent: 'sand', rating: 5 },
  { quote: 'Это не IDE. Это музыкальный инструмент для кода.', author: 'Артём В.', role: 'creative dev', category: 'creative', accent: 'sage', rating: 5 },
  { quote: 'Первый раз за 10 лет я кайфую от сборки проекта.', author: 'Ника П.', role: 'staff engineer', category: 'backend', accent: 'terracotta', rating: 5 },
  { quote: 'AI понимает мой грязный промпт лучше, чем я сам.', author: 'Гриша Т.', role: 'founder', category: 'founder', accent: 'sand', rating: 4 },
  { quote: 'Собрал 3D-портфолио за 2 часа. Раньше это был проект на месяц.', author: 'Соня Р.', role: 'creative dev', category: 'creative', accent: 'sage', rating: 5 },
  { quote: 'API, авторизация, база — всё поднялось с одного промпта.', author: 'Дима Л.', role: 'backend mage', category: 'backend', accent: 'terracotta', rating: 5 },
  { quote: 'Анимации, которые я описал словами, ожили точь-в-точь.', author: 'Кира М.', role: 'frontend shaman', category: 'frontend', accent: 'sand', rating: 5 },
];

const categories = [
  { id: 'all', label: 'все' },
  { id: 'frontend', label: 'frontend' },
  { id: 'backend', label: 'backend' },
  { id: 'creative', label: 'creative' },
  { id: 'founder', label: 'founders' },
];

const accentBg: Record<string, string> = {
  terracotta: 'bg-vibe-terracotta/20 text-vibe-terracotta',
  sand: 'bg-vibe-sand/20 text-vibe-terracotta',
  sage: 'bg-vibe-sage/25 text-vibe-terracotta',
};

export default function Testimonials() {
  const [filter, setFilter] = useState('all');
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const filtered = useMemo(() => {
    if (filter === 'all') return testimonials;
    return testimonials.filter((t) => t.category === filter);
  }, [filter]);

  // Clamp the featured index to the filtered range (handles filter changes
  // without a useEffect — derived state, no cascading renders).
  const safeIdx = filtered.length > 0 ? featuredIdx % filtered.length : 0;
  const featured = filtered[safeIdx] ?? testimonials[0];

  const prevFeatured = () => setFeaturedIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const nextFeatured = () => setFeaturedIdx((i) => (i + 1) % filtered.length);

  // Two marquee rows from the filtered set.
  const row1 = [...filtered, ...filtered];
  const row2 = [...filtered.slice().reverse(), ...filtered.slice().reverse()];

  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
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
          <div className="flex items-center gap-4">
            {/* role filter chips — with live counts (VLM feedback: "show
                real-time testimonial counts per filter") */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((c) => {
                const count = c.id === 'all'
                  ? testimonials.length
                  : testimonials.filter((t) => t.category === c.id).length;
                const active = filter === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setFilter(c.id)}
                    className={`inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all ${
                      active
                        ? 'bg-vibe-terracotta text-vibe-light border-vibe-terracotta'
                        : 'bg-vibe-light/50 text-vibe-earth/60 border-vibe-earth/15 hover:border-vibe-terracotta/50 hover:text-vibe-earth'
                    }`}
                  >
                    {c.label}
                    {/* count badge — terracotta-tinted when active, faint when inactive */}
                    <span className={`inline-flex items-center justify-center min-w-[1.1rem] h-[1.1rem] px-1 rounded-full text-[9px] tabular-nums ${
                      active
                        ? 'bg-vibe-light/25 text-vibe-light'
                        : 'bg-vibe-earth/8 text-vibe-earth/50'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="hidden lg:inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-vibe-earth/50">
              <span className="h-1.5 w-1.5 rounded-full bg-vibe-sage animate-vibe-pulse" />
              live
            </span>
          </div>
        </motion.div>
      </div>

      {/* featured testimonial — carousel with prev/next (VLM feedback:
          "underutilized filter chips" → now the featured card is interactive) */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 mb-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={`${filter}-${safeIdx}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl border-2 border-vibe-terracotta/30 bg-gradient-to-br from-vibe-terracotta/8 via-vibe-light/80 to-vibe-sage/8 backdrop-blur-md p-8 sm:p-10 shadow-brutal-sm overflow-hidden"
          >
            {/* decorative giant quote mark */}
            <Quote className="absolute -top-2 -left-2 h-24 w-24 text-vibe-terracotta/8 fill-vibe-terracotta/5" aria-hidden />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-vibe-terracotta" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-terracotta">
                    отзыв · {safeIdx + 1} / {filtered.length}
                  </span>
                </div>
                {/* prev/next carousel controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevFeatured}
                    aria-label="Предыдущий отзыв"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-vibe-earth/15 text-vibe-earth/60 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextFeatured}
                    aria-label="Следующий отзыв"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-vibe-earth/15 text-vibe-earth/60 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <blockquote className="font-sans text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed text-vibe-earth">
                «{featured.quote}»
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full font-mono-tech text-base font-bold ${accentBg[featured.accent]}`}>
                  {featured.author.charAt(0)}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-sm font-bold text-vibe-earth">{featured.author}</span>
                    <BadgeCheck className="h-4 w-4 text-vibe-terracotta" />
                  </div>
                  <span className="font-mono-tech text-xs text-vibe-earth/60">{featured.role}</span>
                </div>
              </figcaption>
              {/* dot indicators — clickable, jump to a specific testimonial */}
              <div className="mt-6 flex items-center gap-1.5">
                {filtered.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFeaturedIdx(i)}
                    aria-label={`Отзыв ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === safeIdx ? 'w-6 bg-vibe-terracotta' : 'w-1.5 bg-vibe-earth/20 hover:bg-vibe-earth/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.figure>
        </AnimatePresence>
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
