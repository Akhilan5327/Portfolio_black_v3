import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Database, 
  Globe, 
  Cpu, 
  BrainCircuit, 
  Layers, 
  Link as LinkIcon, 
  Rocket, 
  Bot, 
  FileSearch, 
  Network,
  Ghost,
  Coffee,
  FileCode,
  Cloud,
  Workflow
} from 'lucide-react';

const toolsList = [
  // Frontend
  { name: 'React', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'JavaScript', icon: <FileCode className="w-3.5 h-3.5" /> },
  { name: 'HTML', icon: <Globe className="w-3.5 h-3.5" /> },
  { name: 'CSS', icon: <Layers className="w-3.5 h-3.5" /> },
  { name: 'TailwindCSS', icon: <Layers className="w-3.5 h-3.5" /> },

  // Backend
  { name: 'Java', icon: <Coffee className="w-3.5 h-3.5" /> },
  { name: 'Spring Boot', icon: <Rocket className="w-3.5 h-3.5" /> },
  { name: 'Python', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'SQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'pgvector', icon: <BrainCircuit className="w-3.5 h-3.5" /> },

  // AI / LLM
  { name: 'Artificial Intelligence', icon: <Cpu className="w-3.5 h-3.5" /> },
  { name: 'LangChain', icon: <LinkIcon className="w-3.5 h-3.5" /> },
  { name: 'LangGraph', icon: <Network className="w-3.5 h-3.5" /> },
  { name: 'RAG', icon: <FileSearch className="w-3.5 h-3.5" /> },
  { name: 'LLM APIs', icon: <Bot className="w-3.5 h-3.5" /> },
  { name: 'Hugging Face', icon: <Ghost className="w-3.5 h-3.5" /> },

  // DevOps / Cloud / Automation
  { name: 'AWS', icon: <Cloud className="w-3.5 h-3.5" /> },
  { name: 'CI/CD', icon: <Rocket className="w-3.5 h-3.5" /> },
  { name: 'n8n', icon: <Workflow className="w-3.5 h-3.5" /> },
];


interface ToolTagProps {
  name: string;
  icon: React.ReactNode;
}

const ToolTag: React.FC<ToolTagProps> = ({ name, icon }) => (
  <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#111111]/60 border border-white/[0.03] hover:border-white/10 hover:bg-[#1A1A1A] transition-all duration-300 backdrop-blur-sm shrink-0 cursor-default group shadow-sm">
    <div className="group-hover:scale-105 transition-transform duration-300 opacity-40 group-hover:opacity-100 text-[#F5F5F5]">
      {icon}
    </div>
    <span className="text-[12px] font-normal text-[#A1A1A1] group-hover:text-[#F5F5F5] transition-colors">{name}</span>
  </div>
);

const Tools: React.FC = () => {
  return (
    <div className="py-20 overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl instrument-serif-regular text-[#F5F5F5] mb-12 opacity-90 leading-tight"
      >
        Tools that I have used
      </motion.h2>

      <div className="relative pause-on-hover mask-dissolve">
        {/* Deep Edge Fade Overlays for "invisible" dissolve */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10 pointer-events-none" />

        <div className="space-y-6">
          {/* Row 1 - Faster Moving */}
          <div className="flex gap-5 animate-marquee whitespace-nowrap py-1">
            {[...toolsList, ...toolsList, ...toolsList, ...toolsList].map((tool, idx) => (
              <ToolTag key={`${tool.name}-row1-${idx}`} name={tool.name} icon={tool.icon} />
            ))}
          </div>

          {/* Row 2 - Faster Moving Reverse */}
          <div className="flex gap-5 animate-marquee-reverse whitespace-nowrap py-1">
            {[...toolsList, ...toolsList, ...toolsList, ...toolsList].map((tool, idx) => (
              <ToolTag key={`${tool.name}-row2-${idx}`} name={tool.name} icon={tool.icon} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;