import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'uz' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'uz',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const translations: Record<Language, Record<string, string>> = {
  uz: {
    // Header & Navigation
    'nav.about': 'Men Haqimda',
    'nav.portfolio': 'Liboslar / Ishlarim',
    'nav.services': 'Xizmatlar va Narxlar',
    'nav.academy': 'Tikuv Darslari',
    'nav.testimonials': 'Mijozlar Fikri',
    'nav.contact': 'Aloqa',
    'nav.joinAcademy': 'Tikishni O\'rganish',
    'nav.placeOrder': 'Buyurtma Berish',
    'nav.openStatus': 'Qabul Ochiq',
    'nav.acceptingOrders': 'Sifatli tikish va kiyim ta\'mirlash buyurtmalari qabul qilinmoqda',

    // Hero Card
    'hero.title': 'BARNO HAYA',
    'hero.subtitle': '“Har bir chokda o\'zgacha mehr va ozodalik.”',
    'hero.description': 'Sifatli kiyim - chiroyli qomat\nOrzuyingizdagi libosni BARNO HAYA bilan yarating\nMuslimalar uchun zamonaviy liboslar tikib berish uchun zakaz olamiz',
    'hero.placeOrder': 'Buyurtma Berish',
    'hero.viewPortfolio': 'Liboslarni Ko\'rish',
    'hero.guaranteeFit': 'Mukammal o\'tirishi kafolatlangan',
    'hero.expressService': 'Tezkor ta\'mirlash va tikish',
    'hero.yearsMastery': '10+ Yillik Tajriba va Mehr',
    'hero.highlightTitle': 'Shaxsiy Tikuvchilik',
    'hero.highlightDesc': 'Nafis Ipak va Mehr Bilan Tikilgan Liboslar',

    // About Card
    'about.title': 'Barno Haya — Shaxsiy Tikuvchingiz',
    'about.role': 'Tajribali Tikuvchi va Libos Ustasi',
    'about.bio': 'Ko\'p yillik tajribam bilan xotin-qizlar va muslimalar uchun turli chiroyli ko\'ylaklar, bayramona liboslar va kiyim ta\'mirlash xizmatini taklif etaman. Har bir libosni alohida mehnat va samimiyat bilan tikib beraman.',
    'about.experience': '10+ yillik tajriba',
    'about.clientsCount': '500+ mamnun mijozlar',
    'about.specialty': 'Oqshom, muslima va kundalik liboslar',

    // Stats Card
    'stats.title': 'Tikuvchilik Natijalari',
    'stats.subtitle': 'Har bir tikilgan libos ortida mijozlarimiz quvonchi va ishonchi bor',
    'stats.stat1.label': 'Tikilgan Liboslar',
    'stats.stat1.sub': 'Nafis ko\'ylaklar va muslima liboslari',
    'stats.stat2.label': 'Yillik Tajriba',
    'stats.stat2.sub': 'Tikuvchilik va bichish sohasida',
    'stats.stat3.label': 'Telegram Obunachilari',
    'stats.stat3.sub': '@BarnoHaya rasmiy kanali',
    'stats.stat4.label': 'Mijozlar Mamnunligi',
    'stats.stat4.sub': 'Doimiy va qadrli mijozlarimiz',

    // Portfolio Grid
    'portfolio.title': 'Tikilgan Liboslar va Ishlar',
    'portfolio.subtitle': 'Shaxsiy buyurtma bo\'yicha tikilgan nafis ko\'ylaklar va liboslar to\'plami',
    'portfolio.all': 'Barchasi',
    'portfolio.bridal': 'Kelinlik va Oqshom',
    'portfolio.bespoke': 'Alohida Bichim va Liboslar',
    'portfolio.traditional': 'Milliy va Zardozi',
    'portfolio.alterations': 'Ta\'mirlash va Tikish',
    'portfolio.restyling': 'Restavratsiya va Qayta Ishlash',
    'portfolio.orderThisStyle': 'Shu Uslubda Buyurtma Berish',
    'portfolio.fabric': 'Mato tarkibi',
    'portfolio.craftTime': 'Tikilish vaqti',
    'portfolio.highlights': 'Xususiyatlari',
    'portfolio.priceFrom': 'Taxminiy narxi',

    // Services
    'services.title': 'Tikuvchilik Xizmatlari va Narxlar',
    'services.subtitle': 'Qulay va hamyonbop narxlarda sifatli kiyim tikish hamda ta\'mirlash',
    'services.selectBtn': 'Ushbu Xizmatni Tanlash',
    'services.turnaround': 'Tayyor bo\'lish muddati',
    'services.includes': 'Xizmat ichiga kiradi:',
    'services.recommended': 'Tavsiya etiladi:',

    // Academy / Sewing Lessons
    'academy.title': 'Tikuvchilik va Bichish Sirlarini O\'rganish',
    'academy.subtitle': 'Uy sharoitida tikuv mashinasidan to\'g\'ri foydalanish hamda oddiy kiyim bichishni o\'rganing.',
    'academy.nextCohort': 'Qabul:',
    'academy.duration': 'Muddati:',
    'academy.applyBtn': 'Mashg\'ulotga Yozilish',
    'academy.curriculum': 'O\'quv Mashg\'ulotlari',
    'academy.requirements': 'Talablar va Shartlar',

    // Testimonials
    'testimonials.title': 'Mijozlarimiz Fikrlari',
    'testimonials.subtitle': 'Liboslarimiz va xizmatlarimiz haqida mijozlarimizning samimiy mulohazalari',

    // Order Form
    'order.title': 'Individual Libos Buyurtma Qilish',
    'order.subtitle': 'O\'zingiz orzu qilgan modelni tanlang yoki rasm yuboring. Biz uni mukammal darajada tikib beramiz.',
    'order.fullName': 'Ism va Familiyangiz',
    'order.phone': 'Telefon Raqamingiz',
    'order.email': 'E-mail manzilingiz (Ixtiyoriy)',
    'order.serviceType': 'Xizmat Turi yoki Libos Modeli',
    'order.fabric': 'Mato va Rang Afzalligingiz',
    'order.date': 'Libos Tayyor Bo\'lishi Kerak Bo\'lgan Sana',
    'order.measurementsChoice': 'O\'lchamlarni Topshirish Usuli',
    'order.inStudio': 'Atelierda o\'lcham topshiraman (Tavsiya etiladi)',
    'order.selfSubmit': 'O\'lchamlarni o\'zim kiritaman',
    'order.chest': 'Ko\'krak aylanasi (sm)',
    'order.waist': 'Bel aylanasi (sm)',
    'order.hips': 'Boksa aylanasi (sm)',
    'order.height': 'Bo\'yingiz (sm)',
    'order.notes': 'Qo\'shimcha istaklar va tavsif',
    'order.photoRef': 'Libos rasmini yuklash (Ixtiyoriy)',
    'order.submitBtn': 'Buyurtmani Yuborish',
    'order.submitting': 'Yuborilmoqda...',
    'order.successTitle': 'Buyurtmangiz Qabul Qilindi!',
    'order.successMsg': 'Katta rahmat! Usta Barno Haya 15 daqiqa ichida siz bilan bog\'lanadi va kiyim moslashuv vaqti belgilanadi.',

    // Contact
    'contact.title': 'Bog\'lanish va Aloqa',
    'contact.subtitle': 'Savollaringiz bo\'lsa yoki maslahat olmoqchi bo\'lsangiz, biz bilan bevosita bog\'laning',
    'contact.addressTitle': 'Manzilimiz',
    'contact.addressVal': 'Toshkent shahri, Yakkasaroy tumani, Shota Rustaveli ko\'chasi, 42-uy',
    'contact.phoneTitle': 'Telefon va Telegram',
    'contact.hoursTitle': 'Ish Vaqti',
    'contact.hoursVal': 'Dushanba - Shanba: 09:00 - 19:00 (Yekshanba: Dam olish)',
    'contact.socialTitle': 'Ijtimoiy Tarmoqlar',

    // Footer
    'footer.rights': 'Barcha huquqlar himoyalangan.',
    'footer.craftedWith': 'Sehrli choklar va mehr bilan yaratilgan.',

    // Loading Screen
    'loading.text': 'BARNO HAYA ATELIER LOAD...',
    'loading.welcome': 'Xush kelibsiz! Barno Haya Liboslar Studiyasi',
  },
  en: {
    // Header & Navigation
    'nav.about': 'About Atelier',
    'nav.portfolio': 'Portfolio',
    'nav.services': 'Services & Pricing',
    'nav.academy': 'Academy',
    'nav.testimonials': 'Reviews',
    'nav.contact': 'Contact',
    'nav.joinAcademy': 'Join Academy',
    'nav.placeOrder': 'Place an Order',
    'nav.openStatus': 'Atelier Open',
    'nav.acceptingOrders': 'Accepting Bespoke & Fitting Orders',

    // Hero Card
    'hero.title': 'BARNO HAYA',
    'hero.subtitle': '“Every stitch tells a story.”',
    'hero.description': 'Quality attire - elegant fit\nCreate your dream garment with BARNO HAYA\nAccepting orders for modern custom attire for Muslim women',
    'hero.placeOrder': 'Place an Order',
    'hero.viewPortfolio': 'View Portfolio Gallery',
    'hero.guaranteeFit': 'Guaranteed Perfect Fitting',
    'hero.expressService': 'Express Alteration Service',
    'hero.yearsMastery': '14+ Years Craftsmanship',
    'hero.highlightTitle': 'Atelier Highlight',
    'hero.highlightDesc': 'Bespoke Silk & Canvas Handwork',

    // About Card
    'about.title': 'Barno Haya',
    'about.role': 'Lead Couture Designer & Master Artisan',
    'about.bio': 'With over 14 years of couture experience, Master Barno creates bespoke patterns for every client with uncompromising attention to fabric dynamics and hand-tailored structural integrity.',
    'about.experience': '14+ Years Experience',
    'about.clientsCount': '1,850+ Happy Clients',
    'about.specialty': 'Eveningwear, Traditional & Modest Couture Gowns',

    // Stats Card
    'stats.title': 'Studio Milestones',
    'stats.subtitle': 'Numbers representing our dedication and client trust',
    'stats.stat1.label': 'Garments Crafted',
    'stats.stat1.sub': 'Custom gowns & modest dresses',
    'stats.stat2.label': 'Years Experience',
    'stats.stat2.sub': 'Tailoring & dressmaking experience',
    'stats.stat3.label': 'Telegram Subscribers',
    'stats.stat3.sub': 'On official @BarnoHaya channel',
    'stats.stat4.label': 'Client Satisfaction Rate',
    'stats.stat4.sub': 'Based on 480+ verified reviews',

    // Portfolio Grid
    'portfolio.title': 'Our Portfolio & Work Gallery',
    'portfolio.subtitle': 'A collection of exquisite garments created in our studio',
    'portfolio.all': 'All',
    'portfolio.bridal': 'Bridal & Gala',
    'portfolio.bespoke': 'Bespoke & Modest',
    'portfolio.traditional': 'Traditional Heritage',
    'portfolio.alterations': 'Fit & Alterations',
    'portfolio.restyling': 'Restyling & Upcycling',
    'portfolio.orderThisStyle': 'Order This Style',
    'portfolio.fabric': 'Fabric',
    'portfolio.craftTime': 'Crafting Time',
    'portfolio.highlights': 'Highlights',
    'portfolio.priceFrom': 'Price Estimate',

    // Services
    'services.title': 'Services & Pricing',
    'services.subtitle': 'Custom solutions tailored to your unique sizing and wardrobe needs',
    'services.selectBtn': 'Select This Service',
    'services.turnaround': 'Turnaround',
    'services.includes': 'Service includes:',
    'services.recommended': 'Recommended for:',

    // Academy / Apprenticeship
    'academy.title': 'Barno Haya Atelier Academy',
    'academy.subtitle': 'Master the time-honored craft of pattern drafting, hand stitching, and couture garment construction.',
    'academy.nextCohort': 'Next Cohort:',
    'academy.duration': 'Duration:',
    'academy.applyBtn': 'Apply for Apprenticeship',
    'academy.curriculum': 'Curriculum Modules',
    'academy.requirements': 'Requirements & Prerequisites',

    // Testimonials
    'testimonials.title': 'Client Reviews',
    'testimonials.subtitle': 'What our clients say about their experience with Barno Haya',

    // Order Form
    'order.title': 'Place a Custom Order',
    'order.subtitle': 'Choose your desired style or upload a design reference. We will bring it to life flawlessly.',
    'order.fullName': 'Full Name',
    'order.phone': 'Phone Number',
    'order.email': 'Email Address (Optional)',
    'order.serviceType': 'Service Type or Garment Style',
    'order.fabric': 'Fabric & Color Preference',
    'order.date': 'Target Completion Date',
    'order.measurementsChoice': 'Measurement Method',
    'order.inStudio': 'In-Studio Fitting (Recommended)',
    'order.selfSubmit': 'Self-Submitted Measurements',
    'order.chest': 'Chest / Bust (cm)',
    'order.waist': 'Waist (cm)',
    'order.hips': 'Hips (cm)',
    'order.height': 'Height (cm)',
    'order.notes': 'Additional Notes & Instructions',
    'order.photoRef': 'Upload Design Photo (Optional)',
    'order.submitBtn': 'Submit Order Request',
    'order.submitting': 'Submitting...',
    'order.successTitle': 'Order Received!',
    'order.successMsg': 'Thank you! Master Barno Haya will contact you within 15 minutes to schedule your first fitting.',

    // Contact
    'contact.title': 'Get In Touch & Contact',
    'contact.subtitle': 'Reach out directly via phone or messaging for consultations and questions',
    'contact.addressTitle': 'Studio Address',
    'contact.addressVal': 'Tashkent, Yakkasaray district, Shota Rustaveli St., 42',
    'contact.phoneTitle': 'Phone & Telegram',
    'contact.hoursTitle': 'Working Hours',
    'contact.hoursVal': 'Monday - Saturday: 09:00 - 19:00 (Sunday: Closed)',
    'contact.socialTitle': 'Social Media',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.craftedWith': 'Crafted with passion and precision.',

    // Loading Screen
    'loading.text': 'BARNO HAYA ATELIER LOADING...',
    'loading.welcome': 'Welcome to Barno Haya Tailoring Studio',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('uz');

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
