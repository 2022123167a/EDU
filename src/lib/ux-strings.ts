import { LangCode } from "./i18n";

export type CurrencyCode = "USD" | "EUR" | "TRY" | "SAR";

// Static, manually maintained approximate rates (USD base). Update before each release;
// TRY moves fastest. UI always labels converted values as approximate.
export const CURRENCIES: {
  code: CurrencyCode;
  symbol: string;
  rate: number;
}[] = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "TRY", symbol: "₺", rate: 36.5 },
  { code: "SAR", symbol: "SAR ", rate: 3.75 },
];

export function convertUsdAmount(usd: number, currency: CurrencyCode): string {
  const meta = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];
  const converted = Math.round(usd * meta.rate);
  const formatted = converted.toLocaleString("en-US");
  if (currency === "SAR") return `${formatted} SAR`;
  return `${meta.symbol}${formatted}`;
}

export function parseUsdFromString(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const m = raw.match(/\$\s*([0-9][0-9,]*)/);
  if (!m) return null;
  const num = parseInt(m[1].replace(/,/g, ""), 10);
  return Number.isFinite(num) ? num : null;
}

export interface UxStrings {
  themeToggleLight: string;
  themeToggleDark: string;
  currencyLabel: string;
  currencyApprox: string;
  savePct: (pct: number) => string;
  tuitionTierTitle: string;
  tuitionTierPublished: string;
  tuitionTierOnRequest: string;
  tuitionTierLow: string;
  tuitionTierMid: string;
  tuitionTierHigh: string;
  budgetLabel: string;
  budgetAll: string;
  budgetUnder2500: string;
  budget2500To5000: string;
  budget5000Plus: string;
  budgetHint: string;
  shareParents: string;
  shareParentsWa: string;
  copyLink: string;
  copied: string;
  recentlyViewed: string;
  dismiss: string;
  clearRecent: string;
  compareAdd: string;
  compareAdded: string;
  compareTrayTitle: string;
  compareNow: string;
  compareClear: string;
  backToTop: string;
  jumpOverview: string;
  jumpGallery: string;
  jumpMajorsFees: string;
  jumpAdmission: string;
  jumpFaq: string;
  langEnBadge: string;
  langTrBadge: string;
  langArBadge: string;
}

const STRINGS: Record<LangCode, UxStrings> = {
  ar: {
    themeToggleLight: "التبديل للوضع الفاتح",
    themeToggleDark: "التبديل للوضع الداكن",
    currencyLabel: "العملة:",
    currencyApprox: "أسعار صرف تقريبية للمساعدة فقط؛ يتم تأكيد الرسوم الرسمية بعملة الجامعة وقت التقديم.",
    savePct: (p) => `وفّر ${p}%`,
    tuitionTierTitle: "الرسوم الدراسية السنوية",
    tuitionTierPublished: "رسوم سنوية معلنة للطلاب الدوليين",
    tuitionTierOnRequest: "تتحدد الرسوم والخصومات حسب التخصص وسنة القبول",
    tuitionTierLow: "اقتصادي (< $2,500)",
    tuitionTierMid: "متوسط ($2,500–$5,000)",
    tuitionTierHigh: "جامعات بحثية/خاصة ($5,000+)",
    budgetLabel: "الميزانية السنوية:",
    budgetAll: "الكل",
    budgetUnder2500: "أقل من $2,500",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "+$5,000",
    budgetHint: "تعرض هذه التصفية الجامعات ذات الرسوم السنوية المعلنة فقط؛ تُؤكَّد رسوم بقية الجامعات عند التقديم.",
    shareParents: "مشاركة مع ولي الأمر",
    shareParentsWa: "أرسل عبر واتساب",
    copyLink: "نسخ الملخص",
    copied: "تم النسخ",
    recentlyViewed: "شاهدتها مؤخرًا",
    dismiss: "إخفاء",
    clearRecent: "مسح",
    compareAdd: "قارن",
    compareAdded: "في المقارنة",
    compareTrayTitle: "جامعات للمقارنة",
    compareNow: "قارن الآن",
    compareClear: "مسح",
    backToTop: "العودة للأعلى",
    jumpOverview: "نبذة",
    jumpGallery: "الحرم الجامعي",
    jumpMajorsFees: "الكليات والرسوم",
    jumpAdmission: "خطوات القبول",
    jumpFaq: "الأسئلة الشائعة",
    langEnBadge: "EN · إنجليزي",
    langTrBadge: "TR · تركي",
    langArBadge: "AR · عربي",
  },
  en: {
    themeToggleLight: "Switch to light mode",
    themeToggleDark: "Switch to dark mode",
    currencyLabel: "Currency:",
    currencyApprox: "Approximate conversions for guidance only; official university tuition is confirmed at application.",
    savePct: (p) => `Save ${p}%`,
    tuitionTierTitle: "Annual Tuition Overview",
    tuitionTierPublished: "Published international undergraduate tuition",
    tuitionTierOnRequest: "Exact tuition & scholarships depend on major and intake year",
    tuitionTierLow: "Budget (< $2,500)",
    tuitionTierMid: "Mid-range ($2,500–$5,000)",
    tuitionTierHigh: "Premium / Research ($5,000+)",
    budgetLabel: "Annual budget:",
    budgetAll: "All",
    budgetUnder2500: "Under $2,500",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "$5,000+",
    budgetHint: "Shows only universities with a published annual fee; fees for the others are confirmed at application.",
    shareParents: "Share with Parents",
    shareParentsWa: "Send via WhatsApp",
    copyLink: "Copy summary",
    copied: "Copied",
    recentlyViewed: "Recently Viewed",
    dismiss: "Dismiss",
    clearRecent: "Clear",
    compareAdd: "Compare",
    compareAdded: "Comparing",
    compareTrayTitle: "Compare selection",
    compareNow: "Compare now",
    compareClear: "Clear",
    backToTop: "Back to top",
    jumpOverview: "Overview",
    jumpGallery: "Campus",
    jumpMajorsFees: "Majors & Fees",
    jumpAdmission: "Admission Steps",
    jumpFaq: "FAQ",
    langEnBadge: "EN · English",
    langTrBadge: "TR · Turkish",
    langArBadge: "AR · Arabic",
  },
  fa: {
    themeToggleLight: "تغییر به حالت روشن",
    themeToggleDark: "تغییر به حالت تیره",
    currencyLabel: "ارز:",
    currencyApprox: "نرخ‌های تبدیل تقریبی هستند؛ شهریه رسمی هنگام ثبت‌نام تأیید می‌شود.",
    savePct: (p) => `${p}% تخفیف`,
    tuitionTierTitle: "برآورد شهریه سالانه",
    tuitionTierPublished: "شهریه رسمی اعلام‌شده برای دانشجویان بین‌المللی",
    tuitionTierOnRequest: "شهریه دقیق و بورسیه‌ها بر اساس رشته و سال پذیرش تعیین می‌شود",
    tuitionTierLow: "اقتصادی (< $2,500)",
    tuitionTierMid: "متوسط ($2,500–$5,000)",
    tuitionTierHigh: "پژوهشی / ویژه ($5,000+)",
    budgetLabel: "بودجه سالانه:",
    budgetAll: "همه",
    budgetUnder2500: "زیر $2,500",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "+$5,000",
    budgetHint: "فقط دانشگاه‌هایی با شهریه سالانه اعلام‌شده نمایش داده می‌شوند؛ شهریه سایر دانشگاه‌ها هنگام پذیرش اعلام می‌شود.",
    shareParents: "اشتراک با والدین",
    shareParentsWa: "ارسال در واتساپ",
    copyLink: "کپی خلاصه",
    copied: "کپی شد",
    recentlyViewed: "بازدیدهای اخیر",
    dismiss: "بستن",
    clearRecent: "پاک کردن",
    compareAdd: "مقایسه",
    compareAdded: "در مقایسه",
    compareTrayTitle: "دانشگاه‌های انتخابی",
    compareNow: "مقایسه کن",
    compareClear: "پاک کردن",
    backToTop: "بازگشت به بالا",
    jumpOverview: "معرفی",
    jumpGallery: "پردیس",
    jumpMajorsFees: "دانشکده‌ها و شهریه",
    jumpAdmission: "مراحل پذیرش",
    jumpFaq: "سوالات متداول",
    langEnBadge: "EN · انگلیسی",
    langTrBadge: "TR · ترکی",
    langArBadge: "AR · عربی",
  },
  ru: {
    themeToggleLight: "Светлая тема",
    themeToggleDark: "Тёмная тема",
    currencyLabel: "Валюта:",
    currencyApprox: "Приблизительный пересчёт для ориентира; точная стоимость подтверждается при подаче.",
    savePct: (p) => `Выгода ${p}%`,
    tuitionTierTitle: "Стоимость обучения в год",
    tuitionTierPublished: "Официальная стоимость для иностранных студентов",
    tuitionTierOnRequest: "Точная стоимость и скидки зависят от специальности и года набора",
    tuitionTierLow: "Бюджет (< $2,500)",
    tuitionTierMid: "Средний ($2,500–$5,000)",
    tuitionTierHigh: "Премиум ($5,000+)",
    budgetLabel: "Бюджет в год:",
    budgetAll: "Все",
    budgetUnder2500: "До $2,500",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "$5,000+",
    budgetHint: "Показаны только вузы с опубликованной годовой стоимостью; для остальных сумма уточняется при подаче.",
    shareParents: "Поделиться с родителями",
    shareParentsWa: "Отправить в WhatsApp",
    copyLink: "Скопировать",
    copied: "Скопировано",
    recentlyViewed: "Недавно просмотренные",
    dismiss: "Скрыть",
    clearRecent: "Очистить",
    compareAdd: "Сравнить",
    compareAdded: "В сравнении",
    compareTrayTitle: "Для сравнения",
    compareNow: "Сравнить",
    compareClear: "Очистить",
    backToTop: "Наверх",
    jumpOverview: "Обзор",
    jumpGallery: "Кампус",
    jumpMajorsFees: "Факультеты и цены",
    jumpAdmission: "Поступление",
    jumpFaq: "Вопросы",
    langEnBadge: "EN · Английский",
    langTrBadge: "TR · Турецкий",
    langArBadge: "AR · Арабский",
  },
  tk: {
    themeToggleLight: "Ýagty tema",
    themeToggleDark: "Garaňky tema",
    currencyLabel: "Walýuta:",
    currencyApprox: "Takmynan öwrüliş; resmi tölegler ýüz tutulanda tassyklanylýar.",
    savePct: (p) => `${p}% tygşytla`,
    tuitionTierTitle: "Ýyllyk okuw tölegi",
    tuitionTierPublished: "Halkara talyplar üçin yglan edilen töleg",
    tuitionTierOnRequest: "Takyk töleg we arzanladyşlar hünäre görä üýtgeýär",
    tuitionTierLow: "Ykdysady (< $2,500)",
    tuitionTierMid: "Orta ($2,500–$5,000)",
    tuitionTierHigh: "Ýokary ($5,000+)",
    budgetLabel: "Ýyllyk býujet:",
    budgetAll: "Hemmesi",
    budgetUnder2500: "$2,500-den az",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "$5,000+",
    budgetHint: "Diňe ýyllyk tölegi yglan edilen uniwersitetler görkezilýär; galanlarynyň tölegi ýüz tutanyňyzda anyklanýar.",
    shareParents: "Ene-ata bilen paýlaş",
    shareParentsWa: "WhatsApp arkaly iber",
    copyLink: "Göçür",
    copied: "Göçürildi",
    recentlyViewed: "Ýakynda görlenler",
    dismiss: "Gizle",
    clearRecent: "Arassala",
    compareAdd: "Deňeşdir",
    compareAdded: "Saýlandy",
    compareTrayTitle: "Deňeşdirme",
    compareNow: "Deňeşdir",
    compareClear: "Arassala",
    backToTop: "Ýokaryk",
    jumpOverview: "Umumy",
    jumpGallery: "Kampus",
    jumpMajorsFees: "Fakultetler we töleg",
    jumpAdmission: "Kabul ediş",
    jumpFaq: "Soraglar",
    langEnBadge: "EN · Iňlisçe",
    langTrBadge: "TR · Türkçe",
    langArBadge: "AR · Arapça",
  },
  uz: {
    themeToggleLight: "Yorug‘ rejim",
    themeToggleDark: "Tungi rejim",
    currencyLabel: "Valyuta:",
    currencyApprox: "Taxminiy hisob-kitob; rasmiy to‘lovlar ariza vaqtida tasdiqlanadi.",
    savePct: (p) => `${p}% tejash`,
    tuitionTierTitle: "Yillik o‘qish to‘lovi",
    tuitionTierPublished: "Xalqaro talabalar uchun e’lon qilingan to‘lov",
    tuitionTierOnRequest: "Aniq kontrakt va chegirmalar yo‘nalishga qarab belgilanadi",
    tuitionTierLow: "Hamyonbop (< $2,500)",
    tuitionTierMid: "O‘rtacha ($2,500–$5,000)",
    tuitionTierHigh: "Yuqori ($5,000+)",
    budgetLabel: "Yillik byudjet:",
    budgetAll: "Barchasi",
    budgetUnder2500: "$2,500 gacha",
    budget2500To5000: "$2,500 – $5,000",
    budget5000Plus: "$5,000+",
    budgetHint: "Faqat yillik narxi e'lon qilingan OTMlar ko'rsatiladi; qolganlariniki ariza topshirishda aniqlanadi.",
    shareParents: "Ota-ona bilan ulashish",
    shareParentsWa: "WhatsApp orqali yuborish",
    copyLink: "Nusxalash",
    copied: "Nusxalandi",
    recentlyViewed: "Yaqinda ko‘rilganlar",
    dismiss: "Yopish",
    clearRecent: "Tozalash",
    compareAdd: "Taqqoslash",
    compareAdded: "Tanlangan",
    compareTrayTitle: "Taqqoslash uchun",
    compareNow: "Taqqoslash",
    compareClear: "Tozalash",
    backToTop: "Yuqoriga",
    jumpOverview: "Tavsif",
    jumpGallery: "Kampus",
    jumpMajorsFees: "Fakultet va narx",
    jumpAdmission: "Qabul bosqichlari",
    jumpFaq: "Savollar",
    langEnBadge: "EN · Inglizcha",
    langTrBadge: "TR · Turkcha",
    langArBadge: "AR · Arabcha",
  },
};

export function getUxStrings(lang: LangCode): UxStrings {
  return STRINGS[lang] || STRINGS.en;
}
