import React from 'react';
import { getStudioStats } from '../data/portfolioData';
import { Award, Users, Send, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const StatsCard: React.FC = () => {
  const { language, t } = useLanguage();
  const stats = getStudioStats(language);

  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Users className="w-5 h-5 text-[#C05638]" />;
      case 1: return <Award className="w-5 h-5 text-[#C05638]" />;
      case 2: return <Send className="w-5 h-5 text-[#C05638]" />;
      case 3: return <Star className="w-5 h-5 text-[#C05638]" />;
      default: return <Award className="w-5 h-5 text-[#C05638]" />;
    }
  };

  return (
    <div className="col-span-1 md:col-span-1 lg:col-span-1">
      <div className="h-full rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 shadow-xs hover:border-[#C05638]/30 transition-all duration-300 flex flex-col justify-between">
        
        {/* Card Header */}
        <div className="space-y-1">
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
            {t('stats.title')}
          </span>
          <h3 className="font-serif text-2xl font-medium text-[#1C1B1A]">
            {language === 'uz' ? 'Studiyamiz Raqamlarda' : 'By The Numbers'}
          </h3>
        </div>

        {/* 2x2 Stats Grid inside Bento Card */}
        <div className="grid grid-cols-2 gap-3 my-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D6]/70 hover:border-[#C05638]/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B1A] group-hover:text-[#C05638] transition-colors">
                  {stat.value}
                </span>
                <div className="p-1.5 rounded-lg bg-white border border-[#E7E0D6] group-hover:scale-110 transition-transform">
                  {getIcon(idx)}
                </div>
              </div>
              <p className="text-xs font-semibold text-[#1C1B1A] leading-tight">
                {stat.label}
              </p>
              <p className="text-[10px] text-[#1C1B1A]/60 mt-1 line-clamp-1">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="pt-2 border-t border-[#E7E0D6]/60 text-center">
          <p className="text-[11px] text-[#1C1B1A]/60 font-sans italic">
            {language === 'uz' ? '480+ dan ortiq tasdiqlangan kiyib ko\'rish (fitting) asosida' : 'Quality verified by 480+ individual body fittings'}
          </p>
        </div>

      </div>
    </div>
  );
};
