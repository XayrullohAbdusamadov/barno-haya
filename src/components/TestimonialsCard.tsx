import React from 'react';
import { getTestimonials } from '../data/portfolioData';
import { Star, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TestimonialsCard: React.FC = () => {
  const { language, t } = useLanguage();
  const testimonials = getTestimonials(language);

  return (
    <div id="testimonials" className="col-span-1 md:col-span-2 lg:col-span-2 space-y-5">
      
      {/* Header */}
      <div className="rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
            {t('testimonials.title')}
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#1C1B1A]">
            {language === 'uz' ? 'Mijozlarimizning Mulohazalari' : 'Words From Our Patrons'}
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-1 bg-[#FAF8F5] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] text-xs font-semibold text-[#1C1B1A]">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span>4.9 / 5.0 (480+ Reviews)</span>
        </div>
      </div>

      {/* Testimonials Grid inside Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {testimonials.map((test) => (
          <div
            key={test.id}
            className="rounded-3xl bg-white border border-[#E7E0D6] p-5 shadow-xs hover:shadow-md hover:border-[#C05638]/40 transition-all duration-300 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              {/* Rating stars & verified badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {language === 'uz' ? 'Tasdiqlangan Buyurtma' : 'Verified Order'}
                </span>
              </div>

              <p className="text-xs text-[#1C1B1A]/80 leading-relaxed italic font-sans">
                “{test.text}”
              </p>
            </div>

            {/* Client info */}
            <div className="pt-3 border-t border-[#E7E0D6]/60 flex items-center gap-3">
              <img
                src={test.avatar}
                alt={test.clientName}
                className="w-10 h-10 rounded-full object-cover border border-[#E7E0D6] shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-sm font-semibold text-[#1C1B1A] truncate">
                  {test.clientName}
                </p>
                <p className="text-[10px] text-[#C05638] font-medium truncate">
                  {test.garmentOrdered}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
