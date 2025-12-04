import React, { useState, useCallback } from 'react';
import { Experience } from './components/Experience';
import { Overlay } from './components/Overlay';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [greeting, setGreeting] = useState<string | null>(null);
  const [isTreeAssembled, setIsTreeAssembled] = useState(true);

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying(prev => !prev);
    // In a real scenario, handle audio context here
  }, []);

  const toggleTree = useCallback(() => {
    setIsTreeAssembled(prev => !prev);
  }, []);

  return (
    <div className="relative w-full h-screen bg-arix-dark overflow-hidden">
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0">
        <Experience greeting={greeting} isTreeAssembled={isTreeAssembled} />
      </div>

      {/* UI Overlay Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Overlay 
          isMusicPlaying={isMusicPlaying} 
          toggleMusic={toggleMusic} 
          onGreetingGenerated={setGreeting}
          isTreeAssembled={isTreeAssembled}
          toggleTree={toggleTree}
        />
      </div>

      {/* Vignette Overlay for Cinematic feel */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] mix-blend-multiply" />
      
      {/* Branding Watermark */}
      <div className="absolute bottom-6 right-8 z-30 text-arix-gold/40 font-display text-xs tracking-[0.3em] uppercase pointer-events-none">
        Winnie Signature Collection
      </div>
    </div>
  );
};

export default App;