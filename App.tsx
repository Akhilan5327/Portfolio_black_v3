import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tools from './components/Tools';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AgentMode from './components/AgentMode';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

const App: React.FC = () => {
  const [isAgentOpen, setIsAgentOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] selection:bg-white/30">
      {/* Subtle radial glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -left-[10%] w-[40%] h-[40%] rounded-full bg-white/[0.03] blur-[120px]" />
        <div className="absolute bottom-0 -right-[10%] w-[40%] h-[40%] rounded-full bg-white/[0.03] blur-[50px]" />
      </div>

      {/* Bottom blur fade overlay */}
      <div
        className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none z-40"
        style={{
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          maskImage: 'linear-gradient(to top, black 40%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 40%, transparent 100%)',
        }}
      />

      <Navbar onOpenAgent={() => setIsAgentOpen(true)} />

      <main className="max-w-7xl mx-auto px-10 sm:px-16 lg:px-28 py-20">
        <Hero />

        <section id="tools" className="mt-15">
          <Tools />
        </section>

        <section id="experience" className="-mt-20">
          <WorkExperience />
        </section>

        <section id="projects" className="-mt-20">
          <Projects />
        </section>

        <section id="contact" className="-mt-5">
          <Contact />
        </section>
      </main>

      <AnimatePresence>
        {isAgentOpen && (
          <AgentMode onClose={() => setIsAgentOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;