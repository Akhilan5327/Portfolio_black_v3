import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Database, Globe, Cpu, BrainCircuit, Layers, 
  Link as LinkIcon, Rocket, Bot, FileSearch, Network,
  Ghost, Coffee, FileCode, Cloud, Workflow
} from 'lucide-react';

const toolsList = [
  { name: 'React', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'JavaScript', icon: <FileCode className="w-3.5 h-3.5" /> },
  { name: 'HTML', icon: <Globe className="w-3.5 h-3.5" /> },
  { name: 'CSS', icon: <Layers className="w-3.5 h-3.5" /> },
  { name: 'PLSQL', icon: <Layers className="w-3.5 h-3.5" /> },
  { name: 'Java', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'Spring Boot', icon: <Rocket className="w-3.5 h-3.5" /> },
  { name: 'Python', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'SQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'pgvector', icon: <BrainCircuit className="w-3.5 h-3.5" /> },
  { name: 'Oracle Apex', icon: <Cpu className="w-3.5 h-3.5" /> },
  { name: 'LangChain', icon: <LinkIcon className="w-3.5 h-3.5" /> },
  { name: 'LangGraph', icon: <Network className="w-3.5 h-3.5" /> },
  { name: 'RAG', icon: <FileSearch className="w-3.5 h-3.5" /> },
  { name: 'LLM APIs', icon: <Bot className="w-3.5 h-3.5" /> },
  { name: 'Hugging Face', icon: <Ghost className="w-3.5 h-3.5" /> },
  { name: 'AWS', icon: <Cloud className="w-3.5 h-3.5" /> },
  { name: 'CI/CD', icon: <Rocket className="w-3.5 h-3.5" /> },
  { name: 'n8n', icon: <Workflow className="w-3.5 h-3.5" /> },
  { name: 'OIC', icon: <FileCode className="w-3.5 h-3.5" /> }
];

interface ToolTagProps {
  name: string;
  icon: React.ReactNode;
}

const ToolTag: React.FC<ToolTagProps> = ({ name, icon }) => (
  <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#111111]/60 border border-white/[0.03] hover:border-white/10 hover:bg-[#1A1A1A] transition-all duration-300 backdrop-blur-sm shrink-0 cursor-default group shadow-sm">
    <div className="group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-100 text-[#F5F5F5]">
      {icon}
    </div>
    <span className="text-[12px] font-semibold text-[#A1A1A1] group-hover:text-[#F5F5F5] transition-colors">{name}</span>
  </div>
);

interface MarqueeRowProps {
  direction?: 'left' | 'right';
  speed?: number;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({ direction = 'left', speed = 0.5 }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>();
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const halfWidth = el.scrollWidth / 2;

    // Start reversed row halfway through so rows feel offset
    if (direction === 'right') {
      posRef.current = -halfWidth;
    }

    const animate = () => {
      if (!pausedRef.current) {
        if (direction === 'left') {
          posRef.current -= speed;
          if (Math.abs(posRef.current) >= halfWidth) {
            posRef.current = 0;
          }
        } else {
          posRef.current += speed;
          if (posRef.current >= 0) {
            posRef.current = -halfWidth;
          }
        }
        el.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const parent = el.parentElement;
    const pause = () => { pausedRef.current = true; };
    const resume = () => { pausedRef.current = false; };
    parent?.addEventListener('mouseenter', pause);
    parent?.addEventListener('mouseleave', resume);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      parent?.removeEventListener('mouseenter', pause);
      parent?.removeEventListener('mouseleave', resume);
    };
  }, [direction, speed]);

  return (
    <div className="overflow-hidden py-1">
      <div ref={rowRef} className="flex gap-5 whitespace-nowrap w-max">
        {[...toolsList, ...toolsList].map((tool, idx) => (
          <ToolTag key={`${tool.name}-${direction}-${idx}`} name={tool.name} icon={tool.icon} />
        ))}
      </div>
    </div>
  );
};

const Tools: React.FC = () => {
  return (
    <div className="py-20 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl instrument-serif-regular text-[#F5F5F5] mb-12 opacity-120 leading-tight"
      >
        Tools that I have used
      </motion.h2>

      <div className="relative" style={{
        maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
      }}>
        <div className="space-y-6">
          <MarqueeRow direction="left" speed={0.5} />
          <MarqueeRow direction="right" speed={0.5} />
        </div>
      </div>
    </div>
  );
};

export default Tools;