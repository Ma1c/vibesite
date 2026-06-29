'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, BugOff, Sparkles, Rocket } from 'lucide-react';

const stats = [
  { value: 42, suffix: 'сек', label: 'средний билд', sub: 'от промпта до деплоя', icon: Clock, accent: 'sand' },
  { value: 0, suffix: '', label: 'рутины', sub: 'в твоём рабочем дне', icon: BugOff, accent: 'sage' },
  { value: 99, suffix: '%', label: 'вайба', sub: 'в каждой строке', icon: Sparkles, accent: 'terracotta' },
  { value: 1, suffix: 'клик', label: 'до прод', sub: 'и приложение живёт', icon: Rocket, accent: 'earth' },
];

const accentMap: Record<string, { text: string; bg: string; bar: string }> = {
  sand: { text: 'text-vibe-terracotta', bg: 'bg-vibe-sand/15', bar: 'from-vibe-sand' },
  sage: { text: 'text-vibe-terracotta', bg: 'bg-vibe-sage/15', bar: 'from-vibe-sage' },
  terracotta: { text: 'text-vibe-terracotta', bg: 'bg-vibe-terracotta/15', bar: 'from-vibe-terracotta' },
  earth: { text: 'text-vibe-earth', bg: 'bg-vibe-earth/10', bar: 'from-vibe-earth' },
};

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      if (to === 0) {
        setN(0);
        return;
      }
      let raf = 0;
      const start = performance.now();
      const dur = 1500;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setN(Math.round(eased * to));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(raf));
    };

    const cleanups: (() => void)[] = [];

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            run();
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border-2 border-vibe-earth/15 bg-gradient-to-br from-vibe-sand/10 via-vibe-light/75 to-vibe-terracotta/10 backdrop-blur-md overflow-hidden shadow-brutal-sm"
        >
          {/* top accent gradient line */}
          <div className="h-1 bg-gradient-to-r from-vibe-sand via-vibe-sage to-vibe-terracotta opacity-70" />

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-vibe-earth/10">
            {stats.map((s, i) => {
              const Icon = s.icon;
              const a = accentMap[s.accent];
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative p-6 sm:p-8 hover:bg-vibe-sage/10 transition-colors group overflow-hidden"
                >
                  {/* hover gradient glow */}
                  <div className={`pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${a.bar} to-transparent`} />

                  <div className="relative">
                    {/* icon */}
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${a.bg} ${a.text} mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>

                    <div className="font-sans font-black text-4xl sm:text-5xl text-vibe-earth leading-none group-hover:text-vibe-terracotta transition-colors">
                      <Counter to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-3 font-mono-tech text-xs uppercase tracking-widest text-vibe-earth/70">
                      {s.label}
                    </div>
                    <div className="mt-1 font-mono-tech text-[11px] text-vibe-earth/45">
                      {s.sub}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
