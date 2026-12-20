import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  // {
  //   title: 'Portfolio Website',
  //   category: 'Portfolio',
  //   image: 'https://img.sanishtech.com/u/136154004641686fa4593422f287c278.png',
  //   description: 'Responsive portfolio with smooth UI interactions and optimized performance to showcase projects and skills.',
  //   tech: ['React', 'TailWindCSS', 'Framer Motion'],
  //   isFeatured: true
  // },
  // {
  //   title: 'Automated Appointment Reminder Platform Using WhatsApp',
  //   category: 'Automation',
  //   image: 'https://img.sanishtech.com/u/55356cd3f766460cdced402125bdb393.jpg',
  //   description: 'A Reminder System which checks for the data and time of the appointment and send reminders based on time of individual customers',
  //   tech: ['Node.js', 'Express', 'WhatsApp-web.js', 'Multer'],
  //   isFeatured: false
  // }
  {
    title: 'TruePrice | AI Assistant for a Print and e-Sevai Shop ',
    category: 'MCP chat bot',
    image: '/assets/trueprice.png',
    description: 'Built TruePrice, an AI-powered assistant for a print and e-Sevai shop using Python, FastAPI, MCP, SQLite, and Groq LLM. Implemented reliable price validation, multi-model failover, and secure tool calling, achieving 96.4% accuracy with 83 automated tests.',
    tech: ['Python', 'FastAPI', 'MCP', 'SQLite' , 'Groq LLM' , 'pytest'],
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
        className="text-4xl instrument-serif-regular text-[#F5F5F5] mb-10 opacity-90 leading-tight"
      >
        All Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-4 border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-100 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {project.isFeatured && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-widest rounded-full">
                  Govt Funded
                </div>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">{project.category}</span>
              <h3 className="text-2xl instrument-serif-regular text-[#F5F5F5] group-hover:text-white transition-colors leading-snug">
                {project.title}
              </h3>
              <p className="text-[#A1A1A1] leading-relaxed line-clamp-2 group-hover:text-white/80 transition-colors text-sm md:text-base">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {project.tech.map(t => (
                  <span key={t} className="text-[13px] font-mono text-white/60">{t}</span>
                ))}
              </div>

              <div className="pt-3 flex gap-8 items-center">
                <a href="https://mcp-server-chat-bot.onrender.com/" className="text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors border-b border-white/10 pb-1">Live Preview</a>
                <a href="https://github.com/Akhilan5327/MCP_server_chat_bot" className="text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors border-b border-white/10 pb-1">Repo</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;