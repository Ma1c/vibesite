'use client';

import { useVibeScroll } from '@/components/vibe/store';
import Nav from '@/components/vibe/Nav';
import Hero from '@/components/vibe/Hero';
import Manifesto from '@/components/vibe/Manifesto';
import Process from '@/components/vibe/Process';
import Stats from '@/components/vibe/Stats';
import Features from '@/components/vibe/Features';
import Testimonials from '@/components/vibe/Testimonials';
import FAQ from '@/components/vibe/FAQ';
import CTA from '@/components/vibe/CTA';
import Footer from '@/components/vibe/Footer';
import CursorGlow from '@/components/vibe/CursorGlow';
import ScrollProgress from '@/components/vibe/ScrollProgress';
import SectionProgress from '@/components/vibe/SectionProgress';
import BackToTop from '@/components/vibe/BackToTop';
import LiveDemo from '@/components/vibe/LiveDemo';
import VibeCheatsheet from '@/components/vibe/VibeCheatsheet';

export default function Home() {
  useVibeScroll();

  return (
    <div className="vibe-grain relative min-h-screen flex flex-col bg-vibe-light text-vibe-earth overflow-x-hidden">
      {/* ambient gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(1200px 600px at 50% 0%, rgba(115,49,255,0.08), transparent 60%), radial-gradient(900px 500px at 80% 100%, rgba(255,192,30,0.08), transparent 60%)',
        }}
      />

      <Nav />
      <ScrollProgress />
      <SectionProgress />
      <CursorGlow />
      <BackToTop />

      <main className="relative z-10 flex-1">
        <Hero />
        <Manifesto />
        <Process />
        <LiveDemo />
        <Stats />
        <Features />
        <VibeCheatsheet />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
