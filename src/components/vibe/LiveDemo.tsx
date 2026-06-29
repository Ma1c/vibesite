'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Check, Sparkles, ArrowRight, Copy } from 'lucide-react';

/* ============================================================
   LiveDemo — an animated terminal that "types out" a real
   vibe coding session on a loop, mirroring the 4-takt flow:
     1. Думаешь   — idea.formulate()
     2. Вайбуешь   — prompt("feels like calm jazz")
     3. Собирается — build → 200 modules
     4. Улетает    — deploy --prod ✓
   The terminal types character-by-character, advances through
   the 4 phases, shows live "build" progress, and restarts.
   Pause-on-hover lets users read at their own pace.
   ============================================================ */

type Line = {
  text: string;
  type: 'prompt' | 'output' | 'success' | 'comment' | 'error' | 'generated';
  typed?: boolean; // true → type char-by-char; false → appear instantly
};

const SCRIPT: Line[] = [
  { text: '$ vibe init --sanctuary', type: 'prompt', typed: true },
  { text: '✓Initializing flow state...', type: 'output' },
  { text: '✓ AI copilot connected (glm-4.6)', type: 'output' },
  { text: '', type: 'output' },
  { text: '# 01 — Думаешь', type: 'comment' },
  { text: '$ idea.formulate()', type: 'prompt', typed: true },
  { text: '→ лендинг для музыкантов. тёплый, как джаз ночью.', type: 'output' },
  { text: '', type: 'output' },
  { text: '# 02 — Вайбуешь', type: 'comment' },
  { text: '$ prompt("feels like calm jazz, amber glow, slow tempo")', type: 'prompt', typed: true },
  { text: '↳ parsing vibe... mood=amber tempo=slow energy=0.6', type: 'output' },
  { text: '↳ generating layout / palette / typography / motion', type: 'output' },
  { text: '', type: 'output' },
  { text: '# 03 — Собирается', type: 'comment' },
  { text: '$ vibe build', type: 'prompt', typed: true },
  { text: 'compiling 200 modules...', type: 'output' },
  { text: '  → generated: components/Hero.tsx', type: 'generated' },
  { text: '  → generated: components/Manifesto.tsx', type: 'generated' },
  { text: '  → generated: components/Process.tsx', type: 'generated' },
  { text: '  → generated: components/CTA.tsx', type: 'generated' },
  { text: '  → generated: styles/globals.css', type: 'generated' },
  { text: '✓ Hero + Manifesto + Process + CTA assembled', type: 'success' },
  { text: '✓ 3D particle morph bound to scroll', type: 'success' },
  { text: '✓ responsive / a11y / lighthouse 100', type: 'success' },
  { text: '', type: 'output' },
  { text: '# 04 — Улетает', type: 'comment' },
  { text: '$ vibe deploy --prod', type: 'prompt', typed: true },
  { text: 'uploading to edge (42 regions)...', type: 'output' },
  { text: '✓ live at https://jazz-vibe.app  (42сек)', type: 'success' },
  { text: '', type: 'output' },
  { text: 'flow state: ∞   bugs: 0   вайб: 99%', type: 'success' },
  { text: '↻ restart в 3...', type: 'comment' },
];

const PHASES = [
  { label: 'Думаешь', sub: 'идея → слова', icon: '🧠', accent: 'sand' },
  { label: 'Вайбуешь', sub: 'слова → промпт', icon: '✨', accent: 'sage' },
  { label: 'Собирается', sub: 'промпт → код', icon: '⚙', accent: 'terracotta' },
  { label: 'Улетает', sub: 'код → прод', icon: '🚀', accent: 'earth' },
] as const;

const accentRing: Record<string, string> = {
  sand: 'border-vibe-sage/40 bg-vibe-sage/10 text-vibe-earth',
  sage: 'border-vibe-sage/40 bg-vibe-sage/15 text-vibe-earth',
  terracotta: 'border-vibe-terracotta/40 bg-vibe-terracotta/10 text-vibe-terracotta',
  earth: 'border-vibe-earth/30 bg-vibe-earth/5 text-vibe-earth',
};

const lineStyles: Record<Line['type'], string> = {
  prompt: 'text-vibe-earth',
  output: 'text-vibe-earth/65',
  success: 'text-vibe-sage',
  comment: 'text-vibe-terracotta/80 italic',
  error: 'text-red-500',
  generated: 'text-vibe-terracotta/70',
};

/** Compute which of the 4 phases the given visible-line index falls into. */
function phaseForLine(visibleCount: number): number {
  // Phase boundaries = indices of the "# 0N — ..." comment lines.
  // Find the last phase-comment we've passed.
  let phase = 0;
  for (let i = 0; i < visibleCount && i < SCRIPT.length; i++) {
    if (SCRIPT[i].text.startsWith('# 0')) phase = Math.min(3, Number(SCRIPT[i].text[3]) - 1);
  }
  return phase;
}

export default function LiveDemo() {
  const [visible, setVisible] = useState(0); // how many script lines are shown
  const [typed, setTyped] = useState(''); // current typing buffer for the last line
  const [paused, setPaused] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0); // 0..100 for the build bar
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // The example prompt users can copy to try vibe coding themselves.
  const examplePrompt = 'prompt("feels like calm jazz, amber glow, slow tempo")';

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(examplePrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for headless / non-secure contexts — no-op.
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  // Drive the typing animation. Loops through the script, then restarts.
  useEffect(() => {
    if (paused) return;
    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const typeLine = (idx: number) => {
      if (cancelled) return;
      if (idx >= SCRIPT.length) {
        // Restart after a pause.
        timeout = setTimeout(() => {
          setVisible(0);
          setTyped('');
          setBuildProgress(0);
          typeLine(0);
        }, 2800);
        return;
      }
      const line = SCRIPT[idx];
      if (line.typed && line.text) {
        // Type character-by-character.
        let i = 0;
        const tick = () => {
          if (cancelled) return;
          i++;
          setTyped(line.text.slice(0, i));
          if (i < line.text.length) {
            timeout = setTimeout(tick, 22 + Math.random() * 30);
          } else {
            // Line finished typing → commit to visible, advance.
            timeout = setTimeout(() => {
              setVisible(idx + 1);
              setTyped('');
              // If this is the "compiling 200 modules..." line, animate the build bar.
              if (line.text.includes('compiling')) {
                animateBuild(idx + 1);
              } else {
                advance(idx + 1);
              }
            }, 180);
          }
        };
        tick();
      } else {
        // Appear instantly.
        timeout = setTimeout(() => {
          setVisible(idx + 1);
          advance(idx + 1);
        }, line.text === '' ? 120 : 280);
      }
    };

    const advance = (nextIdx: number) => {
      timeout = setTimeout(() => typeLine(nextIdx), 220);
    };

    const animateBuild = (nextIdx: number) => {
      let p = 0;
      const step = () => {
        if (cancelled) return;
        p += 4 + Math.random() * 8;
        setBuildProgress(Math.min(100, p));
        if (p < 100) {
          timeout = setTimeout(step, 60);
        } else {
          timeout = setTimeout(() => {
            advance(nextIdx);
          }, 300);
        }
      };
      step();
    };

    typeLine(visible === 0 ? 0 : visible);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [paused]);

  // Auto-scroll the terminal to keep the latest line in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visible, typed, buildProgress]);

  const currentPhase = useMemo(() => phaseForLine(visible), [visible]);

  return (
    <section
      id="demo"
      className="relative px-5 sm:px-8 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              002c — живой пример
            </div>
            <h2 className="mt-3 font-sans font-bold leading-[1.05] tracking-tight text-vibe-earth text-[clamp(1.9rem,5vw,3.75rem)]">
              Один промпт.{' '}
              <span className="text-vibe-terracotta">Целый продукт.</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm text-vibe-earth/70 max-w-xs leading-relaxed">
            смотри, как мысль превращается в деплой.
            <br />
            наведи, чтобы поставить на паузу.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_280px] gap-6">
          {/* terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative rounded-2xl border-2 border-vibe-earth/20 bg-vibe-light/95 backdrop-blur-md shadow-brutal-sm overflow-hidden"
          >
            {/* title bar */}
            <div className="flex items-center justify-between px-4 h-11 border-b-2 border-vibe-earth/15 bg-vibe-earth/[0.03]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-vibe-terracotta/80" />
                <span className="h-3 w-3 rounded-full bg-vibe-sage/80" />
                <span className="h-3 w-3 rounded-full bg-vibe-earth/30" />
              </div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] text-vibe-earth/60">
                <Terminal className="h-3.5 w-3.5" />
                <span>vibe — zsh</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40">
                  {paused ? '⏸ paused' : '● live'}
                </span>
                {/* copy-to-clipboard button — grabs the example prompt */}
                <button
                  onClick={copyPrompt}
                  aria-label="Скопировать промпт"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-vibe-earth/15 text-vibe-earth/60 hover:text-vibe-terracotta hover:border-vibe-terracotta/50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-vibe-sage" strokeWidth={3} />
                      <span className="text-vibe-sage">скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span className="hidden sm:inline">промпт</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* terminal body */}
            <div
              ref={scrollRef}
              className="h-[420px] sm:h-[460px] overflow-y-auto p-5 font-mono-tech text-[12.5px] sm:text-[13px] leading-[1.7] scroll-smooth"
            >
              {SCRIPT.slice(0, visible).map((l, i) => (
                <div key={i} className={`whitespace-pre-wrap ${lineStyles[l.type]}`}>
                  {l.text || '\u00A0'}
                </div>
              ))}
              {/* current typing line */}
              {visible < SCRIPT.length && SCRIPT[visible].typed && (
                <div className={`whitespace-pre-wrap ${lineStyles[SCRIPT[visible].type]}`}>
                  {typed}
                  <span className="inline-block w-2 h-4 ml-0.5 bg-vibe-terracotta align-middle animate-caret" />
                </div>
              )}

              {/* build progress bar (shown while compiling) */}
              {buildProgress > 0 && buildProgress < 100 && (
                <div className="mt-2 flex items-center gap-3">
                  <Cpu className="h-3.5 w-3.5 text-vibe-terracotta animate-pulse" />
                  <div className="flex-1 h-1.5 rounded-full bg-vibe-earth/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-vibe-sage to-vibe-terracotta transition-[width] duration-75"
                      style={{ width: `${buildProgress}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-vibe-earth/60 tabular-nums">
                    {Math.round(buildProgress)}%
                  </span>
                </div>
              )}

              {/* restart hint at the end */}
              {visible >= SCRIPT.length && (
                <div className="mt-3 flex items-center gap-2 text-vibe-earth/50">
                  <Sparkles className="h-3.5 w-3.5 text-vibe-terracotta" />
                  <span className="text-[11px]">{'// цикл повторяется. каждый раз — быстрее.'}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* phase rail — shows the 4 takts lighting up in sync with the terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex lg:flex-col gap-3"
          >
            {PHASES.map((p, i) => {
              const active = currentPhase === i;
              const done = currentPhase > i;
              return (
                <div key={p.label} className="flex lg:flex-col items-center gap-3 flex-1">
                  <div
                    className={`relative rounded-xl border-2 p-4 transition-all duration-300 w-full ${
                      active
                        ? `${accentRing[p.accent]} scale-[1.02] shadow-brutal-sm`
                        : done
                          ? 'border-vibe-earth/15 bg-vibe-light/60 opacity-70'
                          : 'border-vibe-earth/10 bg-vibe-light/40 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl ${active ? '' : 'grayscale'}`}>{p.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-tech text-[10px] text-vibe-earth/50">
                            0{i + 1}
                          </span>
                          {done && <Check className="h-3 w-3 text-vibe-sage" strokeWidth={3} />}
                          {active && (
                            <span className="font-mono-tech text-[10px] text-vibe-terracotta uppercase tracking-wider animate-vibe-pulse">
                              now
                            </span>
                          )}
                        </div>
                        <div className={`font-sans font-bold text-sm ${active ? 'text-vibe-earth' : 'text-vibe-earth/70'}`}>
                          {p.label}
                        </div>
                        {/* subtitle — the clear flow label the VLM flagged as missing */}
                        <div className={`font-mono-tech text-[10px] ${active ? 'text-vibe-terracotta' : 'text-vibe-earth/40'}`}>
                          {p.sub}
                        </div>
                      </div>
                    </div>
                    {/* progress underline for the active phase */}
                    {active && (
                      <motion.div
                        layoutId="phase-underline"
                        className="absolute left-4 right-4 bottom-2 h-0.5 rounded-full bg-gradient-to-r from-vibe-sage to-vibe-terracotta"
                      />
                    )}
                  </div>
                  {/* downward flow arrow between phase cards (desktop only) —
                      the visual indicator the VLM flagged as missing */}
                  {i < PHASES.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center h-4 -my-1.5">
                      <svg className={`h-3 w-3 ${done ? 'text-vibe-sage' : 'text-vibe-earth/25'} transition-colors`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}

            {/* arrow nudging back to the terminal */}
            <div className="hidden lg:flex items-center justify-center gap-1 font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 pt-1">
              <ArrowRight className="h-3 w-3 rotate-180" />
              <span>synced live</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
