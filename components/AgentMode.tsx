import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';

interface AgentModeProps {
  onClose: () => void;
}

const AgentMode: React.FC<AgentModeProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'agent'; content: string }[]>([
    { role: 'agent', content: "Welcome to Agent Mode. I am an instance of Sleeple's digital consciousness. Ask me anything about his work, experience, or tech stack." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `You are a digital agent representing 'Sleeple', a Full-Stack & Applied AI Developer. 
          Use a calm, confident, and professional tone. Keep responses concise and insightful. 
          Sleeple's background: Building GenAI systems, worked at Slothpays, currently building Maya MSME Mitra (Govt project), 
          expert in LangChain, RAG, Python, React. If someone asks for a job, respond with "Let's talk" logic.`,
          temperature: 0.7,
        }
      });

      setMessages(prev => [...prev, { role: 'agent', content: response.text || "I'm having trouble connecting to my core memories right now." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'agent', content: "Offline. My neural links are temporary disrupted." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 sm:p-10"
    >
      <div className="absolute top-10 right-10">
        <button 
          onClick={onClose}
          className="text-[#A1A1A1] hover:text-white transition-colors text-xs tracking-[0.3em] uppercase p-4"
        >
          Close Session
        </button>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-4xl h-[70vh] bg-[#0A0A0A] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-xs uppercase tracking-[0.4em] font-mono text-white/40">Sleeple Digital Twin (v1.0.4)</span>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <p className="text-[10px] uppercase tracking-widest text-white/20 mb-2 font-mono">
                  {msg.role === 'user' ? 'GUEST' : 'AGENT'}
                </p>
                <p className={`text-lg leading-relaxed ${msg.role === 'user' ? 'text-white/70' : 'text-[#F5F5F5] font-serif'}`}>
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="text-white/20 font-mono text-xs animate-pulse tracking-widest">
                DIGESTING INPUT...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-8 bg-white/[0.02] border-t border-white/5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Interrogate digital twin..."
            className="w-full bg-transparent border-none outline-none text-xl font-serif text-[#F5F5F5] placeholder:text-white/10"
            autoFocus
          />
          <div className="mt-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20 font-mono">
            <span>Press Enter to Send</span>
            <span>Neural Core v3</span>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AgentMode;