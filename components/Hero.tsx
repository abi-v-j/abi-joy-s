import React from 'react';
import { SectionId } from '../types';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { GlitchText } from './GlitchText';

export const Hero: React.FC = () => {
  return (
    <section 
      id={SectionId.HERO} 
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4"
    >
      <div className="z-10 space-y-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative inline-block"
        >
           <h2 className="text-neonBlue font-mono text-sm md:text-base tracking-[0.3em] mb-2 uppercase">
            System Online
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-mono text-white tracking-tighter"
          style={{ textShadow: '0 0 30px rgba(0, 191, 255, 0.5)' }}
        >
          <GlitchText text="ABI JOY" trigger={true} scrambleSpeed={35} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
            <p className="text-xl md:text-2xl text-gray-300 font-light">
                Neural Forge <span className="text-neonPink mx-2">//</span> Software Developer
            </p>
            <p className="text-sm md:text-base text-gray-500 font-mono">
                [ Kerala, India • Est. 2002 ]
            </p>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="pt-8"
        >
            <div className="p-[1px] bg-gradient-to-r from-neonBlue to-neonPurple rounded-full inline-block">
                <div className="bg-black rounded-full px-6 py-2">
                   <span className="text-white font-mono text-sm">Initializing Sequence...</span>
                </div>
            </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-gray-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};