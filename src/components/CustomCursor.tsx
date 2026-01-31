import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const [clicks, setClicks] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    let trailId = 0;
    let clickId = 0;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Add trail effect
      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: trailId++ }];
        return newTrail.slice(-8); // Keep last 8 trail points
      });

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.onclick !== null ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.style.cursor === 'pointer';

      setIsHovering(isInteractive);
    };

    const handleClick = (e: MouseEvent) => {
      setClicks((prev) => {
        const newClicks = [...prev, { x: e.clientX, y: e.clientY, id: clickId++ }];
        return newClicks.slice(-5); // Keep last 5 clicks
      });
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail Effect */}
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          className="pointer-events-none fixed z-[10000] mix-blend-screen"
          style={{
            left: point.x,
            top: point.y,
          }}
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div
            className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(0, 255, 255, ${
                0.6 - index * 0.08
              }) 0%, transparent 70%)`,
            }}
          />
        </motion.div>
      ))}

      {/* Main Cursor - Inner Dot */}
      <motion.div
        className="pointer-events-none fixed z-[10001] mix-blend-screen"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
      </motion.div>

      {/* Outer Ring */}
      <motion.div
        className="pointer-events-none fixed z-[10000] mix-blend-screen"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
          mass: 0.8,
        }}
      >
        <div
          className="w-8 h-8 rounded-full border-2 border-cyan-400"
          style={{
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.6)',
          }}
        />
      </motion.div>

      {/* Secondary Ring - for extra flair */}
      <motion.div
        className="pointer-events-none fixed z-[9999] mix-blend-screen"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.8 : 1,
          opacity: isHovering ? 1 : 0.3,
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 20,
          mass: 1,
        }}
      >
        <div
          className="w-10 h-10 rounded-full border border-purple-500"
          style={{
            boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
          }}
        />
      </motion.div>

      {/* Crosshair Effect (appears on hover) */}
      {isHovering && (
        <>
          <motion.div
            className="pointer-events-none fixed z-[9998] mix-blend-screen"
            style={{
              left: mousePosition.x,
              top: 0,
              width: '1px',
              height: '100vh',
              background: 'linear-gradient(to bottom, transparent, rgba(0, 255, 255, 0.3), transparent)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="pointer-events-none fixed z-[9998] mix-blend-screen"
            style={{
              left: 0,
              top: mousePosition.y,
              width: '100vw',
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(0, 255, 255, 0.3), transparent)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        </>
      )}

      {/* Click Ripple Effects */}
      {clicks.map((click) => (
        <motion.div
          key={click.id}
          className="pointer-events-none fixed z-[9997]"
          style={{
            left: click.x - 50,
            top: click.y - 50,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div
            className="w-24 h-24 rounded-full border-2 border-cyan-400"
            style={{
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.8)',
            }}
          />
        </motion.div>
      ))}
    </>
  );
};

export default CustomCursor;
