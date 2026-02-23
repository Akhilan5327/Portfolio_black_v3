import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tools from './components/Tools';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AgentMode from './components/AgentMode';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [isAgentOpen, setIsAgentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] selection:bg-white/30">
      {/* Subtle radial glow - Pure B&W */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -left-[10%] w-[40%] h-[40%] rounded-full bg-white/[0.03] blur-[120px]" />
        <div className="absolute bottom-0 -right-[10%] w-[40%] h-[40%] rounded-full bg-white/[0.03] blur-[120px]" />
      </div>

      <Navbar onOpenAgent={() => setIsAgentOpen(true)} />

      <main className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20">
        <Hero />
        
        <section id="tools" className="mt-15">
          <Tools />
        </section>

        {/* Reduced margin here from mt-40 to mt-10 as the components themselves have internal padding */}
        <section id="experience" className="mt-2">
          <WorkExperience />
        </section>

        <section id="projects" className="mt-15">
          <Projects />
        </section>

        <section id="contact" className="mt-15">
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