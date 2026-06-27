export type Locale = "en" | "ar";

/**
 * Lightweight i18n for the prototype. The PRODUCTION path is next-intl with a
 * [locale] segment; the message-dictionary shape here transfers directly.
 * We translate the shell, nav, and hero/booking/ranking flows; English is the
 * fallback for everything else.
 */
export const messages = {
  en: {
    "nav.home": "Home",
    "nav.courts": "Courts",
    "nav.matches": "Matches",
    "nav.tournaments": "Tournaments",
    "nav.rankings": "Rankings",
    "nav.chat": "Chat",
    "nav.profile": "Profile",
    "common.book": "Book",
    "common.bookNow": "Book now",
    "common.join": "Join",
    "common.viewAll": "View all",
    "common.back": "Back",
    "common.available": "available",
    "common.confirm": "Confirm booking",
    "courts.title": "Find a court",
    "courts.subtitle": "Live availability across Dubai",
    "courts.filter.all": "All areas",
    "courts.filter.indoor": "Indoor",
    "courts.filter.outdoor": "Outdoor",
    "courts.filter.availableNow": "Available now",
    "booking.split": "Split payment",
    "booking.yourShare": "Your share",
    "booking.confirmed": "You're on court",
    "booking.qrHint": "Show this at the venue entrance",
    "matches.title": "Open matches",
    "matches.subtitle": "Jump into a game at your level",
    "matches.full": "Match full",
    "matches.joined": "joined",
    "rankings.title": "ABS National Ranking",
    "rankings.subtitle": "Earn points in tournaments. Top 52 weeks count.",
    "rankings.points": "pts",
    "home.greeting": "Welcome back",
    "home.nextBooking": "Your next court",
    "home.rankCard": "Your ranking",
    "home.nearby": "Open matches near you",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.courts": "الملاعب",
    "nav.matches": "المباريات",
    "nav.tournaments": "البطولات",
    "nav.rankings": "التصنيف",
    "nav.chat": "المحادثة",
    "nav.profile": "الملف",
    "common.book": "احجز",
    "common.bookNow": "احجز الآن",
    "common.join": "انضم",
    "common.viewAll": "عرض الكل",
    "common.back": "رجوع",
    "common.available": "متاح",
    "common.confirm": "تأكيد الحجز",
    "courts.title": "ابحث عن ملعب",
    "courts.subtitle": "التوفر المباشر في دبي",
    "courts.filter.all": "كل المناطق",
    "courts.filter.indoor": "داخلي",
    "courts.filter.outdoor": "خارجي",
    "courts.filter.availableNow": "متاح الآن",
    "booking.split": "تقسيم الدفع",
    "booking.yourShare": "حصتك",
    "booking.confirmed": "أنت على الملعب",
    "booking.qrHint": "اعرض هذا عند مدخل الملعب",
    "matches.title": "المباريات المفتوحة",
    "matches.subtitle": "انضم إلى مباراة في مستواك",
    "matches.full": "اكتملت المباراة",
    "matches.joined": "منضم",
    "rankings.title": "التصنيف الوطني ABS",
    "rankings.subtitle": "اكسب النقاط في البطولات. آخر 52 أسبوعًا تُحتسب.",
    "rankings.points": "نقطة",
    "home.greeting": "مرحبًا بعودتك",
    "home.nextBooking": "ملعبك القادم",
    "home.rankCard": "تصنيفك",
    "home.nearby": "مباريات مفتوحة بالقرب منك",
  },
} as const;

export type MessageKey = keyof (typeof messages)["en"];

export function translate(locale: Locale, key: MessageKey): string {
  return messages[locale][key] ?? messages.en[key] ?? key;
}
