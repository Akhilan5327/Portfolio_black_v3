import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'MAYA-MSME_MITRA',
    category: 'GenAI / Govt Project',
    image: 'https://picsum.photos/seed/maya/1200/800?grayscale',
    description: 'A sovereign-funded AI assistant for MSMEs, handling thousands of legal and policy queries daily via high-fidelity RAG.',
    tech: ['React', 'Python', 'FastAPI', 'pgvector'],
    isFeatured: true
  },
  {
    title: 'Task Master',
    category: 'Productivity',
    image: 'https://picsum.photos/seed/task/1200/800?grayscale',
    description: 'An advanced task orchestration platform utilizing WebSockets for real-time collaboration and state sync.',
    tech: ['React', 'Zustand', 'WebSockets'],
    isFeatured: false
  }
];

const Projects: React.FC = () => {
  return (
    <div className="py-20">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl instrument-serif-regular text-[#F5F5F5] mb-16 opacity-90 leading-tight"
      >
        All Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-8 border border-white/10">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale brightness-50 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              {project.isFeatured && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-widest rounded-full">
                  Govt Funded
                </div>
              )}
            </div>

            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">{project.category}</span>
              <h3 className="text-3xl instrument-serif-regular text-[#F5F5F5] group-hover:text-white transition-colors leading-snug">
                {project.title}
              </h3>
              <p className="text-[#A1A1A1] leading-relaxed line-clamp-2 group-hover:text-white/80 transition-colors text-sm md:text-base">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono text-white/20">{t}</span>
                ))}
              </div>

              <div className="pt-6 flex gap-8 items-center">
                <a href="#" className="text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors border-b border-white/10 pb-1">Live Preview</a>
                <a href="#" className="text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors border-b border-white/10 pb-1">Repo</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;