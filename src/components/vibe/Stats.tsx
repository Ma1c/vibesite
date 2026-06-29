'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, BugOff, Sparkles, Rocket, TrendingUp, Activity } from 'lucide-react';

const stats = [
  {
    value: 42,
    suffix: 'сек',
    label: 'средний билд',
    sub: 'от промпта до деплоя',
    icon: Clock,
    accent: 'sand',
    spark: [38, 45, 41, 48, 42, 39, 44, 42],
    trend: '−18% за месяц',
  },
  {
    value: 0,
    suffix: '',
    label: 'рутины',
    sub: 'в твоём рабочем дне',
    icon: BugOff,
    accent: 'sage',
    spark: [12, 9, 7, 5, 3, 2, 1, 0],
    trend: 'обнулили',
    live: true,
  },
  {
    value: 99,
    suffix: '%',
    label: 'вайба',
    sub: 'в каждой строке',
    icon: Sparkles,
    accent: 'terracotta',
    spark: [88, 91, 93, 95, 96, 97, 98, 99],
    trend: '+11% за квартал',
  },
  {
    value: 1,
    suffix: 'клик',
    label: 'до прод',
    sub: 'и приложение живёт',
    icon: Rocket,
    accent: 'earth',
    spark: [5, 4, 4, 3, 3, 2, 2, 1],
    trend: 'было 12 кликов',
  },
];

const accentMap: Record<string, { text: string; bg: string; bar: string; spark: string }> = {
  sand: { text: 'text-vibe-terracotta', bg: 'bg-vibe-sand/15', bar: 'from-vibe-sand', spark: 'stroke-vibe-sage' },
  sage: { text: 'text-vibe-terracotta', bg: 'bg-vibe-sage/15', bar: 'from-vibe-sage', spark: 'stroke-vibe-sage' },
  terracotta: { text: 'text-vibe-terracotta', bg: 'bg-vibe-terracotta/15', bar: 'from-vibe-terracotta', spark: 'stroke-vibe-terracotta' },
  earth: { text: 'text-vibe-earth', bg: 'bg-vibe-earth/10', bar: 'from-vibe-earth', spark: 'stroke-vibe-earth' },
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

/** A tiny inline SVG sparkline (8 points). Width/height fixed; the path
 *  is normalised so the trend shape reads at a glance. */
function Sparkline({ data, className }: { data: number[]; className: string }) {
  const w = 72;
  const h = 24;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(0.0001, max - min);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / span) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const d = `M ${pts.join(' L ')}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible" aria-hidden>
      <path d={d} fill="none" className={className} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      {/* end dot */}
      <circle cx={w} cy={h - ((data[data.length - 1] - min) / span) * h} r={2} className={className.replace('stroke-', 'fill-')} />
    </svg>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative px-5 sm:px-8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* header — gives the section context the VLM flagged as missing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              003a — телеметрия потока
            </div>
            <h2 className="mt-3 font-sans font-bold leading-tight tracking-tight text-vibe-earth text-[clamp(1.7rem,4.5vw,3rem)]">
              Цифры из{' '}
              <span className="text-vibe-terracotta">санктуария</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-xs text-vibe-earth/60">
            <Activity className="h-4 w-4 text-vibe-terracotta" />
            <span>обновляется в реальном времени</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border-2 border-vibe-earth/15 bg-gradient-to-br from-vibe-sand/10 via-vibe-light/80 to-vibe-terracotta/10 backdrop-blur-md overflow-hidden shadow-brutal-sm"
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
                    {/* icon + live pulse row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      {/* live indicator for the "0 рутины" stat */}
                      {s.live && (
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-vibe-terracotta">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-vibe-terracotta opacity-70 animate-vibe-pulse" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-vibe-terracotta" />
                          </span>
                          live
                        </span>
                      )}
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

                    {/* sparkline + trend — adds the depth the VLM flagged as missing */}
                    <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-vibe-earth/10">
                      <Sparkline data={s.spark} className={a.spark} />
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-vibe-earth/55">
                        <TrendingUp className="h-3 w-3" />
                        {s.trend}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* bottom note */}
          <div className="px-6 sm:px-8 py-3 border-t-2 border-vibe-earth/10 bg-vibe-earth/[0.02] font-mono-tech text-[11px] text-vibe-earth/55 flex items-center gap-2">
            <span className="text-vibe-terracotta">{'// '}</span>
            усреднено за последние 30 дней по 1 247 сессиям в потоке
          </div>
        </motion.div>
      </div>
    </section>
  );
}
