import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroPageProps {
  onComplete: () => void;
}

const IntroPage = ({ onComplete }: IntroPageProps) => {
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [matrixChars, setMatrixChars] = useState<string[]>([]);

  const phases = [
    'INITIALIZING SYSTEM...',
    'LOADING NEURAL NETWORKS...',
    'COMPILING AI MODELS...',
    'ESTABLISHING CONNECTION...',
    'READY'
  ];

  // Generate matrix rain effect
  useEffect(() => {
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const newChars: string[] = [];
    for (let i = 0; i < 50; i++) {
      newChars.push(chars[Math.floor(Math.random() * chars.length)]);
    }
    setMatrixChars(newChars);

    const interval = setInterval(() => {
      const updatedChars = [...newChars];
      const randomIndex = Math.floor(Math.random() * updatedChars.length);
      updatedChars[randomIndex] = chars[Math.floor(Math.random() * chars.length)];
      setMatrixChars(updatedChars);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Progress animation
  useEffect(() => {
    const duration = 4000; // 4 seconds
    const interval = 50;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const newProgress = (step / steps) * 100;
      setProgress(newProgress);

      // Update phase based on progress
      if (newProgress > 20 && currentPhase === 0) setCurrentPhase(1);
      if (newProgress > 40 && currentPhase === 1) setCurrentPhase(2);
      if (newProgress > 60 && currentPhase === 2) setCurrentPhase(3);
      if (newProgress > 80 && currentPhase === 3) setCurrentPhase(4);

      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete, currentPhase]);

  return (
    <div className="fixed inset-0 bg-black z-[100] overflow-hidden">
      {/* Matrix Rain Background */}
      <div className="absolute inset-0 opacity-10">
        {matrixChars.map((char, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-500 font-mono text-sm"
            style={{
              left: `${(i * 2) % 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, 1000],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {char}
          </motion.div>
        ))}
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Scan Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30"
          animate={{
            y: [0, window.innerHeight],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
        {/* Logo/Name with Glitch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-4 glitch-text"
            data-text="AHAAN LUTHER"
            animate={{
              textShadow: [
                '0 0 10px rgba(0, 255, 255, 0.8)',
                '0 0 20px rgba(0, 255, 255, 0.8)',
                '0 0 10px rgba(0, 255, 255, 0.8)',
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              AHAAN LUTHER
            </span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-cyan-500 font-mono text-xl md:text-2xl"
          >
            {'<'} AI Engineer {'/>'} 
          </motion.div>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="w-full max-w-2xl bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,255,255,0.3)]"
        >
          {/* Terminal Header */}
          <div className="bg-gradient-to-r from-cyan-900/50 to-purple-900/50 px-4 py-2 flex items-center gap-2 border-b border-cyan-500/30">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-cyan-500 text-sm font-mono ml-4">system.boot</div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 font-mono text-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-2"
              >
                {phases.slice(0, currentPhase + 1).map((phase, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className={i === currentPhase ? 'text-cyan-400' : 'text-gray-500'}>
                      {phase}
                    </span>
                    {i === currentPhase && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="text-cyan-400"
                      >
                        _
                      </motion.span>
                    )}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="mt-8 space-y-2">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Loading Portfolio...</span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
                  style={{ width: `${progress}%` }}
                  initial={{ width: 0 }}
                />
              </div>
            </div>

            {/* System Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
              <div className="text-gray-500">
                <span className="text-cyan-400">AI Models:</span> 3 active
              </div>
              <div className="text-gray-500">
                <span className="text-cyan-400">Projects:</span> 3 loaded
              </div>
              <div className="text-gray-500">
                <span className="text-cyan-400">Tech Stack:</span> 15+ tools
              </div>
              <div className="text-gray-500">
                <span className="text-cyan-400">Status:</span> <span className="text-green-500">Online</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skip Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={onComplete}
          className="mt-8 px-6 py-2 border border-cyan-500/30 text-cyan-500 rounded-full hover:bg-cyan-500/10 transition-all font-mono text-sm group"
        >
          Skip Intro
          <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </motion.button>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-cyan-500/30"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-cyan-500/30"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-cyan-500/30"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-cyan-500/30"></div>
    </div>
  );
};

export default IntroPage;
