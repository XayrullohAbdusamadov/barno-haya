import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LogoProps {
  variant?: 'header' | 'hero' | 'minimal' | 'monochrome' | 'dark';
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'header',
  className = '',
  showTagline = false
}) => {
  const { language } = useLanguage();
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#1C1B1A]';
  const accentColor = '#C05638';

  const taglineText = language === 'uz' ? 'SHAXSIY TIKUVCHILIK XIZMATI' : 'CUSTOM TAILORING SERVICE';

  if (variant === 'minimal') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <svg
          viewBox="0 0 36 36"
          className="w-8 h-8 text-[#C05638]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Needle */}
          <path d="M26 6 L12 26" />
          {/* Eye of needle */}
          <ellipse cx="26" cy="6" rx="1" ry="2" transform="rotate(-45 26 6)" fill="currentColor" />
          {/* Thread curve */}
          <path
            d="M27 5 C 33 12, 33 22, 18 31 C 10 36, 4 28, 10 20"
            strokeDasharray="3 2"
            className="text-[#C05638]/70"
          />
        </svg>
        <span className="font-serif font-semibold text-lg tracking-wide text-[#1C1B1A]">
          Barno Haya
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className="relative inline-flex items-center group">
        <span className={`font-serif text-2xl md:text-3xl font-semibold tracking-wider ${textColor} transition-colors`}>
          BARNO HAYA
        </span>
        
        {/* Needle and Stitch SVG Motif underneath */}
        <div className="absolute -bottom-1.5 left-0 w-full overflow-visible pointer-events-none">
          <svg
            viewBox="0 0 200 16"
            className="w-full h-3"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Dashed stitched line */}
            <path
              d="M 2,8 L 165,8"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            {/* Needle angled at end of stitch line */}
            <g transform="translate(160, 1) rotate(15)">
              <path
                d="M 0,7 L 30,7"
                stroke={accentColor}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="2" cy="7" r="1" fill={accentColor} />
            </g>
            {/* Gentle thread loop extending past needle */}
            <path
              d="M 188,8 C 196,2 198,14 200,8"
              stroke={accentColor}
              strokeWidth="1.2"
              strokeDasharray="2 2"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>

      {showTagline && (
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C05638] font-medium mt-2">
          {taglineText}
        </span>
      )}
    </div>
  );
};
