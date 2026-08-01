import React, { useState } from 'react';
import { masterTailorImg } from '../data/portfolioData';
import { Check, Feather } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AboutCard: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'story' | 'philosophy' | 'techniques'>('story');

  return (
    <div id="about" className="col-span-1 md:col-span-2 lg:col-span-2">
      <div className="h-full rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 sm:p-8 shadow-xs hover:border-[#C05638]/30 transition-all duration-300 flex flex-col justify-between">
        
        <div className="space-y-6">
          {/* Header Tag */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#F3EFEA] text-[#C05638]">
              {language === 'uz' ? 'Atelier Haqida' : 'About The Atelier'}
            </span>
            <span className="text-xs text-[#1C1B1A]/50 font-serif italic">Est. 2012</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            {/* Atelier Couture Dress Image */}
            <div className="sm:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden aspect-3/4 border border-[#E7E0D6] shadow-xs">
                <img
                  src={masterTailorImg}
                  alt="Barno Haya Atelier Dress"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="font-serif text-lg font-medium leading-tight">BARNO HAYA</p>
                  <p className="text-[11px] text-white/90 font-sans">
                    {language === 'uz' ? 'Muslimalar uchun zamonaviy liboslar' : 'Custom Modest & Couture Gowns'}
                  </p>
                </div>
              </div>
            </div>

            {/* Content Tabs & Narrative */}
            <div className="sm:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1B1A]">
                {language === 'uz'
                  ? 'Burch, Nafosat va Milliy Mahorat Uyg\'unligi'
                  : 'Crafting Elegance Through Precision & Heritage'}
              </h2>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F3EFEA] text-xs">
                <button
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
                    activeTab === 'story'
                      ? 'bg-white text-[#C05638] shadow-xs'
                      : 'text-[#1C1B1A]/70 hover:text-[#1C1B1A]'
                  }`}
                >
                  {language === 'uz' ? 'Tariximiz' : 'Our Story'}
                </button>
                <button
                  onClick={() => setActiveTab('philosophy')}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
                    activeTab === 'philosophy'
                      ? 'bg-white text-[#C05638] shadow-xs'
                      : 'text-[#1C1B1A]/70 hover:text-[#1C1B1A]'
                  }`}
                >
                  {language === 'uz' ? 'Falsafamiz' : 'Philosophy'}
                </button>
                <button
                  onClick={() => setActiveTab('techniques')}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
                    activeTab === 'techniques'
                      ? 'bg-white text-[#C05638] shadow-xs'
                      : 'text-[#1C1B1A]/70 hover:text-[#1C1B1A]'
                  }`}
                >
                  {language === 'uz' ? 'Mahorat' : 'Artistry'}
                </button>
              </div>

              {/* Tab Contents */}
              <div className="text-xs sm:text-sm text-[#1C1B1A]/80 leading-relaxed min-h-[110px]">
                {activeTab === 'story' && (
                  <p className="animate-in fade-in duration-200">
                    {language === 'uz'
                      ? 'Usta Barno Haya tomonidan 14 yillik tajriba va izlanishlar natijasida tashkil etilgan studiyamiz har bir inson uchun uning o\'ziga xos gavda shakliga va xarakteriga mos keladigan kiyimlarni yaratishni maqsad qilgan.'
                      : 'Founded by Master Tailor Barno Haya after 14 years of intensive training in classical pattern cutting and haute couture, our studio was created with one single premise: true luxury is clothing engineered to fit one unique individual perfectly.'}
                  </p>
                )}

                {activeTab === 'philosophy' && (
                  <p className="animate-in fade-in duration-200">
                    {language === 'uz'
                      ? 'Biz ommaviy standart kiyimlarga qarshimiz. Har bir qolip qog\'ozda individual ravishda chiziladi va matoga qo\'lda ko\'chiriladi. Kiyim insonga erkinlik va ichki ishonch bag\'ishlashi kerak.'
                      : 'We reject fast fashion and mass production. Every seam, dart, and shoulder slope is hand-drafted on paper to honor the human silhouette. We believe clothing should feel like a natural extension of your spirit.'}
                  </p>
                )}

                {activeTab === 'techniques' && (
                  <div className="space-y-2 animate-in fade-in duration-200">
                    <div className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C05638] mt-0.5 shrink-0" />
                      <span>{language === 'uz' ? 'Muslimalar uchun bejirim va zamonaviy yopiq bichimlar' : 'Custom modest silhouettes and graceful drapes'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C05638] mt-0.5 shrink-0" />
                      <span>{language === 'uz' ? 'Fransuzcha choklar va qo\'lda ishlov berilgan etaklar' : 'French seam finishing and hand-rolled edge hems'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C05638] mt-0.5 shrink-0" />
                      <span>{language === 'uz' ? 'Milliy zar ip bilan zardozi kashtachilik san\'ati' : 'Traditional Zardozi metallic gold embroidery'}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer highlight quote */}
        <div className="mt-6 pt-4 border-t border-[#E7E0D6] flex items-center justify-between text-xs text-[#1C1B1A]/60">
          <div className="flex items-center gap-2">
            <Feather className="w-4 h-4 text-[#C05638]" />
            <span>{language === 'uz' ? '100% Qo\'l Mehnati va Aniq Bichim' : '100% Handcrafted Precision'}</span>
          </div>
          <span className="font-serif italic font-medium text-[#C05638]">Toshkent Atelier</span>
        </div>

      </div>
    </div>
  );
};
