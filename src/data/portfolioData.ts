import { GarmentItem, ServicePackage, Testimonial, ApprenticeshipDetails } from '../types';
import modestFloralImg from '../assets/images/floral_frill_dresses_1785047654683.jpg';
import greyIkkatImg from '../assets/images/grey_ikkat_adras_chapan_1785047994430.jpg';
import orangeFloralImg from '../assets/images/orange_floral_modest_dress_1785048512369.jpg';

export interface LocalizedGarmentItem {
  id: string;
  category: 'bridal' | 'bespoke' | 'couture' | 'restyling';
  image: string;
  span: string;
  title: { uz: string; en: string };
  categoryLabel: { uz: string; en: string };
  description: { uz: string; en: string };
  fabric: { uz: string; en: string };
  craftingTime: { uz: string; en: string };
  highlights: { uz: string[]; en: string[] };
  priceEstimate: { uz: string; en: string };
}

export interface LocalizedServicePackage {
  id: string;
  category: string;
  title: { uz: string; en: string };
  price: { uz: string; en: string };
  turnaround: { uz: string; en: string };
  description: { uz: string; en: string };
  includes: { uz: string[]; en: string[] };
  recommendedFor: { uz: string; en: string };
}

export interface LocalizedTestimonial {
  id: string;
  clientName: string;
  avatar: string;
  rating: number;
  garmentOrdered: { uz: string; en: string };
  text: { uz: string; en: string };
}

export const RAW_GARMENTS: LocalizedGarmentItem[] = [
  {
    id: 'garment-4',
    category: 'bespoke',
    image: modestFloralImg,
    span: 'col-span-1 md:col-span-2 row-span-2',
    title: {
      uz: 'Gulli va Fodorli Muslima Ko\'ylak',
      en: 'Floral Modest Dress with Ruffle Accent'
    },
    categoryLabel: {
      uz: 'Kundalik va Bayramona Liboslar',
      en: 'Casual & Formal Modest Wear'
    },
    description: {
      uz: 'Nafis gul gulli matodan tikilgan, yoqasiga va yengiga fodorli bezak berilgan, muslimalar uchun nihoyatda qulay va xushbichim ko\'ylak.',
      en: 'Beautiful floral print modest dress featuring delicate ruffle frill trim along the neckline and sleeves.'
    },
    fabric: {
      uz: 'Nafis Shiffon va Poplin Matosi',
      en: 'Soft Chiffon & Poplin Fabric'
    },
    craftingTime: {
      uz: '12 soat',
      en: '12 hours'
    },
    highlights: {
      uz: ['Fodorli (friz) bezakli yoqa', 'Qulay va erkin bichim', 'Gulli va naqshli mato'],
      en: ['Frilled ruffle neckline', 'Flowing comfortable fit', 'Patterned floral design']
    },
    priceEstimate: {
      uz: "65,000 so'm+",
      en: '65,000 UZS+'
    }
  },
  {
    id: 'garment-2',
    category: 'bespoke',
    image: orangeFloralImg,
    span: 'col-span-1 md:col-span-1 row-span-1',
    title: {
      uz: 'Alohida Bichimdagi Nafis Muslima Libosi',
      en: 'Bespoke Elegant Modest Gown'
    },
    categoryLabel: {
      uz: 'Muslima va Zamonaviy Liboslar',
      en: 'Bespoke Modest Couture'
    },
    description: {
      uz: 'Nafis ipak va shiffon matolaridan tikilgan, muslimalar uchun zamonaviy, yopiq va bejirim oqshom libosi.',
      en: 'Custom designed elegant modest evening dress crafted from premium silk and chiffon with graceful drape and refined detailing.'
    },
    fabric: {
      uz: '100% Tabiiy Ipak va Shiffon',
      en: '100% Pure Natural Silk & Chiffon'
    },
    craftingTime: {
      uz: '48 soat',
      en: '48 hours'
    },
    highlights: {
      uz: ['Zamonaviy yopiq bichim', 'Qo\'lda tikilgan nozik bezaklar', 'Shaxsiy o\'lcham va lekalo'],
      en: ['Modern modest silhouette', 'Hand-stitched delicate accents', 'Custom drafted pattern block']
    },
    priceEstimate: {
      uz: "80,000 so'm+",
      en: '80,000 UZS+'
    }
  },
  {
    id: 'garment-3',
    category: 'couture',
    image: greyIkkatImg,
    span: 'col-span-1 md:col-span-1 row-span-1',
    title: {
      uz: 'Adras va Zardozi Kashtali Shohona Chapan',
      en: 'Heritage Adras & Zardozi Royal Chapan'
    },
    categoryLabel: {
      uz: 'Zardozi va Yuqori Moda',
      en: 'Haute Couture'
    },
    description: {
      uz: 'O\'zbekiston milliy adras va zardozi an\'analari uyg\'unlashgan, sifatli ipak matodan tikilgan shohona chopon va milliy libos.',
      en: 'Traditional Uzbek adras coat tailored from pure silk fabric with refined craftsmanship.'
    },
    fabric: {
      uz: 'Tabiiy Ipak Adras va Zardozi Hoshiyasi',
      en: 'Natural Silk Adras & Zardozi Trimming'
    },
    craftingTime: {
      uz: '36 soat',
      en: '36 hours'
    },
    highlights: {
      uz: ['Klassik adras va milliy bichim', 'Nafis va bejirim hoshiya', 'Oliy navli shoyi mato'],
      en: ['Classic adras pattern & cut', 'Refined hand trimming', 'Premium silk fabric']
    },
    priceEstimate: {
      uz: "150,000 so'm+",
      en: '150,000 UZS+'
    }
  },


];

export const RAW_SERVICES: LocalizedServicePackage[] = [
  {
    id: 'srv-1',
    category: 'bridal',
    title: {
      uz: 'Eksklyuziv Oqshom va Kelinlik Liboslari',
      en: 'Bespoke Couture & Eveningwear'
    },
    price: {
      uz: "85,000 so'm+",
      en: '85,000 UZS+'
    },
    turnaround: {
      uz: '2–4 Hafta',
      en: '3–5 Weeks'
    },
    description: {
      uz: 'Sizning g\'oyangiz asosida yaratiladigan, individual lekalo va bir nechta o\'lchab ko\'rish (fitting) jarayonlaridan iborat noyob ko\'ylak.',
      en: 'One-of-a-kind garment created exclusively from your vision, with multiple precision fitting sessions and custom pattern drafting.'
    },
    includes: {
      uz: [
        'Dastlabki eskiz va matolar tanlovi',
        'Shaxsiy o\'lchamlarni olish maslahati',
        '2–3 marta matoda o\'lchab ko\'rish (musslin)',
        'Qo\'lda pardozlash va g\'ilof sovga'
      ],
      en: [
        'Initial design sketch & fabric curation',
        'Personal body measurement consultation',
        '2 to 3 muslin fitting sessions (toile)',
        'Hand-stitched finishing & garment bag'
      ]
    },
    recommendedFor: {
      uz: 'To\'ylar, tantanalar, qizil yo\'lakcha va maxsus marosimlar',
      en: 'Weddings, galas, red carpet events, custom formalwear'
    }
  },
  {
    id: 'srv-2',
    category: 'bespoke',
    title: {
      uz: 'Zamonaviy va Bejirim Muslima Liboslari',
      en: 'Custom Modest & Modern Apparel'
    },
    price: {
      uz: "80,000 so'm+",
      en: '80,000 UZS+'
    },
    turnaround: {
      uz: '2–3 Hafta',
      en: '2–4 Weeks'
    },
    description: {
      uz: 'Yuqori sifatli ipak, baxmal va tabiiy matolardan muslimalar uchun maxsus o\'lcham va bejirim bichimda tikiladigan zamonaviy liboslar.',
      en: 'Custom modest dresses, abayas, and elegant ensembles crafted to your precise body dimensions using premium textiles.'
    },
    includes: {
      uz: [
        'Shaxsiy lekalo va qolip tayyorlash',
        'Sifatli astar va choklar',
        'Qo\'l mehnati kashtalari',
        '3 marta mukammallik o\'lchovi'
      ],
      en: [
        'Personal pattern drafting',
        'High-grade lining & seam finishing',
        'Hand embroidery accents',
        '3 milestone fitting appointments'
      ]
    },
    recommendedFor: {
      uz: 'Muslimalar uchun zamonaviy liboslar, bayramona va kundalik liboslar',
      en: 'Modest women\'s attire, formal celebrations, elegant everyday wear'
    }
  },
  {
    id: 'srv-3',
    category: 'restyling',
    title: {
      uz: 'Kiyim-Kechaklarni O\'lchamga Keltirish va Ta\'mirlash',
      en: 'Precision Fitting & Alterations'
    },
    price: {
      uz: "55,000 so'm+",
      en: '55,000 UZS+'
    },
    turnaround: {
      uz: '3–5 Kun',
      en: '3–5 Days'
    },
    description: {
      uz: "Tayyor kiyimlaringizni qomatingizga ideal o'tirishini ta'minlash, etagini qisqartirish, toraytirish yoki shaklini to'g'rilash.",
      en: 'Master alteration services to make ready-to-wear garments fit like haute couture. Hems, waist taper, shoulder adjustments, and re-lining.'
    },
    includes: {
      uz: [
        'To\'liq bo\'y-bast va o\'lcham tahlili',
        'Etaklarni qo\'lda ko\'rinmas chok bilan bukish',
        'Astar va zamoklarni almashtirish',
        'Kiyimni bug\'da tekislash va qadoqlash'
      ],
      en: [
        'Precision pinned fitting evaluation',
        'Invisible blind-stitched hemline adjustments',
        'Zipper and lining replacement',
        'Professional steam press & garment check'
      ]
    },
    recommendedFor: {
      uz: 'Kechki ko\'ylaklar, abaya, ko\'ylaklar va qimmatbaho brend kiyimlar',
      en: 'Designer gowns, dresses, abayas, and luxury women\'s wear'
    }
  },
  {
    id: 'srv-4',
    category: 'couture',
    title: {
      uz: 'Milliy va Vintage Liboslarni Restavratsiya Qilish',
      en: 'Heritage Restyling & Modernization'
    },
    price: {
      uz: "65,000 so'm+",
      en: '65,000 UZS+'
    },
    turnaround: {
      uz: '2–3 Hafta',
      en: '2–3 Weeks'
    },
    description: {
      uz: 'Oila xazinasi bo\'lgan vintage yoki milliy liboslarni (zardozi, adras, atlas) saqlab qolgan holda zamonaviy bichimga keltirish.',
      en: 'Breathe new life into beloved vintage heirlooms, family wedding gowns, or ancestral Uzbek silk pieces with modern structural updates.'
    },
    includes: {
      uz: [
        'Matoni nozik tozalash va saqlash',
        'Eski kashtalarni alohida ko\'chirish',
        'Yangi astar va zamonaviy siluet',
        'Tarixiy qiymatni saqlash kafolati'
      ],
      en: [
        'Delicate textile assessment & cleaning',
        'Careful unpicking and lace/embroidery re-transfer',
        'Modernizing silhouetted proportions',
        'Preservation advice and archival box'
      ]
    },
    recommendedFor: {
      uz: 'Merosiy kelinlik ko\'ylaklari, ota-onadan qolgan zardozi va ipak kiyimlar',
      en: 'Heirloom bridal gowns, vintage silk kaftans, family treasures'
    }
  }
];

export const RAW_TESTIMONIALS: LocalizedTestimonial[] = [
  {
    id: 'test-1',
    clientName: 'Shahlo Qosimova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    garmentOrdered: {
      uz: 'Eksklyuziv Kelinlik Ko\'ylagi',
      en: 'Bespoke Silk Bridal Gown'
    },
    text: {
      uz: 'Barno opam to\'yim uchun orzuyimdagi kelinlik ko\'ylagini tikib berdilar! Har bir choki, ipak matosi va beldagi korseti shunchalik qulay ediki, to\'y kuni o\'zimni haqiqiy malikaday his qildim.',
      en: 'Barno Haya created my dream wedding gown! The hand-draped silk and custom corset fitted like a second skin. Every guest at our Tashkent reception was in awe of the embroidery.'
    }
  },
  {
    id: 'test-2',
    clientName: 'Zilola Mahmudova',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    garmentOrdered: {
      uz: 'Zamonaviy Shohi Muslima Libosi',
      en: 'Custom Silk Modest Gown'
    },
    text: {
      uz: 'Barno opamga zamonaviy yopiq shohi libos buyurtma bergan edim. Bichim va mato sifati kutganimdan ham a\'lo darajada chiqdi! Katta rahmat!',
      en: 'I ordered a custom modest silk dress for a family celebration. The fitting, fabric quality, and attention to detail exceeded my expectations. Thank you!'
    }
  },
  {
    id: 'test-3',
    clientName: 'Nigora Mirzayeva',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    garmentOrdered: {
      uz: 'Zardozi Kashtali Baxmal Chopon',
      en: 'Custom Zardozi Velvet Coat'
    },
    text: {
      uz: "Baxmal choponimga tikilgan zar kashtalar hayratlanarli darajada chiroyli! Barno opaning o'z ishiga bo'lgan mehri va kasbiy maxorati darhol ko'rinib turadi.",
      en: 'The hand Zardozi embroidery on my velvet evening coat is a masterpiece. The studio team in Tashkent respected my deadline and delivered pure haute couture quality.'
    }
  }
];

export const APPRENTICESHIP_DETAILS_UZ: ApprenticeshipDetails = {
  title: 'Tikuvchilik va Bichish Sirlarini O\'rganish',
  subtitle: 'Uy sharoitida tikuv mashinasida tikishni, kiyim bichishni hamda kiyim ta\'mirlashni Barno opadan yakkama-yakka o\'rganing.',
  duration: 'Shaxsiy Darslar',
  nextCohort: 'Murojaat bo\'yicha',
  spotsRemaining: 3,
  curriculum: [
    {
      module: '1-Dars: Tikuv Mashinasi va Oddiy Choklar',
      desc: 'Mashinani iplash, to\'g\'ri chok yuritish hamda mato turlarini farqlash.'
    },
    {
      module: '2-Dars: Qomatga Qarab O\'lcham Olish va Bichish',
      desc: 'Oddiy ko\'ylak, yubka va ayollar kiyimini to\'g\'ri bichish asoslari.'
    },
    {
      module: '3-Dars: Kiyim Ta\'mirlash va Tugatish',
      desc: 'Etak qisqartirish, toraytirish, zamok qadash hamda poychoklarni to\'g\'rilash.'
    }
  ],
  requirements: [
    'Tikuvchilikka va libos tikishga qiziqish',
    'Sabr va ozodalik',
    'Dars vaqtini o\'zaro kelishib belgilash'
  ]
};

export const APPRENTICESHIP_DETAILS_EN: ApprenticeshipDetails = {
  title: '1-on-1 Sewing & Dressmaking Lessons',
  subtitle: 'Learn home sewing machine basics, simple garment cutting, and alterations directly from Barno Haya.',
  duration: 'Personalized Lessons',
  nextCohort: 'Flexible Schedule',
  spotsRemaining: 3,
  curriculum: [
    {
      module: 'Lesson 1: Sewing Machine & Stitching Basics',
      desc: 'Threading machines, straight seams, and understanding fabrics.'
    },
    {
      module: 'Lesson 2: Body Measurement & Simple Cutting',
      desc: 'Taking measurements and cutting basic women\'s dresses and skirts.'
    },
    {
      module: 'Lesson 3: Fitting & Garment Alterations',
      desc: 'Himming, tapering waistlines, replacing zippers, and finishing.'
    }
  ],
  requirements: [
    'Interest in sewing and crafts',
    'Patience and attention to detail',
    'Flexible scheduling by agreement'
  ]
};

// Backwards compatibility default export
export const APPRENTICESHIP_DETAILS = APPRENTICESHIP_DETAILS_EN;

// Helper functions for localized data fetching
export const getPortfolioItems = (lang: 'uz' | 'en'): GarmentItem[] => {
  return RAW_GARMENTS.map((item) => ({
    id: item.id,
    category: item.category,
    image: item.image,
    span: item.span,
    title: item.title[lang],
    categoryLabel: item.categoryLabel[lang],
    description: item.description[lang],
    fabric: item.fabric[lang],
    craftingTime: item.craftingTime[lang],
    highlights: item.highlights[lang],
    priceEstimate: item.priceEstimate[lang]
  }));
};

export const getServices = (lang: 'uz' | 'en'): ServicePackage[] => {
  return RAW_SERVICES.map((srv) => ({
    id: srv.id,
    category: srv.category,
    title: srv.title[lang],
    price: srv.price[lang],
    turnaround: srv.turnaround[lang],
    description: srv.description[lang],
    includes: srv.includes[lang],
    recommendedFor: srv.recommendedFor[lang]
  }));
};

export const getTestimonials = (lang: 'uz' | 'en'): Testimonial[] => {
  return RAW_TESTIMONIALS.map((test) => ({
    id: test.id,
    clientName: test.clientName,
    avatar: test.avatar,
    rating: test.rating,
    garmentOrdered: test.garmentOrdered[lang],
    text: test.text[lang]
  }));
};

export const getStudioStats = (lang: 'uz' | 'en') => [
  {
    value: '850+',
    label: lang === 'uz' ? 'Tikilgan Liboslar' : 'Garments Crafted',
    subtext: lang === 'uz' ? 'Oqshom va zamonaviy liboslar' : 'Custom gowns & modest dresses'
  },
  {
    value: '10+',
    label: lang === 'uz' ? 'Yillik Tajriba' : 'Years Experience',
    subtext: lang === 'uz' ? 'Tikuvchilik va bichish sohasida' : 'Tailoring & dressmaking experience'
  },
  {
    value: '35+',
    label: lang === 'uz' ? 'Telegram Obunachilari' : 'Telegram Subscribers',
    subtext: lang === 'uz' ? '@BarnoHaya rasmiy kanali' : 'On official @BarnoHaya channel'
  },
  {
    value: '99.4%',
    label: lang === 'uz' ? 'Mijozlar Mamnuniyati' : 'Satisfaction Rate',
    subtext: lang === 'uz' ? 'A\'lo darajadagi xizmat' : 'Based on 480+ reviews'
  }
];

export const studioHeroImg = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85';
export const masterTailorImg = 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=85';



