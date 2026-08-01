import React from 'react';
import { Logo } from './Logo';
import { Instagram, Send as TelegramIcon, ArrowUp, Code } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t border-[#E7E0D6] bg-white/60 backdrop-blur-md pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#E7E0D6]/70">
          {/* Logo & Tagline */}
          <div className="space-y-2">
            <Logo variant="header" showTagline={true} />
            <p className="text-xs text-[#1C1B1A]/70 max-w-md font-sans">
              {language === 'uz'
                ? 'Qo\'qon shahridagi shaxsiy tikuvchilik, muslimalar uchun zamonaviy liboslar tikish va kiyim ta\'mirlash xizmati.'
                : 'Custom dressmaking, modest apparel tailoring, and precision fitting in Kokand, Uzbekistan.'}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#1C1B1A]/80 uppercase tracking-wider">
            <a href="#portfolio" className="hover:text-[#C05638] transition-colors">{t('nav.portfolio')}</a>
            <a href="#services" className="hover:text-[#C05638] transition-colors">{t('nav.services')}</a>
            <a href="#academy" className="hover:text-[#C05638] transition-colors">{t('nav.academy')}</a>
            <a href="#testimonials" className="hover:text-[#C05638] transition-colors">{t('nav.testimonials')}</a>
            <a href="#contact" className="hover:text-[#C05638] transition-colors">{t('nav.contact')}</a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#FAF8F5] border border-[#E7E0D6] hover:bg-[#F3EFEA] hover:border-[#C05638]/40 text-[#1C1B1A] transition-all"
            title="Tepaga qaytish"
          >
            <ArrowUp className="w-4 h-4 text-[#C05638]" />
          </button>
        </div>

        {/* Bottom copyright, developer attribution & social links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#1C1B1A]/60">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Barno Haya Tikuvchilik va Liboslar Studiyasi. {t('footer.rights')}</p>
            <p className="text-[11px] text-[#C05638]">
              {language === 'uz' ? 'Sayt yaratuvchisi:' : 'Website created by:'}{' '}
              <a
                href="https://t.me/HayrullohAdusamadov"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-[#1C1B1A] transition-colors inline-flex items-center gap-1"
              >
                <Code className="w-3 h-3" />
                Hayrulloh Abdusamadov
              </a>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://t.me/BarnoHaya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#C05638] transition-colors font-medium text-[#C05638]"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>Telegram: @BarnoHaya</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
