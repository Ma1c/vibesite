'use client';

import { useState } from 'react';
import { Mail, ArrowRight, Check, Github, Twitter, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (ok) setSubmitted(true);
  };

  return (
    <footer className="relative z-10 mt-auto border-t border-vibe-earth/15 bg-vibe-light/80 backdrop-blur-md">
      {/* marquee */}
      <div className="overflow-hidden border-b border-vibe-earth/10 py-3">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0">
              {[
                'кодинг как чистое творчество',
                '✦',
                'состояние потока',
                '✦',
                'дирижёр кода',
                '✦',
                'вайб вместо рутины',
                '✦',
                'от мысли до деплоя',
                '✦',
              ].map((t, i) => (
                <span
                  key={`${k}-${i}`}
                  className="mx-6 font-mono-tech text-sm uppercase tracking-[0.2em] text-vibe-earth/55"
                >
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        {/* top: brand + newsletter — unified social proof */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start mb-12">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-7 w-7 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-vibe-terracotta" />
                <span className="absolute inset-1.5 rounded-full bg-vibe-light" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-vibe-terracotta animate-vibe-pulse" />
              </span>
              <span className="font-mono-tech text-base tracking-tight text-vibe-earth">
                vibe<span className="text-vibe-terracotta">{'//'}</span>coding
              </span>
            </div>
            <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-vibe-earth/75 max-w-md">
              Цифровое убежище для тех, кто кодит чувствами.
              <br />
              <span className="text-vibe-terracotta font-semibold">Рутина мертва. Да здравствует поток.</span>
            </p>
            {/* social icons — moved here from the bottom bar for a cleaner top section */}
            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Twitter, label: 'Twitter' },
                { icon: MessageCircle, label: 'Discord' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-vibe-earth/15 text-vibe-earth/50 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* newsletter mini-form — unified with social proof (VLM feedback:
              "merge 1 247 разработчиков with the newsletter") */}
          <div className="lg:justify-self-end lg:max-w-sm w-full">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-3">
              вайб-дайджест
            </div>
            {/* unified social proof + CTA — "join 1 247 devs in the flow" */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex -space-x-2">
                {[
                  'bg-vibe-terracotta',
                  'bg-vibe-sage',
                  'bg-vibe-sand',
                  'bg-vibe-earth',
                ].map((c, i) => (
                  <span
                    key={i}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${c} ring-2 ring-vibe-light font-mono-tech text-[10px] font-bold text-vibe-light`}
                  >
                    {['Л', 'М', 'А', 'Н'][i]}
                  </span>
                ))}
              </div>
              <p className="font-mono-tech text-xs text-vibe-earth/65 leading-tight">
                <span className="font-bold text-vibe-earth">1 247</span> разрабов
                <br />
                <span className="text-vibe-terracotta">уже в потоке →</span>
              </p>
            </div>
            {!submitted ? (
              <form onSubmit={onSubmit} className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-vibe-earth/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="твой email..."
                  aria-label="Email для дайджеста"
                  className="w-full rounded-full border-2 border-vibe-earth/15 bg-vibe-light pl-11 pr-14 py-3 font-mono-tech text-sm text-vibe-earth placeholder:text-vibe-earth/40 outline-none transition-all focus:border-vibe-terracotta/50"
                />
                <button
                  type="submit"
                  aria-label="Подписаться"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-vibe-terracotta text-vibe-light hover:bg-vibe-earth transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-3 rounded-full border-2 border-vibe-sage bg-vibe-sage/15 px-5 py-3">
                <Check className="h-4 w-4 text-vibe-sage" strokeWidth={3} />
                <span className="font-mono-tech text-sm text-vibe-earth">ты в списке. первый вайб скоро.</span>
              </div>
            )}
            <p className="mt-3 font-mono-tech text-[11px] text-vibe-earth/45">
              1 письмо в неделю. без спама. отписка в 1 клик.
            </p>
          </div>
        </div>

        {/* divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-vibe-earth/15 to-transparent mb-10" />

        {/* middle: link columns — brand-aligned names */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-3">
              санктуарий
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs text-vibe-earth/70">
              <li><a href="#hero" className="hover:text-vibe-terracotta transition-colors">поток</a></li>
              <li><a href="#manifesto" className="hover:text-vibe-terracotta transition-colors">манифест</a></li>
              <li><a href="#demo" className="hover:text-vibe-terracotta transition-colors">живой пример</a></li>
              <li><a href="#cta" className="hover:text-vibe-terracotta transition-colors">войти</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-3">
              инструментарий
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs text-vibe-earth/70">
              <li><a href="#features" className="hover:text-vibe-terracotta transition-colors">AI-напарник</a></li>
              <li><a href="#features" className="hover:text-vibe-terracotta transition-colors">эстетика потока</a></li>
              <li><a href="#features" className="hover:text-vibe-terracotta transition-colors">быстрый деплой</a></li>
              <li><a href="#stats" className="hover:text-vibe-terracotta transition-colors">телеметрия</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-3">
              эхо потока
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs text-vibe-earth/70">
              <li><a href="#" className="hover:text-vibe-terracotta transition-colors">истории потока</a></li>
              <li><a href="#" className="hover:text-vibe-terracotta transition-colors">промпт-паки</a></li>
              <li><a href="#" className="hover:text-vibe-terracotta transition-colors">вайб-гайды</a></li>
              <li><a href="#" className="hover:text-vibe-terracotta transition-colors">чат сантуария</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-3">
              стек
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs text-vibe-earth/70">
              <li>Next.js 16</li>
              <li>React Three Fiber</li>
              <li>Tailwind CSS 4</li>
              <li>Framer Motion</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-vibe-earth/10">
          <p className="font-mono-tech text-[11px] text-vibe-earth/45">
            © {year} vibe{'//'}coding — все вайбы защищены.
          </p>
          <p className="flex items-center gap-1.5 font-mono-tech text-[11px] text-vibe-earth/45">
            сделано с
            <Heart className="h-3 w-3 text-vibe-terracotta fill-vibe-terracotta" />
            и тёплым кофе
          </p>
        </div>
      </div>
    </footer>
  );
}
