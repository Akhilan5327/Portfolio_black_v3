import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Twitter, Coffee } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-20 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
        {/* Left Side: Text & Socials */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl instrument-serif-regular text-[#F5F5F5] leading-tight">Get in Touch</h2>
          
          <div className="space-y-4 text-[#A1A1A1] leading-relaxed max-w-md">
            <p>If you have any inquiries, please feel free to reach out. You can contact me via email at</p>
            <a 
              href="mailto:akhilan5327@gmail.com" 
              className="text-[#F5F5F5] underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              akhilan5327@gmail.com
            </a>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">Follow me</p>
            <div className="flex gap-3">
              {[
                { icon: <Github size={18} />, href: "https://github.com/Akhilan5327" },
                { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/akhilananbudurai/" },
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "https://x.com/theakhilan" },
                { icon: <Coffee size={18} />, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/10 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors"
            />
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full bg-[#F5F5F5] text-[#0A0A0A] font-semibold py-3 rounded-lg hover:bg-white transition-all active:scale-[0.98]"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </div>

      {/* Footer / Stats */}
      <div className="mt-32 pt-10 border-t border-white/5 space-y-2">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-widest text-white/30 font-mono">
          <span>Visitors: 107</span>
          <span>Last visit: {new Date().toLocaleDateString()}, {new Date().toLocaleTimeString()}</span>
        </div>
        <p className="text-[10px] uppercase tracking-widest text-white/20">
          © {new Date().getFullYear()} Developed with <span className="text-red-500/60">❤️</span> by Akhilan A
        </p>
      </div>
    </div>
  );
};

export default Contact;