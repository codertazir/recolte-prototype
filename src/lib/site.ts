import type { Bilingual } from "./i18n";

import almondCroissant from "@/assets/recolte-almond-croissant.asset.json";
import coffeeBox from "@/assets/recolte-coffee-box.asset.json";
import eggBrioche from "@/assets/recolte-egg-brioche-with-truffle.asset.json";
import v60 from "@/assets/recolte-ethiopian-v60.asset.json";
import flatWhite from "@/assets/recolte-flat-white.asset.json";
import halloumi from "@/assets/recolte-halloumi-sandwich.asset.json";
import matcha from "@/assets/recolte-matcha.asset.json";
import frenchToast from "@/assets/recolte-pecan-french-toast.asset.json";
import recolteCake from "@/assets/recolte-recolte-cake.asset.json";
import recolteLatte from "@/assets/recolte-recolte-latte.asset.json";
import spanishLatte from "@/assets/recolte-spanish-latte.asset.json";
import storefront from "@/assets/recolte-storefront.asset.json";

export const photos = {
  storefront: storefront.url,
  almondCroissant: almondCroissant.url,
  coffeeBox: coffeeBox.url,
  eggBrioche: eggBrioche.url,
  v60: v60.url,
  flatWhite: flatWhite.url,
  halloumi: halloumi.url,
  matcha: matcha.url,
  frenchToast: frenchToast.url,
  recolteCake: recolteCake.url,
  recolteLatte: recolteLatte.url,
  spanishLatte: spanishLatte.url,
};

export const links = {
  orderOnline: "https://recolte-bakery.yallaqrcodes.com/branch/1",
  instagram: "https://www.instagram.com/recolte.sa/",
  tiktok: "https://www.tiktok.com/@recolte.sa",
  snapchat: "https://www.snapchat.com/place/recolte/01bc2ee2-87f8-11f0-ae35-eb2b4fa086db",
};

export type Branch = {
  id: string;
  name: Bilingual;
  area: Bilingual;
  address: Bilingual;
  hours: Bilingual;
  phoneDisplay: string;
  phoneHref: string;
  mapUrl: string;
};

export const branches: Branch[] = [
  {
    id: "fanateer",
    name: { ar: "فرع الفناتير", en: "Fanateer" },
    area: { ar: "الجبيل الصناعية", en: "Jubail Industrial City" },
    address: { ar: "حي الفناتير، الجبيل 35811", en: "Al Fanateer, Al Jubail 35811" },
    hours: { ar: "يوميًا حتى 12 منتصف الليل", en: "Daily until 12 midnight" },
    phoneDisplay: "054 312 9156",
    phoneHref: "tel:+966543129156",
    mapUrl: "https://maps.app.goo.gl/4UapSayUUGaLUQxd9",
  },
  {
    id: "sasco",
    name: { ar: "فرع محطة ساسكو", en: "SASCO Station" },
    area: { ar: "طريق الجبيل – الظهران السريع", en: "Dhahran–Jubail Expressway" },
    address: {
      ar: "محطة ساسكو، طريق الظهران – الجبيل السريع، الجبيل 35521",
      en: "SASCO station, Dhahran–Jubail Expressway, Al Jubail 35521",
    },
    hours: { ar: "مفتوح 24 ساعة، طوال أيام الأسبوع", en: "Open 24 hours, every day" },
    phoneDisplay: "9200 00581",
    phoneHref: "tel:920000581",
    mapUrl: "https://maps.app.goo.gl/9hkkEuzCxbPJPboLA",
  },
];

export type MenuItem = { name: Bilingual; price: number };
export type MenuCategory = {
  id: string;
  title: Bilingual;
  note?: Bilingual;
  photo?: string;
  items: MenuItem[];
};

const item = (ar: string, en: string, price: number): MenuItem => ({ name: { ar, en }, price });

export const menu: MenuCategory[] = [
  {
    id: "hot-drip",
    title: { ar: "قهوة مقطرة حارة", en: "Hot Drip Coffee" },
    photo: photos.v60,
    items: [
      item("V60 إثيوبي", "V60 Ethiopian", 19),
      item("V60 يمني", "V60 Yemeni", 20),
      item("V60 كولومبي", "V60 Colombian", 19),
    ],
  },
  {
    id: "iced-drip",
    title: { ar: "قهوة مقطرة باردة", en: "Iced Drip Coffee" },
    items: [
      item("V60 إثيوبي", "V60 Ethiopian", 21),
      item("V60 يمني", "V60 Yemeni", 22),
      item("V60 كولومبي", "V60 Colombian", 21),
    ],
  },
  {
    id: "hot-drinks",
    title: { ar: "المشروبات الساخنة", en: "Hot Drinks" },
    photo: photos.flatWhite,
    items: [
      item("إسبريسو", "Espresso", 13),
      item("فلات وايت", "Flat White", 16),
      item("كورتادو", "Cortado", 15),
      item("لاتيه", "Latte", 18),
      item("سبانش لاتيه", "Spanish Latte", 21),
      item("أمريكانو", "Americano", 14),
      item("كابتشينو", "Cappuccino", 16),
      item("إسبريسو فلات", "Espresso Flat", 15),
      item("حليب", "Milk", 7),
      item("ماتشا", "Matcha", 23),
    ],
  },
  {
    id: "cold-drinks",
    title: { ar: "المشروبات الباردة", en: "Cold Drinks" },
    photo: photos.recolteLatte,
    items: [
      item("ريكولت لاتيه", "Recolte Latte", 24),
      item("ماتشا", "Matcha", 23),
      item("لاتيه", "Latte", 18),
      item("أمريكانو", "Americano", 15),
      item("سبانش لاتيه", "Spanish Latte", 22),
      item("آيس تي", "Iced Tea", 21),
      item("كركديه", "Hibiscus", 22),
      item("موهيتو", "Mojito", 22),
      item("عصير برتقال", "Orange Juice", 15),
      item("ديرتي إسبريسو", "Dirty Espresso", 21),
      item("ألفريدو إسبريسو", "Alfredo Espresso", 16),
    ],
  },
  {
    id: "desserts",
    title: { ar: "الحلى", en: "Desserts" },
    photo: photos.recolteCake,
    items: [
      item("ريكولت كيك", "Recolte Cake", 28),
      item("دولتشي كيك", "Dolce Cake", 28),
      item("ترايفل مانجو", "Mango Trifle", 26),
      item("كندر فرنش توست", "Kinder French Toast", 30),
      item("بيكان فرنش توست", "Pecan French Toast", 30),
      item("أصابع الوافل", "Waffle Fingers", 19),
      item("كاسترد بروفترول", "Custard Profiterole", 16),
      item("كوكيز", "Cookies", 14),
      item("تشيز كيك توت", "Berry Cheesecake", 28),
      item("تشيز كيك باشن فروت", "Passion Fruit Cheesecake", 28),
      item("كيكة لندن", "London Cake", 28),
    ],
  },
  {
    id: "bakery",
    title: { ar: "البيكري", en: "Bakery" },
    photo: photos.almondCroissant,
    items: [
      item("كرواسون لوز", "Almond Croissant", 18),
      item("براوني دولتشي بَن", "Brownie Dolce Bun", 19),
      item("دانش الفيتا والشبت", "Feta & Dill Danish", 17),
      item("فلان التوت بالكريمة", "Berry Cream Flan", 18),
      item("دانش التين والجوز", "Fig & Walnut Danish", 18),
      item("بستاشيو بيري كراون", "Pistachio Berry Crown", 19),
      item("دانش التفاح والكراميل", "Apple & Caramel Danish", 18),
      item("بيكان شوكلت كيوب", "Pecan Chocolate Cube", 19),
    ],
  },
  {
    id: "breakfast",
    title: { ar: "الفطور", en: "Breakfast" },
    photo: photos.eggBrioche,
    items: [
      item("بَن البيض بالجبنة", "Egg & Cheese Bun", 23),
      item("بريوش البيض بالترفل", "Truffle Egg Brioche", 23),
      item("ساندويش التركي", "Turkey Sandwich", 21),
      item("ساندويش الحلوم", "Halloumi Sandwich", 21),
      item("ساندويش التونة الحارة", "Spicy Tuna Sandwich", 23),
    ],
  },
  {
    id: "gatherings",
    title: { ar: "الجمعات", en: "Gatherings" },
    note: { ar: "أحجام كاملة للمشاركة", en: "Full sizes made for sharing" },
    photo: photos.coffeeBox,
    items: [
      item("ريكولت كيك", "Recolte Cake", 160),
      item("دولتشي كيك", "Dolce Cake", 160),
      item("ترايفل مانجو", "Mango Trifle", 120),
      item("تشيز كيك توت أحمر أو باشن فروت", "Berry or Passion Fruit Cheesecake", 120),
      item("بوكس القهوة", "Coffee Box", 80),
    ],
  },
];

export const signatures: { name: Bilingual; price: number; photo: string }[] = [
  { name: { ar: "ريكولت لاتيه", en: "Recolte Latte" }, price: 24, photo: photos.recolteLatte },
  { name: { ar: "كرواسون لوز", en: "Almond Croissant" }, price: 18, photo: photos.almondCroissant },
  { name: { ar: "ريكولت كيك", en: "Recolte Cake" }, price: 28, photo: photos.recolteCake },
  { name: { ar: "بيكان فرنش توست", en: "Pecan French Toast" }, price: 30, photo: photos.frenchToast },
  { name: { ar: "ماتشا", en: "Matcha" }, price: 23, photo: photos.matcha },
  { name: { ar: "ساندويش الحلوم", en: "Halloumi Sandwich" }, price: 21, photo: photos.halloumi },
];
