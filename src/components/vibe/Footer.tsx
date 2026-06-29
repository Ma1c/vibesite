'use client';

export default function Footer() {
  const year = new Date().getFullYear();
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

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 grid gap-8 md:grid-cols-3 items-start">
        {/* brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative inline-flex h-6 w-6 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-vibe-terracotta" />
              <span className="absolute inset-1.5 rounded-full bg-vibe-light" />
              <span className="relative h-1 w-1 rounded-full bg-vibe-terracotta" />
            </span>
            <span className="font-mono-tech text-sm tracking-tight text-vibe-earth">
              vibe<span className="text-vibe-terracotta">{'//'}</span>coding
            </span>
          </div>
          <p className="mt-4 font-mono-tech text-xs leading-relaxed text-vibe-earth/55 max-w-xs">
            Цифровое убежище для тех, кто кодит чувствами. Сделано с любовью,
            React Three Fiber и тёплой чашкой кофе.
          </p>
        </div>

        {/* links */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
              навигация
            </div>
            <ul className="mt-3 space-y-2 font-mono-tech text-xs text-vibe-earth/70">
              <li><a href="#hero" className="hover:text-vibe-terracotta transition-colors">поток</a></li>
              <li><a href="#manifesto" className="hover:text-vibe-terracotta transition-colors">манифест</a></li>
              <li><a href="#features" className="hover:text-vibe-terracotta transition-colors">фичи</a></li>
              <li><a href="#cta" className="hover:text-vibe-terracotta transition-colors">войти</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
              стек
            </div>
            <ul className="mt-3 space-y-2 font-mono-tech text-xs text-vibe-earth/70">
              <li>Next.js 16</li>
              <li>React Three Fiber</li>
              <li>Tailwind CSS 4</li>
              <li>Framer Motion</li>
            </ul>
          </div>
        </div>

        {/* palette */}
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
            палитра
          </div>
          <div className="mt-3 flex items-center gap-2">
            {[
              ['#FFFFFF', 'white'],
              ['#07080A', 'black'],
              ['#7331FF', 'purple'],
              ['#FFC01E', 'yellow'],
            ].map(([c, name]) => (
              <div key={c} className="group relative" title={`${name} · ${c}`}>
                <span
                  className="block h-9 w-9 rounded-full border border-vibe-earth/15"
                  style={{ backgroundColor: c }}
                />
                <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono-tech text-[9px] uppercase tracking-wider text-vibe-earth/0 group-hover:text-vibe-earth/70 transition-colors">
                  {name}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono-tech text-[10px] text-vibe-earth/40">
            © {year} vibe//coding — все вайбы защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
