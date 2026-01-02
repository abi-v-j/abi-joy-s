import React from 'react';
import { SectionId } from '../types';
import { SKILL_CATEGORIES } from '../constants';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  return (
    <section id={SectionId.SKILLS} className="min-h-screen py-20 px-6 relative flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
           <h2 className="text-3xl md:text-5xl font-mono font-bold text-white mb-4">
             Technical <span className="text-neonBlue">Arsenal</span>
           </h2>
           <div className="h-1 w-24 bg-gradient-to-r from-neonBlue to-neonPurple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-surface/50 backdrop-blur-sm border border-white/5 p-6 rounded-xl hover:border-neonBlue/50 transition-colors duration-300"
            >
              <h3 className="text-lg font-bold text-neonBlue mb-4 font-mono h-12 flex items-center">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 text-xs md:text-sm font-medium text-gray-300 bg-white/5 rounded-md border border-white/5 group-hover:border-neonPurple/30 group-hover:text-white transition-all hover:bg-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Decorative gradient blob */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neonBlue to-neonPurple opacity-0 group-hover:opacity-10 blur-md transition duration-500 rounded-xl -z-10"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};