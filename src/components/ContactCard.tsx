import React from 'react';
import { Phone, Instagram, Send as TelegramIcon, Clock, Copy, Check, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ContactCard: React.FC = () => {
  const { language, t } = useLanguage();
  const [copiedPhone, setCopiedPhone] = React.useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div id="contact" className="col-span-1 md:col-span-2 lg:col-span-3">
      <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-[#E7E0D6] p-6 sm:p-8 shadow-xs hover:border-[#C05638]/40 transition-all duration-300">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#F7E7E2] text-[#C05638]">
                {language === 'uz' ? 'Aloqa va Maslahat' : 'Contact & Consultation'}
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#1C1B1A]">
                {t('contact.title')}
              </h2>
              <p className="text-xs text-[#1C1B1A]/75 font-sans leading-relaxed">
                {t('contact.subtitle')}
              </p>
            </div>

            <div className="space-y-4 text-xs text-[#1C1B1A]">
              {/* Phone */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D6]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F7E7E2] text-[#C05638]">
                    <Phone className="w-5 h-5 shrink-0" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#1C1B1A]">+998 91 691 56 92</p>
                    <p className="text-[10px] text-[#1C1B1A]/60">{t('contact.phoneTitle')}</p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('+998916915692')}
                  className="px-3 py-2 rounded-xl bg-white border border-[#E7E0D6] hover:bg-[#F3EFEA] text-[#1C1B1A] transition-colors flex items-center gap-1.5 text-xs font-medium"
                  title="Nusxalash"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-600">{language === 'uz' ? 'Nusxalandi' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#1C1B1A]/70" />
                      <span>{language === 'uz' ? 'Nusxalash' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D6]">
                <div className="p-2.5 rounded-xl bg-[#F7E7E2] text-[#C05638]">
                  <Clock className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <p className="font-semibold text-[#1C1B1A]">{t('contact.hoursTitle')}</p>
                  <p className="text-[#1C1B1A]/70">{t('contact.hoursVal')}</p>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-1">
                <a
                  href="https://t.me/BarnoHaya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#C05638] text-white hover:bg-[#A8472B] text-xs font-semibold transition-all shadow-xs"
                >
                  <TelegramIcon className="w-4 h-4" />
                  <span>Telegram Kanal: @BarnoHaya</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Direct Messaging Card / Quick Consult */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#FAF8F5] to-[#F3EFEA] border border-[#E7E0D6] rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C05638] text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#1C1B1A]">
                  {language === 'uz' ? 'Onlayn Maslahat Oling' : 'Get Free Online Consultation'}
                </h3>
                <p className="text-xs text-[#1C1B1A]/70">
                  {language === 'uz' ? 'Savollaringiz bo\'lsa bizga yozing' : 'Have questions? Message us directly'}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#1C1B1A]/80 leading-relaxed font-sans">
              {language === 'uz'
                ? 'Libos tanlash, bichim va matolar bo\'yicha bepul maslahat olmoqchi bo\'lsangiz, Telegram orqali biz bilan bevosita bog\'lanishingiz mumkin.'
                : 'For inquiries regarding fabric choice, sizing, or custom modest dress design, feel free to reach out to us directly via Telegram.'}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <a
                href="https://t.me/BarnoHaya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1C1B1A] text-white text-xs font-medium hover:bg-[#33312E] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C05638]" />
                <span>{language === 'uz' ? 'Telegramda Yozish' : 'Message on Telegram'}</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
