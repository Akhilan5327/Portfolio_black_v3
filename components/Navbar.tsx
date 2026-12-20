import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onOpenAgent: () => void;
}

const NAV_OFFSET = 80; // space left for the fixed navbar

const navItems = [
  { label: '$Me', href: '#' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

const Navbar: React.FC<NavbarProps> = ({ onOpenAgent }) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHref, setActiveHref] = useState('#');
  const isClickScrolling = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      // Don't change the active link while a click-triggered scroll is running
      if (isClickScrolling.current) {
        clearTimeout(unlockTimer.current);
        unlockTimer.current = setTimeout(() => {
          isClickScrolling.current = false;
        }, 150);
        return;
      }

      // Pick the section that currently covers the upper third of the screen
      const probe = window.innerHeight * 0.33;
      let current = '#';
      for (const item of navItems) {
        if (item.href === '#') continue;
        const el = document.querySelector(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = item.href;
        }
      }

      // At the very bottom of the page, the last section wins
      if (docHeight > 0 && scrollTop >= docHeight - 4) {
        current = navItems[navItems.length - 1].href;
      }

      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(unlockTimer.current);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    // Set the clicked link active immediately and lock detection
    setActiveHref(href);
    isClickScrolling.current = true;
    clearTimeout(unlockTimer.current);
    unlockTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 1000); // fallback in case no scroll event fires

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.querySelector(href);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/40 backdrop-blur-xl backdrop-saturate-150 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-10'
      }`}
    >
      {/* Scroll progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5">
        <motion.div
          className="h-full bg-white origin-left"
          style={{ width: `${progress}%` }}
          transition={{ ease: 'linear', duration: 0 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-10 sm:px-16 lg:px-28 flex justify-end items-center gap-10">
        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm tracking-wide font-semibold transition-all hover:text-white ${
                  isActive ? 'text-white' : 'text-[#A1A1A1]'
                } relative group pb-1`}
              >
                {item.label}
                {isActive ? (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white"
                  />
                ) : (
                  <div className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-white/40 group-hover:w-full transition-all duration-300" />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;