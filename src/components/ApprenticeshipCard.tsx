import React, { useState } from 'react';
import { APPRENTICESHIP_DETAILS_UZ, APPRENTICESHIP_DETAILS_EN } from '../data/portfolioData';
import { ApprenticeshipApplication } from '../types';
import { GraduationCap, Calendar, CheckCircle2, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface ApprenticeshipCardProps {
  isOpenModalInitially?: boolean;
  onCloseModalInitially?: () => void;
}

export const ApprenticeshipCard: React.FC<ApprenticeshipCardProps> = ({
  isOpenModalInitially = false,
  onCloseModalInitially
}) => {
  const { language, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(isOpenModalInitially);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<ApprenticeshipApplication>({
    fullName: '',
    phone: '',
    email: '',
    experienceLevel: 'beginner',
    preferredSchedule: 'full_time',
    motivation: ''
  });

  const [telegramShareUrl, setTelegramShareUrl] = useState<string>('');

  const academyDetails = language === 'uz' ? APPRENTICESHIP_DETAILS_UZ : APPRENTICESHIP_DETAILS_EN;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const chatUrl = 'https://t.me/BarnoHayaChat';
    const currentDate = new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    const expMap: Record<string, string> = {
      beginner: language === 'uz' ? "Boshlang'ich (Mashinada tikishni biladi)" : "Beginner",
      intermediate: language === 'uz' ? "O'rta (Havaskor / Tikuvchi)" : "Intermediate",
      advanced: language === 'uz' ? "Yuqori (Modelyer / Talaba)" : "Advanced",
    };

    const schedMap: Record<string, string> = {
      full_time: language === 'uz' ? "Kechki guruh (Haftasiga 12 soat)" : "Full Time",
      part_time: language === 'uz' ? "Kunduzgi guruh" : "Part Time",
      weekend: language === 'uz' ? "Dam olish kunlari (Weekend)" : "Weekend",
    };

    const rawMessage = language === 'uz'
      ? `🎓 BARNO HAYA ATELIER — TIKISH MASHG'ULOTIGA ARIZA\n\n` +
        `👤 Nomzod: ${formData.fullName}\n` +
        `📞 Telefon: ${formData.phone}\n` +
        `📧 Email: ${formData.email}\n` +
        `✂️ Tajriba: ${expMap[formData.experienceLevel] || formData.experienceLevel}\n` +
        `⏰ Dars Vaqti: ${schedMap[formData.preferredSchedule] || formData.preferredSchedule}\n` +
        `💡 Maqsad/Izoh: ${formData.motivation || "Mavjud emas"}\n` +
        `📅 Sana: ${currentDate}`
      : `🎓 BARNO HAYA ATELIER — SEWING LESSONS APPLICATION\n\n` +
        `👤 Applicant: ${formData.fullName}\n` +
        `📞 Phone: ${formData.phone}\n` +
        `📧 Email: ${formData.email}\n` +
        `✂️ Experience: ${expMap[formData.experienceLevel] || formData.experienceLevel}\n` +
        `⏰ Preferred Schedule: ${schedMap[formData.preferredSchedule] || formData.preferredSchedule}\n` +
        `💡 Motivation: ${formData.motivation || "None"}\n` +
        `📅 Date: ${currentDate}`;

    // Copy formatted application message to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(rawMessage).catch(() => {});
    }

    setTelegramShareUrl(chatUrl);

    // Open @BarnoHayaChat directly
    window.open(chatUrl, '_blank', 'noopener,noreferrer');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (onCloseModalInitially) onCloseModalInitially();
    setTimeout(() => {
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <div id="academy" className="col-span-1 md:col-span-1 lg:col-span-1">
      <div className="h-full rounded-3xl bg-white/70 backdrop-blur-md border border-[#E7E0D6] p-6 shadow-xs hover:border-[#C05638]/40 transition-all duration-300 flex flex-col justify-between space-y-6">
        
        <div className="space-y-4">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#F7E7E2] text-[#C05638]">
              {language === 'uz' ? 'Tikuv Mashg\'ulotlari' : 'Sewing Lessons'}
            </span>
            <span className="text-xs font-semibold text-[#1C1B1A]/60 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#C05638]" />
              {academyDetails.nextCohort}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-medium text-[#1C1B1A]">
              {academyDetails.title}
            </h3>
            <p className="text-xs text-[#1C1B1A]/75 leading-relaxed font-sans">
              {academyDetails.subtitle}
            </p>
          </div>

          {/* Curriculum highlights */}
          <div className="space-y-2 bg-[#FAF8F5] p-3.5 rounded-2xl border border-[#E7E0D6]/80 text-xs">
            <p className="font-semibold text-[#1C1B1A] uppercase tracking-wider text-[10px]">{t('academy.curriculum')}:</p>
            {academyDetails.curriculum.map((item) => (
              <div key={item.module} className="space-y-0.5">
                <p className="font-medium text-[#C05638]">{item.module}</p>
                <p className="text-[11px] text-[#1C1B1A]/60 line-clamp-1">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Requirements bullets */}
          <div className="space-y-1 text-xs text-[#1C1B1A]/80">
            <p className="font-semibold text-[#1C1B1A] text-[11px]">{t('academy.requirements')}:</p>
            {academyDetails.requirements.map((req) => (
              <div key={req} className="flex items-center gap-2 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C05638] shrink-0" />
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#1C1B1A] hover:bg-[#C05638] text-white text-xs font-semibold uppercase tracking-wider shadow-xs transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            <span>{t('academy.applyBtn')}</span>
          </button>
        </div>

      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {(isModalOpen || isOpenModalInitially) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E7E0D6] my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#F3EFEA] hover:bg-[#E7E0D6] text-[#1C1B1A] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C05638]">
                      {language === 'uz' ? 'Tikish Mashg\'ulotiga Yozilish' : 'Sewing Lessons Registration'}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1B1A]">
                      {academyDetails.title}
                    </h3>
                    <p className="text-xs text-[#1C1B1A]/70 font-sans">
                      {language === 'uz' ? 'Mashg\'ulot vaqti va kunlari siz uchun qulay tarzda o\'zaro kelishib belgilanadi.' : 'Class schedule and times are arranged individually for your convenience.'}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                        {language === 'uz' ? 'Ism va Familiyangiz *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={language === 'uz' ? 'Masalan: Nigora Saidova' : 'e.g. Nigora Saidova'}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                          {language === 'uz' ? 'Telefon Raqamingiz *' : 'Phone Number *'}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+998 90 123 4567"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                          {language === 'uz' ? 'Email Manzilingiz *' : 'Email Address *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="nigora@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                          {language === 'uz' ? 'Tikuvchilik Tajribangiz' : 'Sewing Experience'}
                        </label>
                        <select
                          value={formData.experienceLevel}
                          onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                        >
                          <option value="beginner">{language === 'uz' ? 'Boshlang\'ich (Mashinada tikishni biladi)' : 'Beginner (Basic machine user)'}</option>
                          <option value="intermediate">{language === 'uz' ? 'O\'rta (Havaskor / Tikuvchi)' : 'Intermediate (Tailor/Hobbyist)'}</option>
                          <option value="advanced">{language === 'uz' ? 'Yuqori (Modelyer / Talaba)' : 'Advanced (Fashion student/Pro)'}</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                          {language === 'uz' ? 'Dars Vaqti' : 'Preferred Schedule'}
                        </label>
                        <select
                          value={formData.preferredSchedule}
                          onChange={(e) => setFormData({ ...formData, preferredSchedule: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                        >
                          <option value="full_time">{language === 'uz' ? 'Kechki guruh (Haftasiga 12 soat)' : 'Full Time (12 hrs/week)'}</option>
                          <option value="part_time">{language === 'uz' ? 'Kunduzgi guruh' : 'Part Time Evening'}</option>
                          <option value="weekend">{language === 'uz' ? 'Dam olish kunlari (Weekend)' : 'Weekend Masterclass'}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                        {language === 'uz' ? 'Nega akademiyada o\'qishni xohlaysiz?' : 'Why do you wish to join Barno Haya Academy?'}
                      </label>
                      <textarea
                        rows={3}
                        value={formData.motivation}
                        onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                        placeholder={language === 'uz' ? 'Tikuvchilik va modellashtirishdagi maqsadlaringiz haqida yozing...' : 'Share your goals in garment construction or fashion design...'}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#C05638] hover:bg-[#A8472B] text-white text-xs font-semibold uppercase tracking-wider shadow-md transition-all mt-4"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === 'uz' ? 'Arizani Yuborish' : 'Submit Application'}</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F7E7E2] text-[#C05638] mx-auto flex items-center justify-center">
                    <Sparkles className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="font-serif text-2xl font-medium text-[#1C1B1A]">
                    {language === 'uz' ? 'Arizangiz Qabul Qilindi!' : 'Application Received!'}
                  </h4>
                  <p className="text-xs text-[#1C1B1A]/75 max-w-sm mx-auto font-sans leading-relaxed">
                    {language === 'uz'
                      ? <>Rahmat, <span className="font-semibold text-[#1C1B1A]">{formData.fullName}</span>. Akademiya ma'muri arizangizni ko'rib chiqib, 48 soat ichida <span className="font-semibold text-[#1C1B1A]">{formData.phone}</span> raqamingizga qo'ng'iroq qiladi.</>
                      : <>Thank you, <span className="font-semibold text-[#1C1B1A]">{formData.fullName}</span>. Our academy director will review your details and contact you via phone (<span className="font-semibold text-[#1C1B1A]">{formData.phone}</span>) within 48 hours to schedule an interview.</>}
                  </p>
                  <div className="p-3.5 rounded-xl bg-[#0088cc]/10 border border-[#0088cc]/30 text-center text-xs text-[#0088cc] font-medium leading-relaxed">
                    {language === 'uz'
                      ? "✅ Ariza ma'lumotlari nusxalandi! Ochilgan @BarnoHayaChat Telegram manziliga 'Joylash' (Paste / Вставить) tugmasini bosing."
                      : "✅ Application details copied! Paste them directly into the opened @BarnoHayaChat Telegram chat."}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={telegramShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>{language === 'uz' ? "Telegram Chatga O'tish (@BarnoHayaChat)" : "Open Telegram Chat (@BarnoHayaChat)"}</span>
                    </a>

                    <button
                      onClick={closeModal}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#1C1B1A] hover:bg-black text-white text-xs uppercase font-medium"
                    >
                      {language === 'uz' ? 'Yopish' : 'Close'}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
