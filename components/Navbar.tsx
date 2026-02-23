
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onOpenAgent: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAgent }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '$whoami', href: '#', active: true },
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '#' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex justify-end items-center gap-10">
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm tracking-wide font-semibold transition-all hover:text-white ${
                item.active ? 'text-white' : 'text-[#A1A1A1]'
              } relative group pb-1`}
            >
              {item.label}
              {item.active && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white"
                />
              )}
              {!item.active && (
                <div className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-white/40 group-hover:w-full transition-all duration-300" />
              )}
            </a>
          ))}
        </div>

        <button
          onClick={onOpenAgent}
          className="px-6 py-2.5 rounded-full border border-white/20 text-[10px] font-bold tracking-[0.2em] bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all active:scale-95 text-white"
        >
          AGENT MODE
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
