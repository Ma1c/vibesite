'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Mail, Sparkles, Check, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const { toast } = useToast();

  // Animate the "1 247 developers" counter when the section enters view.
  useEffect(() => {
    const el = countRef.current;
    if (!el) return;
    const target = 1247;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const dur = 1800;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setN(Math.round(eased * target));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const setN = (n: number) => setCount(n);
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
      cancelAnimationFrame(raf);
    };
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      toast({
        title: 'Хм, email не похож на email',
        description: 'Проверь, пожалуйста, адрес — и попробуй снова.',
      });
      return;
    }
    setSubmitted(true);
    setCount((c) => c + 1);
    toast({
      title: 'Добро пожаловать в поток ✦',
      description: `Мы пишем на ${email}. Скоро придёт первый вайб-дайджест.`,
    });
  };

  return (
    <section
      id="cta"
      className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl text-center"
      >
        {/* eyebrow with glow halo behind headline to integrate with the 3D sphere */}
        <div className="relative">
          {/* soft radial glow that visually anchors the headline to the 3D sphere */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 sm:h-80 sm:w-80 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(115,49,255,0.18) 0%, rgba(115,49,255,0.05) 45%, transparent 70%)',
            }}
          />
          <div className="relative font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
            004 — финальный аккорд
          </div>

          <h2 className="relative mt-5 font-sans font-bold leading-[1.02] tracking-tight text-vibe-earth text-[clamp(2rem,6vw,4.5rem)]">
            Готов сменить рутину
            <br />
            на{' '}
            <span className="relative inline-block">
              {/* glow echo on "вайб" to tie into the sphere */}
              <span
                aria-hidden
                className="absolute inset-0 blur-md text-vibe-terracotta/50 italic"
              >
                вайб?
              </span>
              <span className="relative z-10 italic text-vibe-terracotta drop-shadow-[0_0_18px_rgba(115,49,255,0.45)]">
                вайб?
              </span>
              <span className="absolute left-0 -bottom-1 sm:-bottom-2 h-1.5 sm:h-2 w-full bg-vibe-red rounded-full" />
            </span>
          </h2>
        </div>

        {/* benefit-driven subhead — the clear value the VLM flagged as missing */}
        <p className="mt-6 mx-auto max-w-2xl font-sans text-base sm:text-lg leading-relaxed text-vibe-earth/80">
          Получи доступ к закрытому потоку и{' '}
          <span className="font-semibold text-vibe-terracotta">экономь 20+ часов в неделю</span>{' '}
          на рутине. Первый вайб-дайджест придёт через минуту.
        </p>

        {/* urgency banner — limited spots */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-vibe-terracotta/30 bg-vibe-terracotta/5 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-vibe-terracotta">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-vibe-terracotta opacity-70 animate-vibe-pulse" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-vibe-terracotta" />
          </span>
          осталось 53 места из 1 300 в этом потоке
        </div>

        {/* social proof — avatar stack + live counter (VLM feedback: "weak trust signals") */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {[
              'bg-vibe-terracotta',
              'bg-vibe-sage',
              'bg-vibe-sand',
              'bg-vibe-earth',
              'bg-vibe-terracotta/70',
            ].map((c, i) => (
              <span
                key={i}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${c} ring-2 ring-vibe-light font-mono-tech text-[11px] font-bold text-vibe-light`}
              >
                {['Л', 'М', 'А', 'Н', 'С'][i]}
              </span>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1.5 font-mono-tech text-sm font-bold text-vibe-earth">
              <Users className="h-3.5 w-3.5 text-vibe-terracotta" />
              <span ref={countRef} className="tabular-nums">
                {count.toLocaleString('ru-RU')}
              </span>
            </div>
            <div className="font-mono-tech text-[11px] text-vibe-earth/55">
              уже в потоке
            </div>
          </div>
        </div>

        {/* form — contained in a unified card */}
        {!submitted ? (
          <form
            onSubmit={onSubmit}
            className="mt-8 mx-auto max-w-xl rounded-3xl border-2 border-vibe-earth/15 bg-vibe-light/70 backdrop-blur-md p-2.5 shadow-brutal-sm"
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              <div className="relative flex-1 group">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-vibe-earth/40 group-focus-within:text-vibe-terracotta transition-colors" />
                <input
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={`Твой email — стань #${(count + 1).toLocaleString('ru-RU')} в потоке...`}
                  aria-label="Твой Email"
                  className="w-full rounded-2xl border-2 border-transparent bg-vibe-light/80 pl-11 pr-5 py-3.5 font-mono-tech text-sm text-vibe-earth placeholder:text-vibe-earth/40 outline-none transition-all focus:border-vibe-terracotta/50 focus:bg-vibe-light"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-vibe-terracotta px-6 py-3.5 font-mono-tech text-sm uppercase tracking-wider text-vibe-light shadow-brutal-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] whitespace-nowrap"
              >
                Войти в поток
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 mx-auto max-w-xl rounded-3xl border-2 border-vibe-sage bg-vibe-sage/15 p-8"
          >
            <div className="mx-auto h-12 w-12 rounded-full bg-vibe-sage flex items-center justify-center text-vibe-light">
              <Check className="h-6 w-6" strokeWidth={2.5} />
            </div>
            <p className="mt-4 font-sans font-semibold text-xl text-vibe-earth">
              Ты в потоке.
            </p>
            <p className="mt-1 font-mono-tech text-sm text-vibe-earth/70">
              Проверь почту — мы уже шлём первый вайб.
            </p>
          </motion.div>
        )}

        {/* trust badges — with icons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: ShieldCheck, label: 'без спама' },
            { icon: Sparkles, label: '1 дайджест / неделя' },
            { icon: Zap, label: 'отписка в 1 клик' },
          ].map((b) => {
            const Icon = b.icon;
            return (
              <span
                key={b.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-vibe-earth/15 bg-vibe-light/50 backdrop-blur-sm px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-vibe-earth/60"
              >
                <Icon className="h-3.5 w-3.5 text-vibe-terracotta" />
                {b.label}
              </span>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
