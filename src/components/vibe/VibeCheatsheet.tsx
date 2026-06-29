'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Sparkles, ShoppingBag, Gamepad2, Newspaper, BarChart3, Clock, Shuffle, Star, ChevronRight } from 'lucide-react';

/* ============================================================
   VibeCheatsheet — a grid of copyable example prompts that
   showcase the range of what vibe coding can build. Each card
   has a category icon, a title, a description, and the actual
   prompt text in a code block with a copy button.
   Round-12 recommendation: "a vibe cheatsheet downloadable
   section (a styled card grid of example prompts users can copy)".
   ============================================================ */

type Prompt = {
  category: string;
  icon: typeof Sparkles;
  title: string;
  desc: string;
  prompt: string;
  accent: 'terracotta' | 'sage' | 'sand' | 'earth';
  complexity: 1 | 2 | 3; // ●○○ / ●●○ / ●●●
  time: string; // estimated build time
};

const prompts: Prompt[] = [
  {
    category: 'лендинг',
    icon: Sparkles,
    title: 'Лендинг для стартапа',
    desc: 'Тёплый, как джаз ночью — с 3D и анимациями.',
    prompt: 'prompt("лендинг для музыкального стартапа, тёплый как джаз ночью, 3D частицы, amber палитра, плавные переходы")',
    accent: 'terracotta',
    complexity: 2,
    time: '~40 сек',
  },
  {
    category: 'e-commerce',
    icon: ShoppingBag,
    title: 'Магазин мерча',
    desc: 'Минималистичный шоп с корзиной и оплатой в один клик.',
    prompt: 'prompt("минималистичный мерч-шоп, монохром + один акцент, корзина в сайдбаре, stripe checkout, 3 товара в ряд")',
    accent: 'sage',
    complexity: 3,
    time: '~2 мин',
  },
  {
    category: 'игра',
    icon: Gamepad2,
    title: 'Мини-игра',
    desc: 'Roguelike в браузере за один промпт.',
    prompt: 'prompt("браузерная roguelike игра, canvas, пиксель-арт, procedural генерация подземелий, инвентарь, бой пошаговый")',
    accent: 'sand',
    complexity: 3,
    time: '~3 мин',
  },
  {
    category: 'блог',
    icon: Newspaper,
    title: 'Блог с MDX',
    desc: 'Кастомные компоненты прямо в markdown.',
    prompt: 'prompt("блог на MDX с подсветкой кода, оглавлением, reading-time, RSS, тёмной темой и кастомными Callout компонентами")',
    accent: 'earth',
    complexity: 1,
    time: '~30 сек',
  },
  {
    category: 'дашборд',
    icon: BarChart3,
    title: 'Аналитика-дашборд',
    desc: 'Live-графики, фильтры, экспорт в CSV.',
    prompt: 'prompt("analytics dashboard, realtime графики (recharts), фильтры по дате/источнику, export CSV, 4 KPI карточки сверху")',
    accent: 'terracotta',
    complexity: 2,
    time: '~90 сек',
  },
  {
    category: 'портфолио',
    icon: Sparkles,
    title: '3D-портфолио',
    desc: 'Интерактивная сцена с эффектом параллакса.',
    prompt: 'prompt("3D портфолио, three.js, scroll-driven камера, частицы реагируют на мышь, секции: works / about / contact")',
    accent: 'sage',
    complexity: 2,
    time: '~60 сек',
  },
];

const accentMap: Record<Prompt['accent'], { bg: string; text: string; border: string; chip: string; bar: string }> = {
  terracotta: { bg: 'bg-vibe-terracotta/10', text: 'text-vibe-terracotta', border: 'hover:border-vibe-terracotta/50', chip: 'bg-vibe-terracotta/10 text-vibe-terracotta', bar: 'bg-vibe-terracotta' },
  sage: { bg: 'bg-vibe-sage/15', text: 'text-vibe-terracotta', border: 'hover:border-vibe-sage/50', chip: 'bg-vibe-sage/15 text-vibe-terracotta', bar: 'bg-vibe-sage' },
  sand: { bg: 'bg-vibe-sand/15', text: 'text-vibe-terracotta', border: 'hover:border-vibe-sand/50', chip: 'bg-vibe-sand/15 text-vibe-terracotta', bar: 'bg-vibe-sand' },
  earth: { bg: 'bg-vibe-earth/8', text: 'text-vibe-earth', border: 'hover:border-vibe-earth/50', chip: 'bg-vibe-earth/8 text-vibe-earth/70', bar: 'bg-vibe-earth' },
};

const complexityLabel = ['●○○', '●●○', '●●●'];
const complexityText = ['легко', 'средне', 'сложно'];

export default function VibeCheatsheet() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>(() => prompts.map((_, i) => i));

  // "Prompt of the Day" — starts deterministic (day-of-year) so it changes
  // daily, but is stateful so the "next" button can cycle it manually.
  const dayOfYearIdx = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
    return dayOfYear % prompts.length;
  }, []);
  const [potdIdx, setPotdIdx] = useState(dayOfYearIdx);
  const potd = prompts[potdIdx];

  const nextPotd = useCallback(() => {
    setPotdIdx((prev) => (prev + 1) % prompts.length);
  }, []);

  const shuffle = useCallback(() => {
    setOrder((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  }, []);

  const copy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for headless / non-secure contexts — no-op.
    }
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx((prev) => (prev === idx ? null : prev)), 1800);
  };

  const copyPotd = async () => {
    try {
      await navigator.clipboard.writeText(potd.prompt);
    } catch {
      // no-op
    }
    setCopiedIdx(-1); // -1 = the POTD card
    setTimeout(() => setCopiedIdx((prev) => (prev === -1 ? null : prev)), 1800);
  };

  return (
    <section id="cheatsheet" className="relative px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              004a — шпаргалка потока
            </div>
            <h2 className="mt-3 font-sans font-bold leading-[1.05] tracking-tight text-vibe-earth text-[clamp(1.9rem,5vw,3.75rem)]">
              Воркшоп{' '}
              <span className="text-vibe-terracotta">промптов</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-mono-tech text-xs sm:text-sm text-vibe-earth/70 max-w-xs leading-relaxed hidden lg:block">
              6 готовых вайбов. скопируй — и запусти свой следующий продукт.
            </p>
            {/* shuffle button — randomizes the card order */}
            <button
              onClick={shuffle}
              className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider px-3 py-2 rounded-full border-2 border-vibe-earth/15 text-vibe-earth/70 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">перемешать</span>
            </button>
          </div>
        </motion.div>

        {/* Prompt of the Day — a large featured banner above the grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
          className="mb-8 relative rounded-2xl border-2 border-vibe-terracotta/40 bg-gradient-to-br from-vibe-terracotta/8 via-vibe-light/80 to-vibe-sage/8 backdrop-blur-md p-5 sm:p-6 overflow-hidden shadow-brutal-sm"
        >
          <span className="absolute left-0 top-0 bottom-0 w-1 bg-vibe-terracotta" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-vibe-terracotta/15 text-vibe-terracotta">
                <Star className="h-6 w-6 fill-vibe-terracotta/20" strokeWidth={1.7} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono-tech text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-vibe-terracotta/15 text-vibe-terracotta">
                    промпт дня
                  </span>
                  <span className="font-mono-tech text-[9px] uppercase tracking-widest text-vibe-earth/40">
                    {potd.category} · {complexityLabel[potd.complexity - 1]} · {potd.time}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-lg text-vibe-earth truncate">{potd.title}</h3>
                <p className="font-mono-tech text-xs text-vibe-earth/65 truncate">{potd.desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <button
                onClick={copyPotd}
                aria-label="Скопировать промпт дня"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-full bg-vibe-terracotta text-vibe-light hover:bg-vibe-earth transition-colors"
              >
                {copiedIdx === -1 ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    <span>скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>скопировать</span>
                  </>
                )}
              </button>
              {/* next-prompt button — cycles the POTD manually (round-15 rec) */}
              <button
                onClick={nextPotd}
                aria-label="Следующий промпт"
                className="inline-flex items-center justify-center h-[2.6rem] w-[2.6rem] rounded-full border-2 border-vibe-earth/15 text-vibe-earth/60 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* prompt card grid — order driven by the shuffle state */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {order.map((origIdx, i) => {
            const p = prompts[origIdx];
            const Icon = p.icon;
            const a = accentMap[p.accent];
            const copied = copiedIdx === origIdx;
            return (
              <motion.article
                key={origIdx}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: i * 0.05, layout: { duration: 0.3 } }}
                className={`group relative rounded-2xl border-2 border-vibe-earth/15 bg-vibe-light/75 backdrop-blur-md p-5 transition-all duration-300 hover:-translate-y-1 ${a.border} hover:shadow-brutal-sm flex flex-col overflow-hidden`}
              >
                {/* colored accent bar on the left edge — visual hierarchy per type */}
                <span className={`absolute left-0 top-0 bottom-0 w-1 ${a.bar}`} />

                {/* icon + category chip */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className={`font-mono-tech text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full ${a.chip}`}>
                    {p.category}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-lg text-vibe-earth">{p.title}</h3>
                <p className="mt-1.5 font-mono-tech text-xs leading-relaxed text-vibe-earth/65 flex-1">
                  {p.desc}
                </p>

                {/* complexity + time meta row — quick-glance scannability */}
                <div className="mt-3 flex items-center gap-3 font-mono-tech text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-vibe-earth/60">
                    <span className="text-vibe-terracotta tracking-tighter">{complexityLabel[p.complexity - 1]}</span>
                    <span className="uppercase tracking-widest text-vibe-earth/45">{complexityText[p.complexity - 1]}</span>
                  </span>
                  <span className="text-vibe-earth/20">·</span>
                  <span className="inline-flex items-center gap-1 text-vibe-earth/55 tabular-nums">
                    <Clock className="h-3 w-3" />
                    {p.time}
                  </span>
                </div>

                {/* prompt code block with copy button */}
                <div className="mt-4 rounded-xl border border-vibe-earth/10 bg-vibe-earth/[0.04] overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-vibe-earth/10 bg-vibe-earth/[0.02]">
                    <span className="font-mono-tech text-[9px] uppercase tracking-widest text-vibe-earth/35">
                      prompt.vibe
                    </span>
                    <button
                      onClick={() => copy(p.prompt, origIdx)}
                      aria-label="Скопировать промпт"
                      className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-wider text-vibe-earth/50 hover:text-vibe-terracotta transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-vibe-sage" strokeWidth={3} />
                          <span className="text-vibe-sage">скопировано</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>копировать</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="px-3 py-2.5 font-mono-tech text-[10.5px] leading-relaxed text-vibe-earth/80 overflow-x-auto whitespace-pre-wrap break-all">
{p.prompt}
                  </pre>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center font-mono-tech text-xs text-vibe-earth/55"
        >
          {'// каждый промпт — отправная точка. допиши свой вайб сверху.'}
        </motion.p>
      </div>
    </section>
  );
}
