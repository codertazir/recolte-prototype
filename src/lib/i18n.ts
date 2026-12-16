import { useSearch } from "@tanstack/react-router";

export type Lang = "ar" | "en";
export type Bilingual = { ar: string; en: string };

/** Arabic is the default; English is opted into with ?lang=en so both versions are server-rendered. */
export function useLang(): Lang {
  const search = useSearch({ strict: false });
  return search.lang === "en" ? "en" : "ar";
}

export function langSearch(lang: Lang): { lang?: "en" } {
  return lang === "en" ? { lang: "en" } : {};
}

export const ui = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    menu: { ar: "المنيو", en: "Menu" },
    branches: { ar: "الفروع", en: "Branches" },
    about: { ar: "عن ريكولت", en: "About" },
  },
  order: { ar: "اطلب الآن", en: "Order online" },
  viewMenu: { ar: "تصفّح المنيو", en: "View the menu" },
  findUs: { ar: "فروعنا", en: "Find a branch" },
  directions: { ar: "الاتجاهات", en: "Get directions" },
  call: { ar: "اتصل", en: "Call" },
  currency: { ar: "ر.س", en: "SAR" },
  switchLang: { ar: "English", en: "العربية" },
  followUs: { ar: "تابعونا", en: "Follow us" },
  hours: { ar: "ساعات العمل", en: "Hours" },
  phone: { ar: "الهاتف", en: "Phone" },
  address: { ar: "العنوان", en: "Address" },
  contact: { ar: "تواصل معنا", en: "Contact us" },
  fullMenu: { ar: "تصفّح المنيو كاملًا", en: "Explore the full menu" },
  openNav: { ar: "فتح قائمة التنقل", en: "Open navigation" },
  closeNav: { ar: "إغلاق قائمة التنقل", en: "Close navigation" },
} satisfies Record<string, Bilingual | Record<string, Bilingual>>;
