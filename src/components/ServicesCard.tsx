import React from 'react';
import { getServices } from '../data/portfolioData';
import { Clock, Check, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesCardProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesCard: React.FC<ServicesCardProps> = ({ onSelectService }) => {
  const { language, t } = useLanguage();
  const services = getServices(language);

  return (
    <div id="services" className="col-span-1 md:col-span-2 lg:col-span-2 space-y-6">
      
      {/* Bento Header */}
      <div className="rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
            {t('nav.services')}
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#1C1B1A]">
            {t('services.title')}
          </h2>
          <p className="text-xs text-[#1C1B1A]/70 mt-1 font-sans">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E0D6] text-xs text-[#C05638] font-medium flex items-center gap-1.5 shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{language === 'uz' ? '48 soatlik shoshilinch tikuv mavjud' : 'Express 48h Fitting Available'}</span>
        </div>
      </div>

      {/* Services Grid inside Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-3xl bg-white border border-[#E7E0D6] p-6 shadow-xs hover:shadow-md hover:border-[#C05638]/40 transition-all duration-300 flex flex-col justify-between space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#1C1B1A] group-hover:text-[#C05638] transition-colors">
                    {service.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[#1C1B1A]/60">
                    <Clock className="w-3.5 h-3.5 text-[#C05638]" />
                    <span>{service.turnaround}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-serif text-xl font-bold text-[#C05638]">
                    {service.price}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#1C1B1A]/75 leading-relaxed font-sans">
                {service.description}
              </p>

              {/* Inclusions checklist */}
              <div className="space-y-1.5 pt-2 border-t border-[#E7E0D6]/60">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-[#1C1B1A]/60">{t('services.includes')}</p>
                {service.includes.map((inc) => (
                  <div key={inc} className="flex items-center gap-2 text-xs text-[#1C1B1A]/80">
                    <Check className="w-3.5 h-3.5 text-[#C05638] shrink-0" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="pt-2">
              <button
                onClick={() => onSelectService(service.title)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-[#F3EFEA] group-hover:bg-[#C05638] text-[#1C1B1A] group-hover:text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200"
              >
                <span>{t('services.selectBtn')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
