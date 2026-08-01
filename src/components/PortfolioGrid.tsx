import React, { useState } from 'react';
import { getPortfolioItems } from '../data/portfolioData';
import { GarmentItem, ServiceCategory } from '../types';
import { Maximize2, X, Scissors, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface PortfolioGridProps {
  onSelectForOrder: (garment: GarmentItem) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onSelectForOrder }) => {
  const { language, t } = useLanguage();
  const [activeLightboxItem, setActiveLightboxItem] = useState<GarmentItem | null>(null);

  const items = getPortfolioItems(language);

  return (
    <div id="portfolio" className="col-span-1 md:col-span-2 lg:col-span-3 space-y-6">
      
      {/* Portfolio Bento Header Bar */}
      <div className="rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 shadow-xs">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
            {t('nav.portfolio')}
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#1C1B1A]">
            {t('portfolio.title')}
          </h2>
          <p className="text-xs text-[#1C1B1A]/70 mt-1 font-sans">
            {t('portfolio.subtitle')}
          </p>
        </div>
      </div>

      {/* Bento Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className={`${item.span} group relative rounded-3xl overflow-hidden bg-white border border-[#E7E0D6] shadow-xs hover:shadow-md hover:border-[#C05638]/40 transition-all duration-300 flex flex-col justify-between cursor-pointer`}
            onClick={() => setActiveLightboxItem(item)}
          >
            {/* Image Container */}
            <div className="relative w-full h-72 sm:h-80 overflow-hidden bg-[#FAF8F5]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-semibold tracking-wider uppercase text-[#C05638] border border-white/40">
                  {item.categoryLabel}
                </span>

                <div className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Card Title & Subtitle */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <p className="font-serif text-xl sm:text-2xl font-medium leading-snug drop-shadow-xs">
                  {item.title}
                </p>
                <div className="flex items-center justify-between text-xs text-white/80 font-sans">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F7E7E2]" />
                    {item.craftingTime}
                  </span>
                  {item.priceEstimate && (
                    <span className="font-semibold text-white bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-xs">
                      {item.priceEstimate}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Card Footer Action */}
            <div className="p-4 bg-white flex items-center justify-between text-xs text-[#1C1B1A]">
              <span className="text-[#1C1B1A]/70 line-clamp-1">{item.fabric}</span>
              <span className="text-[#C05638] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                {language === 'uz' ? 'Ko\'rish' : 'Inspect'} <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E7E0D6] my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all focus:outline-hidden"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Image View */}
                <div className="md:col-span-7 relative bg-[#FAF8F5] min-h-[360px] md:min-h-[520px]">
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/60 text-white backdrop-blur-md text-xs">
                    {activeLightboxItem.categoryLabel}
                  </div>
                </div>

                {/* Right Garment Details */}
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
                      {language === 'uz' ? 'Libos Tafsilotlari' : 'Masterpiece Detail'}
                    </span>
                    
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1B1A] leading-tight">
                      {activeLightboxItem.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#1C1B1A]/80 leading-relaxed font-sans">
                      {activeLightboxItem.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-[#E7E0D6]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#1C1B1A]/60 font-medium">{t('portfolio.fabric')}:</span>
                        <span className="font-semibold text-[#1C1B1A]">{activeLightboxItem.fabric}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#1C1B1A]/60 font-medium">{t('portfolio.craftTime')}:</span>
                        <span className="font-semibold text-[#1C1B1A]">{activeLightboxItem.craftingTime}</span>
                      </div>
                      {activeLightboxItem.priceEstimate && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#1C1B1A]/60 font-medium">{t('portfolio.priceFrom')}:</span>
                          <span className="font-bold text-[#C05638]">{activeLightboxItem.priceEstimate}</span>
                        </div>
                      )}
                    </div>

                    {/* Key Highlights list */}
                    <div className="space-y-2 pt-2">
                      <p className="text-xs font-semibold text-[#1C1B1A] uppercase tracking-wider">{t('portfolio.highlights')}:</p>
                      <div className="space-y-1.5">
                        {activeLightboxItem.highlights.map((hl) => (
                          <div key={hl} className="flex items-center gap-2 text-xs text-[#1C1B1A]/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C05638] shrink-0" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Order Action Button inside Lightbox */}
                  <div className="pt-4 border-t border-[#E7E0D6] space-y-2">
                    <button
                      onClick={() => {
                        const itemToOrder = activeLightboxItem;
                        setActiveLightboxItem(null);
                        onSelectForOrder(itemToOrder);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#C05638] hover:bg-[#A8472B] text-white text-xs uppercase font-semibold tracking-wider shadow-md transition-all"
                    >
                      <Scissors className="w-4 h-4" />
                      <span>{t('portfolio.orderThisStyle')}</span>
                    </button>
                    <p className="text-[10px] text-center text-[#1C1B1A]/50">
                      {language === 'uz' ? 'Gavda o\'lchamini olish va kiyib ko\'rish bilan birga' : 'Includes 1-on-1 body measurement and fitting consultation'}
                    </p>
                  </div>

                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
