import React from 'react';
import { SectionId } from '../types';
import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, ShieldCheck, Cpu } from 'lucide-react';

export const Projects: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Web': return <Layers className="w-5 h-5 text-neonBlue" />;
      case 'Blockchain': return <Cpu className="w-5 h-5 text-neonPink" />;
      default: return <ShieldCheck className="w-5 h-5 text-neonPurple" />;
    }
  };

  return (
    <section id={SectionId.PROJECTS} className="min-h-screen py-20 px-6 relative flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Deployed <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">Modules</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    {getIcon(project.type)}
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neonBlue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {project.metrics && (
                  <div className="mb-6 py-2 px-4 bg-neonPurple/10 border-l-2 border-neonPurple text-neonPurple text-sm font-mono">
                    {project.metrics}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neonBlue/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};