import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 2200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F5] text-[#1C1B1A]"
        >
          {/* Studio Needle & Stitch Loading Animation */}
          <div className="relative flex flex-col items-center">
            {/* SVG Needle stitching in arc */}
            <div className="w-64 h-24 relative mb-4">
              <svg viewBox="0 0 240 80" className="w-full h-full overflow-visible">
                {/* Background ghost line */}
                <path
                  d="M 20,40 Q 120,10 220,40"
                  fill="none"
                  stroke="#E7E0D6"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Animated stitched thread path */}
                <motion.path
                  d="M 20,40 Q 120,10 220,40"
                  fill="none"
                  stroke="#C05638"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, ease: 'easeInOut' }}
                />

                {/* Animated Needle riding along the thread */}
                <motion.g
                  initial={{ offsetDistance: '0%' }}
                  animate={{ offsetDistance: '100%' }}
                  transition={{ duration: 1.8, ease: 'easeInOut' }}
                  style={{
                    offsetPath: "path('M 20,40 Q 120,10 220,40')",
                    offsetRotate: 'auto 90deg'
                  }}
                >
                  {/* Needle icon */}
                  <path
                    d="M 0,-15 L 0,15"
                    stroke="#1C1B1A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="0" cy="-14" r="1.5" fill="#C05638" />
                </motion.g>
              </svg>
            </div>

            {/* Brand Title reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-center"
            >
              <h1 className="font-serif text-3xl md:text-4xl tracking-[0.2em] font-medium text-[#1C1B1A]">
                BARNO HAYA
              </h1>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C05638] font-medium mt-2">
                {language === 'uz' ? 'Har bir chokda mehr va ozodalik' : 'Every stitch made with love'}
              </p>
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="w-36 h-[2px] bg-[#E7E0D6] rounded-full mt-8 overflow-hidden relative">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.0, ease: 'easeInOut' }}
                className="h-full bg-[#C05638]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
