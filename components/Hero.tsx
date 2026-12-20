import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const phrases = ['hi, Akhilan A here', 'hi, Fullstack Developer here','hi, AI Engineer here'];

const useTypewriter = () => {
  const [displayed, setDisplayed] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed === current) {
      // Finished typing — pause then start deleting
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed === '') {
      // Finished deleting — move to next phrase
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      // Typing or deleting
      const speed = isDeleting ? 40 : 70;
      timeout = setTimeout(() => {
        setDisplayed(isDeleting
          ? current.slice(0, displayed.length - 1)
          : current.slice(0, displayed.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex]);

  return displayed;
};

const Hero: React.FC = () => {
  const displayed = useTypewriter();

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-16 min-h-[70vh] pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 max-w-[600px]"
      >
        <h1 className="instrument-serif-regular text-3xl md:text-5xl mb-5 text-[#F5F5F5] tracking-tight min-h-[1.2em]">
          {displayed}
          {/* <span className="inline-block w-[2px] h-[0.85em] bg-white ml-1 align-middle animate-pulse" /> */}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="space-y-5 text-[#A1A1A1] leading-relaxed text-base md:text-lg font-light"
        >
          <p>
            Software Engineer L1 building real <span className="text-[#F5F5F5]">complex ideas into functional solutions.</span>.
            I design and develop production-style AI web apps.
          </p>

          <p>
            I build projects that solve problems, explore emerging tech, and constantly push the boundaries of my knowledge.
          </p>

          <p>
            <strong className="text-[#F5F5F5] font-normal">Curious, creative, and driven </strong>
            I'm always ready to create something <strong className="text-[#F5F5F5] font-normal">impactful..</strong>
          </p>

          {/* <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            <span className="flex items-center gap-2">
              <span className="text-[#F5F5F5] font-medium tracking-wider">6+</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">Hackathons</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[#F5F5F5] font-medium tracking-wider">2.5k</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">Followers</span>
            </span>
          </div> */}

          <p className="text-xs italic opacity-50 font-serif">
            Building something , Listening to music
          </p>

          <div className="pt-4 text-sm">
            <span className="text-white/40">Open to Work: </span>
            <span className="opacity-40">Full-Time, Freelance, or Collabs. </span>
            <a
              href="mailto:akhilan5327@gmail.com"
              className="relative group text-white font-medium inline-block ml-1 italic font-serif"
            >
              Let's talk.
              <div className="absolute bottom-0 left-0 w-full h-1px bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
        className="relative group cursor-pointer"
      >
        {/* <div className="absolute -inset-4 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border border-white/5 p-1.5 relative z-10">
          <img
            src="https://picsum.photos/seed/sleeple/800/800?grayscale"
            alt="Sketch of developer"
            className="w-full h-full object-cover rounded-full grayscale contrast-125 brightness-50 group-hover:brightness-75 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          <div className="absolute inset-0 border-[0.5px] border-white/10 rounded-full pointer-events-none group-hover:border-white/20 transition-colors duration-1000" />
        </div> */}
      </motion.div>
    </div>
  );
};

export default Hero;