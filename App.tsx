import React, { useEffect } from 'react';
import { Scene } from './components/Scene';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  // Prevent default scroll restoration to allow smooth entry
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  return (
    <div className="relative bg-void text-white font-sans selection:bg-neonPink selection:text-white">
      {/* 3D Background */}
      <Scene />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center border-t border-white/5 bg-black/80 backdrop-blur">
        <p className="text-gray-500 text-sm font-mono">
          © {new Date().getFullYear()} Abi Joy | Neural Forge Online
        </p>
      </footer>
    </div>
  );
};

export default App;