import React from 'react';
import { SectionId } from '../types';
import { TIMELINE } from '../constants';
import { motion } from 'framer-motion';

export const Timeline: React.FC = () => {
  return (
    <section id={SectionId.EXPERIENCE} className="min-h-screen py-20 px-6 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">
          Experience <span className="text-neonPurple">&</span> Education
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neonBlue to-transparent md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {TIMELINE.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-black border-2 border-neonBlue rounded-full shadow-[0_0_10px_#00BFFF] z-10 -translate-x-2 md:-translate-x-2 mt-1.5"></div>

                {/* Content Side */}
                <div className="ml-12 md:ml-0 md:w-1/2 px-4">
                  <div className={`p-6 bg-surface border border-white/10 rounded-xl hover:border-neonPurple/50 transition-colors ${
                      index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                  }`}>
                    <span className="inline-block px-2 py-1 mb-2 text-xs font-mono text-neonPink bg-neonPink/10 rounded border border-neonPink/20">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                    <h4 className="text-neonBlue font-mono text-sm mb-3">{event.subtitle}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>
                    {event.stats && (
                       <div className={`mt-3 text-neonPurple font-bold ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                          Result: {event.stats}
                       </div>
                    )}
                  </div>
                </div>

                {/* Empty Side for layout balance */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};