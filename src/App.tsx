import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IntroPage from './components/IntroPage';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import LearningJourney from './components/LearningJourney';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 100);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'tech', 'projects', 'journey', 'contact'];
      const current = sections.find((section) => {
        const element = document.getElementById(section === 'home' ? 'hero' : section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', section: 'home' },
    { id: 'about', label: 'About' },
    { id: 'tech', label: 'Tech' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Intro Page */}
      <AnimatePresence>
        {showIntro && (
          <IntroPage onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio */}
      {!showIntro && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-black text-white relative"
        >
          {/* Floating Navigation */}
          <AnimatePresence>
            {showNav && (
              <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 glass rounded-full px-6 py-3 border border-cyan-500/30"
              >
                <ul className="flex gap-6">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                          activeSection === (item.section || item.id)
                            ? 'text-cyan-400'
                            : 'text-gray-400'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Easter egg - Konami code detector */}
          <KonamiEasterEgg />

          {/* Main Content */}
          <div id="hero">
            <Hero />
          </div>
          <About />
          <TechStack />
          <Projects />
          <LearningJourney />
          <Contact />

          {/* Footer */}
          <footer className="relative py-8 px-4 border-t border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent" />
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm">
                  Built by <span className="neon-text font-semibold">Ahaan Luther</span> • Data Science & AI
                </p>
                <div className="flex gap-4 text-sm text-gray-400">
                  <a href="#hero" className="hover:text-cyan-400 transition-colors">
                    Back to Top ↑
                  </a>
                </div>
              </div>

              {/* Animated footer gradient */}
              <div className="mt-6 h-1 w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 gradient-animate rounded-full" />
              
              {/* Fun footer message */}
              <p className="text-center mt-4 text-xs text-gray-500 font-mono">
                console.log("Thanks for visiting! 🚀")
              </p>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  );
}

// Easter egg component
function KonamiEasterEgg() {
  const [, setCode] = useState<string[]>([]);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    const handleKeyDown = (e: KeyboardEvent) => {
      setCode((prev) => {
        const newCode = [...prev, e.key].slice(-10);
        
        if (newCode.join(',') === konamiCode.join(',')) {
          setActivated(true);
          setTimeout(() => setActivated(false), 3000);
        }
        
        return newCode;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {activated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none"
        >
          <div className="text-center">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360, 720],
              }}
              transition={{ duration: 2 }}
              className="text-9xl mb-4"
            >
              🚀
            </motion.div>
            <motion.h2
              className="text-4xl md:text-6xl font-bold neon-text"
              animate={{
                textShadow: [
                  '0 0 10px rgba(0,255,255,0.8)',
                  '0 0 30px rgba(0,255,255,1)',
                  '0 0 10px rgba(0,255,255,0.8)',
                ],
              }}
              transition={{ duration: 1, repeat: 2 }}
            >
              Konami Code Activated!
            </motion.h2>
            <p className="text-xl text-purple-400 mt-4">
              You found the easter egg! 🎉
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
