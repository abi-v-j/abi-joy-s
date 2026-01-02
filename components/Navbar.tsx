import React from 'react';
import { SectionId } from '../types';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const scrollTo = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4"
    >
      <div className="bg-void/80 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex space-x-6 shadow-[0_0_15px_rgba(0,191,255,0.2)]">
        {Object.values(SectionId).map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className="text-xs md:text-sm font-mono text-gray-400 hover:text-neonBlue transition-colors uppercase tracking-widest"
          >
            {item}
          </button>
        ))}
      </div>
    </motion.nav>
  );
};