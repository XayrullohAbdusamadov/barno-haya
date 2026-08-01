import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const FloatingToolsBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft gradient background shift */}
      <div 
        className="absolute inset-0 transition-colors duration-[10000ms] ease-in-out"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #FAF8F5 0%, #F5F0E8 60%, #EFE9DE 100%)'
        }}
      />

      {/* Floating Tailoring Tools SVG Line-Art Layer */}
      <div className="absolute inset-0 opacity-[0.14] text-[#88361E]">
        {/* Tool 1: Fabric Shears / Scissors (Top Left) */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 8, -5, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * 0.5}px, ${scrollY * -0.05 + mousePos.y * 0.5}px, 0)`
          }}
          className="absolute top-[12%] left-[6%] w-24 h-24"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {/* Scissors Blades */}
            <circle cx="25" cy="75" r="12" />
            <circle cx="75" cy="75" r="12" />
            <path d="M 33,67 L 65,20" />
            <path d="M 67,67 L 35,20" />
            <circle cx="50" cy="43" r="3" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Tool 2: Thread Spool & Loose Thread (Top Right) */}
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * -0.6}px, ${scrollY * -0.08 + mousePos.y * -0.4}px, 0)`
          }}
          className="absolute top-[18%] right-[8%] w-28 h-28"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="30" y="20" width="40" height="60" rx="4" />
            <line x1="25" y1="20" x2="75" y2="20" strokeWidth="3" />
            <line x1="25" y1="80" x2="75" y2="80" strokeWidth="3" />
            {/* Wound thread lines */}
            <line x1="30" y1="32" x2="70" y2="32" strokeDasharray="3 2" />
            <line x1="30" y1="42" x2="70" y2="42" strokeDasharray="3 2" />
            <line x1="30" y1="52" x2="70" y2="52" strokeDasharray="3 2" />
            <line x1="30" y1="62" x2="70" y2="62" strokeDasharray="3 2" />
            {/* Loose thread wave */}
            <path d="M 70,62 C 90,70 85,95 60,90 C 40,85 20,95 10,80" strokeDasharray="4 2" />
          </svg>
        </motion.div>

        {/* Tool 3: Measuring Tape Loop (Mid Right) */}
        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [0, 12, 0]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * 0.4}px, ${scrollY * -0.06 + mousePos.y * 0.6}px, 0)`
          }}
          className="absolute top-[48%] right-[12%] w-32 h-32"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M 10,50 C 30,10 70,10 90,50 C 70,90 30,90 10,50 Z" />
            {/* Measurement ticks */}
            <line x1="25" y1="30" x2="28" y2="35" />
            <line x1="35" y1="22" x2="38" y2="28" />
            <line x1="50" y1="18" x2="50" y2="25" />
            <line x1="65" y1="22" x2="62" y2="28" />
            <line x1="75" y1="30" x2="72" y2="35" />
          </svg>
        </motion.div>

        {/* Tool 4: Thimble & Buttons (Mid Left) */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -15, 0]
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * -0.5}px, ${scrollY * -0.07 + mousePos.y * -0.5}px, 0)`
          }}
          className="absolute top-[55%] left-[5%] w-24 h-24"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            {/* Thimble */}
            <path d="M 30,30 Q 50,20 70,30 L 65,70 Q 50,75 35,70 Z" />
            <line x1="33" y1="40" x2="67" y2="40" strokeDasharray="2 2" />
            <line x1="34" y1="50" x2="66" y2="50" strokeDasharray="2 2" />
            <line x1="35" y1="60" x2="65" y2="60" strokeDasharray="2 2" />
            {/* Floating button nearby */}
            <circle cx="85" cy="30" r="10" />
            <circle cx="82" cy="28" r="1.5" fill="currentColor" />
            <circle cx="88" cy="28" r="1.5" fill="currentColor" />
            <circle cx="82" cy="32" r="1.5" fill="currentColor" />
            <circle cx="88" cy="32" r="1.5" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Tool 5: Dress Form / Mannequin Silhouette (Lower Right) */}
        <motion.div
          animate={{
            y: [0, -22, 0],
            rotate: [0, 6, 0]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * 0.7}px, ${scrollY * -0.09 + mousePos.y * 0.3}px, 0)`
          }}
          className="absolute bottom-[10%] right-[6%] w-28 h-36"
        >
          <svg viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="1.8">
            {/* Neck & Shoulder */}
            <path d="M 40,20 C 40,10 60,10 60,20 L 75,30 C 80,40 70,55 65,65 C 60,75 62,85 58,90 L 42,90 C 38,85 40,75 35,65 C 30,55 20,40 25,30 Z" />
            {/* Base stand */}
            <line x1="50" y1="90" x2="50" y2="115" strokeWidth="2.5" />
            <line x1="35" y1="115" x2="65" y2="115" strokeWidth="2.5" />
          </svg>
        </motion.div>

        {/* Tool 6: Long Threading Needle & Pincushion (Lower Left) */}
        <motion.div
          animate={{
            y: [0, 18, 0],
            rotate: [0, -8, 0]
          }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${mousePos.x * -0.4}px, ${scrollY * -0.04 + mousePos.y * -0.6}px, 0)`
          }}
          className="absolute bottom-[14%] left-[8%] w-24 h-24"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            {/* Pincushion */}
            <path d="M 20,70 Q 50,50 80,70 Q 50,90 20,70 Z" />
            {/* Pins sticking out */}
            <line x1="35" y1="63" x2="25" y2="40" />
            <circle cx="23" cy="38" r="3" fill="currentColor" />
            <line x1="50" y1="60" x2="50" y2="30" />
            <circle cx="50" cy="28" r="3" fill="currentColor" />
            <line x1="65" y1="63" x2="75" y2="40" />
            <circle cx="77" cy="38" r="3" fill="currentColor" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
