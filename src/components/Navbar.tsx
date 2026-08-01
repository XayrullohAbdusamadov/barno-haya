import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X, Scissors, Globe, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenOrderForm: (serviceType?: string) => void;
  onOpenApprenticeshipModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenOrderForm,
  onOpenApprenticeshipModal
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.portfolio'), href: '#portfolio' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.academy'), href: '#academy' },
    { name: t('nav.testimonials'), href: '#testimonials' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md py-3 shadow-xs border-b border-[#E7E0D6]/60'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group focus:outline-hidden">
          <Logo variant="header" showTagline={false} />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium tracking-wider uppercase text-[#1C1B1A]/70 hover:text-[#C05638] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C05638] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions & Language Switcher */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher Pills */}
          <div className="flex items-center bg-white/70 backdrop-blur-xs border border-[#E7E0D6] rounded-full p-0.5 shadow-2xs">
            <button
              onClick={() => setLanguage('uz')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
                language === 'uz'
                  ? 'bg-[#C05638] text-white shadow-xs'
                  : 'text-[#1C1B1A]/70 hover:text-[#C05638]'
              }`}
              title="O'zbek tili"
            >
              O'ZB
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
                language === 'en'
                  ? 'bg-[#C05638] text-white shadow-xs'
                  : 'text-[#1C1B1A]/70 hover:text-[#C05638]'
              }`}
              title="English"
            >
              ENG
            </button>
          </div>

          <button
            onClick={onOpenApprenticeshipModal}
            className="text-xs font-medium text-[#1C1B1A]/80 hover:text-[#C05638] px-3.5 py-2 rounded-full border border-[#E7E0D6] hover:border-[#C05638]/40 transition-all bg-white/50"
          >
            {t('nav.joinAcademy')}
          </button>

          <button
            onClick={() => onOpenOrderForm()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C05638] hover:bg-[#A8472B] text-white text-xs font-medium tracking-wider uppercase shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{t('nav.placeOrder')}</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex sm:hidden items-center gap-2">
          {/* Mobile language switch button */}
          <button
            onClick={() => setLanguage(language === 'uz' ? 'en' : 'uz')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E0D6] text-[11px] font-bold text-[#C05638] flex items-center gap-1 shadow-2xs"
          >
            <Globe className="w-3 h-3" />
            <span>{language === 'uz' ? 'O\'ZB' : 'ENG'}</span>
          </button>

          <button
            onClick={() => onOpenOrderForm()}
            className="px-3 py-1.5 rounded-full bg-[#C05638] text-white text-[11px] font-medium uppercase"
          >
            {language === 'uz' ? 'Buyurtma' : 'Order'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#1C1B1A] hover:bg-[#F3EFEA] transition-colors focus:outline-hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF8F5] border-b border-[#E7E0D6] px-5 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[#1C1B1A] hover:text-[#C05638] py-2 border-b border-[#E7E0D6]/40 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C05638]" />
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApprenticeshipModal();
              }}
              className="w-full text-center py-2.5 rounded-xl border border-[#E7E0D6] text-xs font-medium text-[#1C1B1A]"
            >
              {t('nav.joinAcademy')}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderForm();
              }}
              className="w-full text-center py-3 rounded-xl bg-[#C05638] text-white text-xs font-medium uppercase tracking-wider shadow-xs"
            >
              {t('nav.placeOrder')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
