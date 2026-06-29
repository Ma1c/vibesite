'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle, GraduationCap, Layers, Users, CreditCard, RefreshCw, Briefcase } from 'lucide-react';

const faqs = [
  {
    q: 'Нужно ли уметь программировать?',
    a: 'Нет. Vibe Coding — это слой поверх классической разработки. Ты описываешь идею словами, а ИИ превращает её в рабочий код. Базовое понимание有帮助, но рутина — на стороне машины.',
    icon: GraduationCap,
  },
  {
    q: 'Какой стек технологий под капотом?',
    a: 'React, Next.js, TypeScript, Tailwind CSS и Three.js для 3D. Но ты не пишешь это руками — ты дирижируешь результатом. Стек — это просто инструмент оркестра.',
    icon: Layers,
  },
  {
    q: 'Это заменит разработчиков?',
    a: 'Нет. Это их эволюция. Рутина уходит, остаётся концепция, вкус и архитектурное мышление. Разработчик становится дирижёром, а не клавишником.',
    icon: Users,
  },
  {
    q: 'Сколько стоит войти в поток?',
    a: 'Вход в закрытый дайджест — бесплатный. Платные планы появятся позже: ранний доступ к новым фичам и приватным промпт-пакам для самых вайбовых.',
    icon: CreditCard,
  },
  {
    q: 'Что если мой промпт не сработает?',
    a: 'Так бывает — ИИ тоже ошибается. В Vibe Coding итерация занимает секунды: переформулируй вайб, добавь контекст, попробуй снова. Это часть творческого процесса, а не баг.',
    icon: RefreshCw,
  },
  {
    q: 'Можно ли использовать для коммерческих проектов?',
    a: 'Да. Всё, что ты создаёшь в потоке, — твоё. Деплой в один клик, код у тебя под рукой. Никаких vendor lock-in, только чистый результат.',
    icon: Briefcase,
  },
];

export default function FAQ() {
  return (
    <section className="relative px-5 sm:px-8 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-vibe-earth/60">
              005 — частые вопросы
            </div>
            <h2 className="mt-3 font-sans font-bold leading-tight tracking-tight text-vibe-earth text-[clamp(1.9rem,5vw,3.75rem)]">
              Прежде чем{' '}
              <span className="text-vibe-terracotta">войти</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-xs text-vibe-earth/60">
            <HelpCircle className="h-4 w-4 text-vibe-terracotta" />
            <span>нет вопроса — нет сомнений</span>
          </div>
        </motion.div>

        {/* accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-3xl border-2 border-vibe-earth/15 bg-vibe-light/70 backdrop-blur-md overflow-hidden"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => {
              const Icon = f.icon;
              return (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-vibe-earth/10 last:border-b-0 px-5 sm:px-7 group/item"
                >
                  <AccordionTrigger className="text-left font-sans font-semibold text-base sm:text-lg text-vibe-earth hover:no-underline hover:text-vibe-terracotta transition-colors py-5">
                    <span className="flex items-start gap-4">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-vibe-terracotta/10 text-vibe-terracotta transition-all duration-300 group-hover/item:bg-vibe-terracotta group-hover/item:text-vibe-light group-hover/item:scale-105">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <span className="flex-1 pt-1">
                        <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-vibe-earth/40 mb-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {f.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="font-mono-tech text-sm leading-relaxed text-vibe-earth/70 pb-5 pl-[3.25rem]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </motion.div>

        {/* footer nudge */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center font-mono-tech text-xs text-vibe-earth/55"
        >
          {'// остались вопросы? напиши нам — ответим в потоке.'}
        </motion.p>
      </div>
    </section>
  );
}
