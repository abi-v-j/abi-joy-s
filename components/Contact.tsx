import React from 'react';
import { SectionId } from '../types';
import { CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="min-h-[80vh] py-20 px-6 flex items-center justify-center relative">
      <div className="max-w-4xl w-full bg-surface/50 backdrop-blur-lg border border-white/10 p-8 md:p-12 rounded-2xl relative overflow-hidden">
        
        {/* Background Glitch Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-neonPurple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Initialize Uplink</h2>
              <p className="text-gray-400 text-sm">Collaborate in Malayalam, English, or Code.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-gray-300">
                <div className="p-2 bg-white/5 rounded-full text-neonBlue"><Mail size={18} /></div>
                <span>{CONTACT_INFO.email}</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-300">
                <div className="p-2 bg-white/5 rounded-full text-neonPurple"><Phone size={18} /></div>
                <span>{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-300">
                <div className="p-2 bg-white/5 rounded-full text-neonPink"><MapPin size={18} /></div>
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase">Identity</label>
              <input 
                type="text" 
                className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-neonBlue focus:outline-none focus:ring-1 focus:ring-neonBlue transition-all"
                placeholder="Name / Organization"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase">Coordinates</label>
              <input 
                type="email" 
                className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-neonBlue focus:outline-none focus:ring-1 focus:ring-neonBlue transition-all"
                placeholder="Email Address"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase">Transmission</label>
              <textarea 
                rows={4}
                className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-neonBlue focus:outline-none focus:ring-1 focus:ring-neonBlue transition-all"
                placeholder="Project details or greetings..."
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-neonBlue to-neonPurple text-white font-bold py-3 rounded flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:shadow-[0_0_30px_rgba(138,43,226,0.5)] transition-shadow"
            >
              <span>TRANSMIT</span>
              <Send size={16} />
            </motion.button>
          </form>

        </div>
      </div>
    </section>
  );
};