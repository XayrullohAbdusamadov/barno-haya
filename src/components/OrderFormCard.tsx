import React, { useState, useRef, useEffect } from 'react';
import { OrderFormData } from '../types';
import { Scissors, Upload, CheckCircle2, ShieldCheck, Calculator, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

import bridalEveningImg from '../assets/images/bridal_evening_gown_1785047428197.jpg';
import orangeFloralImg from '../assets/images/orange_floral_modest_dress_1785048512369.jpg';
import greyIkkatImg from '../assets/images/grey_ikkat_adras_chapan_1785047994430.jpg';

interface OrderFormCardProps {
  preselectedService?: string;
}

export const OrderFormCard: React.FC<OrderFormCardProps> = ({ preselectedService = '' }) => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    email: '',
    serviceType: preselectedService || (language === 'uz' ? 'Eksklyuziv Oqshom va Kelinlik Liboslari' : 'Bespoke Couture & Eveningwear'),
    fabricPreference: language === 'uz' ? 'Matoni oʻzim olib kelaman' : 'Client Providing Fabric',
    preferredDate: '',
    measurementsProvided: 'in_studio',
    chest: '',
    waist: '',
    hips: '',
    height: '',
    notes: '',
    photoRef: null
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<{ id: string; date: string; telegramUrl: string; formattedMessage: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photoRef: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSamplePhotoSelect = (sampleUrl: string) => {
    setPhotoPreview(sampleUrl);
    setFormData({ ...formData, photoRef: sampleUrl });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const randomId = 'BH-' + Math.floor(100000 + Math.random() * 900000);
    const currentDate = new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    // Format neat design message for Telegram
    const rawMessage = language === 'uz'
      ? `🧵 BARNO HAYA ATELIER — YANGI BUYURTMA (#${randomId})\n\n` +
        `👤 Mijoz: ${formData.fullName}\n` +
        `📞 Telefon: ${formData.phone}\n` +
        `👗 Xizmat turi: ${formData.serviceType}\n` +
        `🧵 Mato va Rang: ${formData.fabricPreference}\n` +
        `📝 Maxsus Izoh: ${formData.notes || 'Mavjud emas'}\n` +
        `📅 Sana: ${currentDate}`
      : `🧵 BARNO HAYA ATELIER — NEW ORDER (#${randomId})\n\n` +
        `👤 Client: ${formData.fullName}\n` +
        `📞 Phone: ${formData.phone}\n` +
        `👗 Service Type: ${formData.serviceType}\n` +
        `🧵 Fabric: ${formData.fabricPreference}\n` +
        `📝 Notes: ${formData.notes || 'None'}\n` +
        `📅 Date: ${currentDate}`;

    // Direct Telegram chat URL (@BarnoHayaChat)
    const chatUrl = 'https://t.me/BarnoHayaChat';

    // Copy formatted order text to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(rawMessage).catch(() => {});
    }

    setTimeout(() => {
      setSubmittedOrder({
        id: randomId,
        date: currentDate,
        telegramUrl: chatUrl,
        formattedMessage: rawMessage
      });
      setIsSubmitting(false);

      // Open @BarnoHayaChat directly in a new window/tab
      window.open(chatUrl, '_blank', 'noopener,noreferrer');
    }, 800);
  };

  return (
    <div id="order" className="col-span-1 md:col-span-2 lg:col-span-3">
      <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-[#E7E0D6] p-6 sm:p-10 shadow-xs hover:border-[#C05638]/40 transition-all duration-300">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Form Info Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#F7E7E2] text-[#C05638]">
                  {language === 'uz' ? 'Individual Yondashuv' : 'Start Your Bespoke Journey'}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B1A]">
                  {t('order.title')}
                </h2>
                <p className="text-xs sm:text-sm text-[#1C1B1A]/75 leading-relaxed font-sans">
                  {t('order.subtitle')}
                </p>
              </div>

              {/* Guarantees List */}
              <div className="space-y-3 bg-[#FAF8F5] p-4 rounded-2xl border border-[#E7E0D6]">
                <div className="flex items-start gap-2.5 text-xs text-[#1C1B1A]">
                  <ShieldCheck className="w-4 h-4 text-[#C05638] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">{language === 'uz' ? 'Atelierda Bepul Kiyib Koʻrish:' : 'Complimentary Body Fitting:'}</span>
                    <p className="text-[11px] text-[#1C1B1A]/60">{language === 'uz' ? 'Usta Barno Haya tomonidan shaxsiy oʻlcham va moslashuv.' : 'Option for in-studio precision measurement by Master Barno Haya.'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#1C1B1A]">
                  <Calculator className="w-4 h-4 text-[#C05638] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">{language === 'uz' ? 'Aniq va Shaffof Narx:' : 'Transparent Quotation:'}</span>
                    <p className="text-[11px] text-[#1C1B1A]/60">{language === 'uz' ? 'Bichish va tikishdan oldin mato va ish haqining aniq hisob-kitobini olasiz.' : 'You will receive an exact fabric + labor estimate before cutting begins.'}</p>
                  </div>
                </div>
              </div>

              {/* Sample Style Chooser for reference */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1B1A]">{language === 'uz' ? 'Namunaviy Model Namunalari:' : 'Quick Sample Inspiration Reference:'}</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: language === 'uz' ? 'Oqshom Libosi' : 'Evening Gown', url: bridalEveningImg },
                    { label: language === 'uz' ? 'Muslima Libosi' : 'Modest Dress', url: orangeFloralImg },
                    { label: language === 'uz' ? 'Baxmal Zardozi' : 'Velvet Embroidery', url: greyIkkatImg }
                  ].map((samp) => (
                    <button
                      type="button"
                      key={samp.label}
                      onClick={() => handleSamplePhotoSelect(samp.url)}
                      className="relative rounded-xl overflow-hidden aspect-square border border-[#E7E0D6] group focus:ring-2 focus:ring-[#C05638]"
                    >
                      <img src={samp.url} alt={samp.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] text-white font-medium text-center p-1">
                        {samp.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Form Fields Side */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                    {t('order.fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={language === 'uz' ? 'Masalan: Malika Ahmedova' : 'e.g. Malika Akhmedova'}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                    {t('order.phone')} (Telegram / Call) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+998 90 987 6543"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                    {t('order.serviceType')} *
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                  >
                    <option value={language === 'uz' ? 'Eksklyuziv Oqshom va Kelinlik Liboslari' : 'Bespoke Couture & Eveningwear'}>
                      {language === 'uz' ? 'Eksklyuziv Oqshom va Kelinlik Liboslari' : 'Bespoke Couture & Eveningwear'}
                    </option>
                    <option value={language === 'uz' ? 'Zamonaviy va Bejirim Muslima Liboslari' : 'Custom Modest & Modern Apparel'}>
                      {language === 'uz' ? 'Zamonaviy va Bejirim Muslima Liboslari' : 'Custom Modest & Modern Apparel'}
                    </option>
                    <option value={language === 'uz' ? 'Kiyim-Kechaklarni Oʻlchamga Keltirish va Taʻmirlash' : 'Precision Fitting & Alterations'}>
                      {language === 'uz' ? 'Kiyim-Kechaklarni Oʻlchamga Keltirish va Taʻmirlash' : 'Precision Fitting & Alterations'}
                    </option>
                    <option value={language === 'uz' ? 'Milliy va Vintage Liboslarni Restavratsiya Qilish' : 'Heritage Restyling & Modernization'}>
                      {language === 'uz' ? 'Milliy va Vintage Liboslarni Restavratsiya Qilish' : 'Heritage Restyling & Modernization'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                    {t('order.fabric')}
                  </label>
                  <select
                    value={formData.fabricPreference}
                    onChange={(e) => setFormData({ ...formData, fabricPreference: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                  >
                    <option value={language === 'uz' ? 'Matoni oʻzim olib kelaman' : 'Client Providing Fabric'}>
                      {language === 'uz' ? 'Matoni oʻzim olib kelaman' : 'Client Providing Fabric'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Photo Upload area */}
              <div>
                <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                  {t('order.photoRef')}
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#E7E0D6] hover:border-[#C05638]/60 bg-[#FAF8F5] rounded-2xl p-4 text-center cursor-pointer transition-colors"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  {photoPreview ? (
                    <div className="flex items-center justify-center gap-3">
                      <img src={photoPreview} alt="Uploaded design ref" className="w-12 h-12 object-cover rounded-xl border border-[#E7E0D6]" />
                      <div className="text-left">
                        <p className="text-xs font-medium text-[#C05638]">{language === 'uz' ? 'Rasm biriktirildi' : 'Reference Image Attached'}</p>
                        <p className="text-[10px] text-[#1C1B1A]/50">{language === 'uz' ? 'Oʻzgartirish uchun bosing' : 'Click to change photo'}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-xs text-[#1C1B1A]/60">
                      <Upload className="w-5 h-5 text-[#C05638]" />
                      <span>{language === 'uz' ? 'Koʻylak rasmi, eskiz yoki kiyim namunasini yuklang' : 'Drag & drop dress sketch, gown photo, or suit style'}</span>
                      <span className="text-[10px] text-[#1C1B1A]/40">(PNG, JPG 10MB gacha)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Special Design Notes */}
              <div>
                <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                  {t('order.notes')}
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={language === 'uz' ? 'Rang afzalligi, yoqa chuqurligi, shleyf uzunligi yoki maxsus istaklar...' : 'Mention color preferences, neckline depth, train length, or deadline requirements...'}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E0D6] text-xs focus:outline-hidden focus:border-[#C05638]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#C05638] hover:bg-[#A8472B] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">{t('order.submitting')}</span>
                ) : (
                  <>
                    <Scissors className="w-4 h-4" />
                    <span>{t('order.submitBtn')}</span>
                  </>
                )}
              </button>

            </form>

          </div>

        {/* Modal Popup Overlay for Order Confirmation Receipt */}
        <AnimatePresence>
          {submittedOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E7E0D6] p-6 sm:p-8 shadow-2xl space-y-6 text-center"
              >
                {/* Close X button */}
                <button
                  onClick={() => setSubmittedOrder(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#FAF8F5] border border-[#E7E0D6] hover:bg-[#F3EFEA] text-[#1C1B1A] transition-colors"
                  title="Yopish"
                >
                  <X className="w-5 h-5 text-[#1C1B1A]/70" />
                </button>

                <div className="w-16 h-16 rounded-full bg-[#F7E7E2] text-[#C05638] mx-auto flex items-center justify-center border-2 border-[#C05638]/30">
                  <CheckCircle2 className="w-9 h-9 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#F7E7E2] text-[#C05638]">
                    {language === 'uz' ? 'Buyurtma Tasdiqlandi' : 'Order Confirmed'}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1B1A]">
                    {language === 'uz' ? `Katta rahmat, ${formData.fullName}!` : `Thank You, ${formData.fullName}!`}
                  </h3>
                  <p className="text-xs text-[#1C1B1A]/70 font-sans leading-relaxed">
                    {t('order.successMsg')}
                  </p>
                </div>

                {/* Order Summary Box */}
                <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D6] text-left text-xs space-y-2.5">
                  <div className="flex items-center justify-between font-semibold border-b border-[#E7E0D6] pb-2">
                    <span>{language === 'uz' ? 'Buyurtma kodi:' : 'Order Reference:'} {submittedOrder.id}</span>
                    <span className="text-[#C05638]">{submittedOrder.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#1C1B1A]/60">{language === 'uz' ? 'Mijoz:' : 'Client:'}</span>
                    <span className="font-medium text-[#1C1B1A]">{formData.fullName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#1C1B1A]/60">{language === 'uz' ? 'Telefon:' : 'Phone:'}</span>
                    <span className="font-medium text-[#1C1B1A]">{formData.phone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#1C1B1A]/60">{language === 'uz' ? 'Tanlangan Xizmat:' : 'Service Selected:'}</span>
                    <span className="font-medium text-[#1C1B1A]">{formData.serviceType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#1C1B1A]/60">{language === 'uz' ? 'Mato Tanlovi:' : 'Fabric Preference:'}</span>
                    <span className="font-medium text-[#1C1B1A]">{formData.fabricPreference}</span>
                  </div>
                </div>

                {/* Notice banner about clipboard */}
                <div className="p-3.5 rounded-xl bg-[#0088cc]/10 border border-[#0088cc]/30 text-center text-xs text-[#0088cc] font-medium leading-relaxed">
                  {language === 'uz'
                    ? '✅ Buyurtma maʻlumotlari nusxalandi! Ochilgan @BarnoHayaChat Telegram manziliga "Joylash" (Paste / Вставить) tugmasini bosing.'
                    : '✅ Order details copied! Paste them directly into the opened @BarnoHayaChat Telegram chat.'}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedOrder.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (navigator.clipboard && submittedOrder.formattedMessage) {
                        navigator.clipboard.writeText(submittedOrder.formattedMessage).catch(() => {});
                      }
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === 'uz' ? 'Telegram Chatga Oʻtish (@BarnoHayaChat)' : 'Open Telegram Chat (@BarnoHayaChat)'}</span>
                  </a>

                  <button
                    onClick={() => setSubmittedOrder(null)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#1C1B1A] hover:bg-black text-white text-xs font-medium uppercase tracking-wider transition-all"
                  >
                    {language === 'uz' ? 'Yangi Buyurtma Berish' : 'Place Another Order'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
