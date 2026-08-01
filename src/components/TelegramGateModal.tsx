import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertTriangle, ExternalLink, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TelegramGateModalProps {
  onVerified: () => void;
}

export const TelegramGateModal: React.FC<TelegramGateModalProps> = ({ onVerified }) => {
  const { language } = useLanguage();
  const [hasVisitedChannel, setHasVisitedChannel] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const channelUrl = 'https://t.me/BarnoHaya';

  const handleOpenChannel = () => {
    setHasVisitedChannel(true);
    setErrorMessage(null);
    window.open(channelUrl, '_blank', 'noopener,noreferrer');
  };

  const handleConfirm = () => {
    // If user hasn't clicked channel or verified, show red error top banner
    if (!hasVisitedChannel) {
      setErrorMessage(
        language === 'uz'
          ? "Agar telegram kanalga qo'shilmasangiz saytga kira olmaysiz!"
          : "If you don't join the Telegram channel, you won't be able to access the site!"
      );
      return;
    }

    // Successfully verified
    onVerified();
  };

  const handleAlreadyJoined = () => {
    // Direct confirmation for users who are already subscribed
    setHasVisitedChannel(true);
    onVerified();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-[#E7E0D6] shadow-2xl"
      >
        {/* Top Warning Alert Banner (if error triggered) */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-[#D9381E] text-white px-5 py-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold shadow-inner"
            >
              <AlertTriangle className="w-5 h-5 shrink-0 animate-bounce text-amber-200" />
              <span className="leading-snug">{errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Main Header */}
        <div className="p-6 sm:p-8 text-center space-y-5">
          {/* Telegram Icon Badge */}
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0088cc]/10 border border-[#0088cc]/30 flex items-center justify-center text-[#0088cc]">
            <Send className="w-8 h-8 ml-0.5" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#F7E7E2] text-[#C05638]">
              <ShieldAlert className="w-3.5 h-3.5" />
              {language === 'uz' ? 'Majburiy Tasdiqlash' : 'Required Channel Verification'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B1A]">
              {language === 'uz' ? "Ushbu telegram kanalga qo'shiling!" : "Please Join Our Telegram Channel!"}
            </h2>
            <p className="text-xs sm:text-sm text-[#1C1B1A]/70 leading-relaxed font-sans max-w-md mx-auto">
              {language === 'uz'
                ? "Barno Haya Atelier eksklyuziv kolleksiyalari va yangiliklaridan xabardor bo'lish uchun rasmiy Telegram kanalimizga obuna bo'ling."
                : "Subscribe to our official Telegram channel to access Barno Haya Atelier bespoke services and collections."}
            </p>
          </div>

          {/* Telegram Link Card */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D6] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1C1B1A]/80">
                {language === 'uz' ? 'Telegram kanal:' : 'Telegram channel:'}
              </span>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0088cc] hover:underline flex items-center gap-1"
              >
                https://t.me/BarnoHaya
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <button
              onClick={handleOpenChannel}
              type="button"
              className="w-full py-3 px-4 rounded-xl bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              <Send className="w-4 h-4" />
              <span>{language === 'uz' ? "Kanalga O'tish va Qo'shilish (t.me/BarnoHaya)" : "Open Channel & Join"}</span>
            </button>
          </div>

          {/* Action Buttons: Tasdiqlash & Qo'shilganman */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleConfirm}
              type="button"
              className="w-full py-3.5 px-4 rounded-2xl bg-[#C05638] hover:bg-[#A8472B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'uz' ? 'Tasdiqlash' : 'Verify'}</span>
            </button>

            <button
              onClick={handleAlreadyJoined}
              type="button"
              className="w-full py-3.5 px-4 rounded-2xl bg-[#FAF8F5] hover:bg-[#F2ECE4] border border-[#E7E0D6] text-[#1C1B1A] text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <span>{language === 'uz' ? "Qo'shilganman" : "Already Joined"}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
