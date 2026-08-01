import React from 'react';
import { motion } from 'motion/react';
import { studioHeroImg } from '../data/portfolioData';
import { Scissors, Sparkles, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroCardProps {
  onOpenOrderForm: () => void;
  onExplorePortfolio: () => void;
}

export const HeroCard: React.FC<HeroCardProps> = ({
  onOpenOrderForm,
  onExplorePortfolio
}) => {
  const { t } = useLanguage();

  return (
    <div id="hero" className="col-span-1 md:col-span-2 lg:col-span-3">
      <div className="relative rounded-3xl overflow-hidden bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 sm:p-10 lg:p-12 shadow-xs group hover:border-[#C05638]/30 transition-all duration-300">
        
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7E7E2]/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Studio Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E0D6] text-xs font-medium text-[#1C1B1A]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#C05638] font-semibold">{t('nav.openStatus')}</span>
              <span className="text-[#1C1B1A]/40">•</span>
              <span className="text-[#1C1B1A]/70">{t('nav.acceptingOrders')}</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1C1B1A] leading-[1.1]">
                {t('hero.title')}
              </h1>
              <p className="font-serif italic text-2xl sm:text-3xl text-[#C05638] font-light">
                {t('hero.subtitle')}
              </p>
            </motion.div>

            {/* Subtext description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-[#1C1B1A]/85 max-w-xl leading-relaxed font-sans whitespace-pre-line font-medium"
            >
              {t('hero.description')}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={onOpenOrderForm}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C05638] hover:bg-[#A8472B] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Scissors className="w-4 h-4" />
                <span>{t('hero.placeOrder')}</span>
              </button>

              <button
                onClick={onExplorePortfolio}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F3EFEA] hover:bg-[#E7E0D6] text-[#1C1B1A] text-xs sm:text-sm font-medium transition-all"
              >
                <span>{t('hero.viewPortfolio')}</span>
                <ArrowRight className="w-4 h-4 text-[#C05638]" />
              </button>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#1C1B1A]/70 border-t border-[#E7E0D6]/60"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C05638]" />
                <span>{t('hero.guaranteeFit')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C05638]" />
                <span>{t('hero.expressService')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#C05638]" />
                <span>{t('hero.yearsMastery')}</span>
              </div>
            </motion.div>

          </div>

          {/* Right Image Feature Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 lg:aspect-square shadow-sm border border-[#E7E0D6] group-hover:shadow-md transition-all">
              <img
                src={studioHeroImg}
                alt="Barno Haya Atelier Sewing Studio"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/50 text-[#1C1B1A]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C05638]">{t('hero.highlightTitle')}</p>
                    <p className="font-serif text-base font-medium">{t('hero.highlightDesc')}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center border border-[#E7E0D6]">
                    <Sparkles className="w-4 h-4 text-[#C05638]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
