import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Hexaware Technologies',
    role: 'Software Engineer L1',
    period: '2025 - Present',
    description: [
      'Developed Oracle APEX applications using SQL and PL/SQL.',
      'Integrated Oracle AI Agents to build conversational chatbots for business information retrieval.',
      'Developed REST APIs using ORDS with Bearer Token authentication and SSO.',
      'Built OIC integrations (I041,I044,PRESTO-CRM) using Oracle Fusion REST APIs and BI Publisher.',
      'Implemented XSLT transformations, error handling, and retry mechanisms.',
      'Used Git for version control, merging code and managing repositories.',
      'Handled testing, debugging, deployments, and production support.'
    ],
    tags: ['#Oracle APEX' ,'#OIC','#PLSQL', '#ORDS','#Java','#Spring', '#REST API', 
      '#Python', '#FastAPI' , '#LangChain', '#RAG', '#LLMAPIs', '#Git' ,]
  },
  {
    company: 'InnovistAi Solutions Pvt Ltd',
    role: 'AI Engineer',
    period: 'April 2025 - June 2025',
    description: [
      'Built automation solutions using LLM APIs, Google Cloud APIs, n8n, and Docker.',
      'Developed backend services with Node.js, Express.js, and managed code with Git.',
      'Explored AI-assisted development through vibe coding with ChatGPT and Claude AI.'
    ],
    tags: ['#React', '#JavaScript', '#TailwindCSS', '#FramerMotion','#Embeddings',]
  }
];

const certifications = [
  "Claude Certified Architect - Professional",
  "Claude Certified Architect - Foundations",
  "Azure AI Apps and Agents Developer Associate",
  "Amazon Data Engineer Associate",
  "Oracle Apex Developer Professional",
  "Data bricks getting started with Data Engineering"

];

const WorkExperience: React.FC = () => {
  return (
    <div className="py-20">
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-4xl instrument-serif-regular text-[#F5F5F5] mb-16 opacity-90 leading-tight"
      >
        Work Experience
      </motion.h2>

      {/* Timeline — fixed: consistent ml, pl, and node offset */}
      <div className="relative ml-2 pl-8 border-l border-white/[0.08] space-y-20">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative"
          >
            {/* Circle node — sits exactly on the border-l line */}
            <div className="absolute -left-[37px] top-2 w-3 h-3 rounded-full border border-white/30 bg-[#0A0A0A]" />

            <div className="flex flex-col gap-0.5 mb-1">
              <h3 className="text-2xl instrument-serif-regular text-[#F5F5F5]">{exp.company}</h3>
              <p className="text-[#A1A1A1] text-xs font-normal opacity-100 uppercase tracking-[0.2em]">{exp.role}</p>
              {/* Period — was missing from JSX */}
              <p className="text-[10px] font-mono text-white/70 uppercase tracking-widest mt-1">{exp.period}</p>
            </div>

            <ul className="max-w-xl mt-4 mb-5 space-y-1.5">
              {exp.description.map((line, i) => (
                <li key={i} className="text-[#A1A1A1] leading-relaxed font-light text-sm md:text-base opacity-100">
                  {line}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {exp.tags.map(tag => (
                <span key={tag} className="text-[11px] font-mono text-[#F5F5F5]/30 hover:text-white transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 pt-16 border-t border-white/[0.03]"
      >
        <h2 className="text-4xl instrument-serif-regular text-[#F5F5F5] opacity-90 mb-10 leading-tight">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group border-b border-white/[0.05] pb-4 flex justify-between items-baseline"
            >
              <span className="text-lg text-[#A1A1A1] group-hover:text-[#F5F5F5] transition-colors duration-300">
                {cert}
              </span>
              <span className="text-[9px] font-mono text-white/10 group-hover:text-white/30 transition-colors uppercase tracking-widest">Verified</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default WorkExperience;