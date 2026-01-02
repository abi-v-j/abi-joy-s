import React from 'react';
import { SectionId } from '../types';
import { CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';
import { Terminal, MapPin, Calendar, User } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="min-h-screen flex items-center justify-center py-20 px-6 relative">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Cybernetic System Stats (Replaced Image) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Main Card */}
          <div className="relative z-10 bg-surface/80 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-neonBlue/5">
            
            {/* Window Header */}
            <div className="bg-black/50 px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="text-xs font-mono text-gray-500 flex items-center gap-2">
                <Terminal size={12} />
                <span>user_profile.json</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6">
                
                {/* System Status Row */}
                <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
                   <div className="flex items-center gap-3 text-gray-300 text-sm font-mono">
                      <span>SYSTEM_STATUS</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      <span className="text-green-400 font-mono text-xs">ONLINE</span>
                   </div>
                </div>

                {/* Grid Attributes */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-black/40 rounded border border-white/5 hover:border-neonBlue/30 transition-colors group">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-mono uppercase">
                          <User size={12} className="text-neonBlue" /> Archetype
                        </div>
                        <div className="text-white font-bold tracking-wide group-hover:text-neonBlue transition-colors">Full Stack</div>
                    </div>
                    <div className="p-4 bg-black/40 rounded border border-white/5 hover:border-neonPurple/30 transition-colors group">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-mono uppercase">
                          <MapPin size={12} className="text-neonPurple" /> Base
                        </div>
                        <div className="text-white font-bold tracking-wide group-hover:text-neonPurple transition-colors">Kerala, IN</div>
                    </div>
                    <div className="p-4 bg-black/40 rounded border border-white/5 hover:border-neonPink/30 transition-colors group">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-mono uppercase">
                          <Calendar size={12} className="text-neonPink" /> Exp
                        </div>
                        <div className="text-white font-bold tracking-wide group-hover:text-neonPink transition-colors">2+ Years</div>
                    </div>
                    <div className="p-4 bg-black/40 rounded border border-white/5 hover:border-white/30 transition-colors group">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-mono uppercase">
                           Focus
                        </div>
                        <div className="text-white font-bold tracking-wide">Innovation</div>
                    </div>
                </div>

                {/* Code Block Decoration */}
                <div className="bg-black/80 p-4 rounded border border-white/5 text-xs font-mono leading-relaxed overflow-hidden relative">
                   <div className="absolute top-0 left-0 w-1 h-full bg-neonBlue/50"></div>
                   <p className="text-gray-400">
                     <span className="text-neonPink">const</span> <span className="text-yellow-200">dev</span> = {'{'} <br/>
                     &nbsp;&nbsp;name: <span className="text-green-300">"Abi Joy"</span>,<br/>
                     &nbsp;&nbsp;skills: [<span className="text-green-300">"Logic"</span>, <span className="text-green-300">"Code"</span>],<br/>
                     &nbsp;&nbsp;passion: <span className="text-green-300">"Infinite"</span><br/>
                     {'}'};
                   </p>
                </div>
            </div>
            
            {/* Animated Scan Line */}
            <motion.div 
              animate={{ top: ['-10%', '110%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 w-full h-[10px] bg-gradient-to-b from-transparent via-neonBlue/10 to-transparent pointer-events-none"
            />
          </div>

          {/* Background Glows */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-neonBlue/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-neonPurple/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

        </motion.div>

        {/* Text Content */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">Hello</span> World!
          </h2>
          
          <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
             <p className="text-neonBlue font-mono text-sm mb-2 opacity-80 flex items-center gap-2">
                <span>//</span> System Message
             </p>
             <p className="text-gray-300 leading-relaxed font-sans">
                Irapuram-born ({CONTACT_INFO.dob}), single Indian dev bridging <span className="text-neonPink font-semibold">Logic</span> and <span className="text-neonBlue font-semibold">Code</span>. 
                Proficient in Malayalam, English, Hindi, and Tamil.
             </p>
          </div>

          <p className="text-gray-400 leading-relaxed text-lg">
            Currently utilizing analytical prowess at <strong className="text-white">Progressive Software Solutions</strong>. 
            I hold a Bachelor of Computer Applications (BCA) and consistently prove that adaptability is my strongest algorithm. My work fuses the structured logic 
            of backend systems with the dynamic creativity of frontend interfaces.
          </p>

          <div className="flex gap-4 pt-4">
             <div className="px-5 py-2 border border-neonBlue/30 text-neonBlue text-sm font-mono rounded bg-neonBlue/5 hover:bg-neonBlue/10 transition-colors cursor-default">
                Analytical
             </div>
             <div className="px-5 py-2 border border-neonPurple/30 text-neonPurple text-sm font-mono rounded bg-neonPurple/5 hover:bg-neonPurple/10 transition-colors cursor-default">
                Team Player
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};