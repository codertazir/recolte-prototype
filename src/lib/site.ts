import type { Bilingual } from "./i18n";
import { menuPhotos as mp } from "./menu-photos";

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
  orderOnline:
    "https://hungerstation.com/sa-en/restaurants/regions/al-jubail/fanateer/recolte-bakery-139942",
  instagram: "https://www.instagram.com/recolte.sa/",
  tiktok: "https://www.tiktok.com/@recolte.sa",
  snapchat: "https://www.snapchat.com/place/recolte/01bc2ee2-87f8-11f0-ae35-eb2b4fa086db",
};

export type Branch = {
  id: string;
  name: Bilingual;
  area: Bilingual;
  address: Bilingual;
  /** One row per group of days with the same times. */
  hours: { days: Bilingual; time: Bilingual }[];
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
    hours: [
      {
        days: { ar: "السبت – الأربعاء", en: "Saturday – Wednesday" },
        time: { ar: "6:00 ص – 12:00 ص", en: "6:00 AM – 12:00 AM" },
      },
      {
        days: { ar: "الخميس", en: "Thursday" },
        time: { ar: "6:00 ص – 2:00 ص", en: "6:00 AM – 2:00 AM" },
      },
      {
        days: { ar: "الجمعة", en: "Friday" },
        time: { ar: "12:30 م – 2:00 ص", en: "12:30 PM – 2:00 AM" },
      },
    ],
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
    hours: [
      {
        days: { ar: "كل يوم", en: "Every day" },
        time: { ar: "مفتوح 24 ساعة", en: "Open 24 hours" },
      },
    ],
    phoneDisplay: "9200 00581",
    phoneHref: "tel:920000581",
    mapUrl: "https://maps.app.goo.gl/9hkkEuzCxbPJPboLA",
  },
];

export type MenuItem = { name: Bilingual; price: number; photo: string };
export type MenuCategory = {
  id: string;
  title: Bilingual;
  note?: Bilingual;
  photo?: string;
  items: MenuItem[];
};

const item = (ar: string, en: string, price: number, photo: string): MenuItem => ({
  name: { ar, en },
  price,
  photo,
});

export const menu: MenuCategory[] = [
  {
    id: "hot-drip",
    title: { ar: "قهوة مقطرة حارة", en: "Hot Drip Coffee" },
    photo: photos.v60,
    items: [
      item("V60 إثيوبي", "V60 Ethiopian", 19, mp.hotDripV60Ethiopian),
      item("V60 يمني", "V60 Yemeni", 20, mp.hotDripV60Yemeni),
      item("V60 كولومبي", "V60 Colombian", 19, mp.hotDripV60Colombian),
    ],
  },
  {
    id: "iced-drip",
    title: { ar: "قهوة مقطرة باردة", en: "Iced Drip Coffee" },
    items: [
      item("V60 إثيوبي", "V60 Ethiopian", 21, mp.icedDripV60Ethiopian),
      item("V60 يمني", "V60 Yemeni", 22, mp.icedDripV60Yemeni),
      item("V60 كولومبي", "V60 Colombian", 21, mp.icedDripV60Colombian),
    ],
  },
  {
    id: "hot-drinks",
    title: { ar: "المشروبات الساخنة", en: "Hot Drinks" },
    photo: photos.flatWhite,
    items: [
      item("إسبريسو", "Espresso", 13, mp.hotDrinksEspresso),
      item("فلات وايت", "Flat White", 16, mp.hotDrinksFlatWhite),
      item("كورتادو", "Cortado", 15, mp.hotDrinksCortado),
      item("لاتيه", "Latte", 18, mp.hotDrinksLatte),
      item("سبانش لاتيه", "Spanish Latte", 21, mp.hotDrinksSpanishLatte),
      item("أمريكانو", "Americano", 14, mp.hotDrinksAmericano),
      item("كابتشينو", "Cappuccino", 16, mp.hotDrinksCappuccino),
      item("إسبريسو فلات", "Espresso Flat", 15, mp.hotDrinksEspressoFlat),
      item("حليب", "Milk", 7, mp.hotDrinksMilk),
      item("ماتشا", "Matcha", 23, mp.hotDrinksMatcha),
    ],
  },
  {
    id: "cold-drinks",
    title: { ar: "المشروبات الباردة", en: "Cold Drinks" },
    photo: photos.recolteLatte,
    items: [
      item("ريكولت لاتيه", "Recolte Latte", 24, mp.coldDrinksRecolteLatte),
      item("ماتشا", "Matcha", 23, mp.coldDrinksMatcha),
      item("لاتيه", "Latte", 18, mp.coldDrinksLatte),
      item("أمريكانو", "Americano", 15, mp.coldDrinksAmericano),
      item("سبانش لاتيه", "Spanish Latte", 22, mp.coldDrinksSpanishLatte),
      item("آيس تي", "Iced Tea", 21, mp.coldDrinksIcedTea),
      item("كركديه", "Hibiscus", 22, mp.coldDrinksHibiscus),
      item("موهيتو", "Mojito", 22, mp.coldDrinksMojito),
      item("عصير برتقال", "Orange Juice", 15, mp.coldDrinksOrangeJuice),
      item("ديرتي إسبريسو", "Dirty Espresso", 21, mp.coldDrinksDirtyEspresso),
      item("ألفريدو إسبريسو", "Alfredo Espresso", 16, mp.coldDrinksAlfredoEspresso),
    ],
  },
  {
    id: "desserts",
    title: { ar: "الحلى", en: "Desserts" },
    photo: photos.recolteCake,
    items: [
      item("ريكولت كيك", "Recolte Cake", 28, mp.dessertsRecolteCake),
      item("دولتشي كيك", "Dolce Cake", 28, mp.dessertsDolceCake),
      item("ترايفل مانجو", "Mango Trifle", 26, mp.dessertsMangoTrifle),
      item("كندر فرنش توست", "Kinder French Toast", 30, mp.dessertsKinderFrenchToast),
      item("بيكان فرنش توست", "Pecan French Toast", 30, mp.dessertsPecanFrenchToast),
      item("أصابع الوافل", "Waffle Fingers", 19, mp.dessertsWaffleFingers),
      item("كاسترد بروفترول", "Custard Profiterole", 16, mp.dessertsCustardProfiterole),
      item("كوكيز", "Cookies", 14, mp.dessertsCookies),
      item("تشيز كيك توت", "Berry Cheesecake", 28, mp.dessertsBerryCheesecake),
      item("تشيز كيك باشن فروت", "Passion Fruit Cheesecake", 28, mp.dessertsPassionFruitCheesecake),
      item("كيكة لندن", "London Cake", 28, mp.dessertsLondonCake),
    ],
  },
  {
    id: "bakery",
    title: { ar: "البيكري", en: "Bakery" },
    photo: photos.almondCroissant,
    items: [
      item("كرواسون لوز", "Almond Croissant", 18, mp.bakeryAlmondCroissant),
      item("براوني دولتشي بَن", "Brownie Dolce Bun", 19, mp.bakeryBrownieDolceBun),
      item("دانش الفيتا والشبت", "Feta & Dill Danish", 17, mp.bakeryFetaDillDanish),
      item("فلان التوت بالكريمة", "Berry Cream Flan", 18, mp.bakeryBerryCreamFlan),
      item("دانش التين والجوز", "Fig & Walnut Danish", 18, mp.bakeryFigWalnutDanish),
      item("بستاشيو بيري كراون", "Pistachio Berry Crown", 19, mp.bakeryPistachioBerryCrown),
      item("دانش التفاح والكراميل", "Apple & Caramel Danish", 18, mp.bakeryAppleCaramelDanish),
      item("بيكان شوكلت كيوب", "Pecan Chocolate Cube", 19, mp.bakeryPecanChocolateCube),
    ],
  },
  {
    id: "breakfast",
    title: { ar: "الفطور", en: "Breakfast" },
    photo: photos.eggBrioche,
    items: [
      item("بَن البيض بالجبنة", "Egg & Cheese Bun", 23, mp.breakfastEggCheeseBun),
      item("بريوش البيض بالترفل", "Truffle Egg Brioche", 23, mp.breakfastTruffleEggBrioche),
      item("ساندويش التركي", "Turkey Sandwich", 21, mp.breakfastTurkeySandwich),
      item("ساندويش الحلوم", "Halloumi Sandwich", 21, mp.breakfastHalloumiSandwich),
      item("ساندويش التونة الحارة", "Spicy Tuna Sandwich", 23, mp.breakfastSpicyTunaSandwich),
    ],
  },
  {
    id: "gatherings",
    title: { ar: "الجمعات", en: "Gatherings" },
    note: { ar: "أحجام كاملة للمشاركة", en: "Full sizes made for sharing" },
    photo: photos.coffeeBox,
    items: [
      item("ريكولت كيك", "Recolte Cake", 160, mp.gatheringsRecolteCake),
      item("دولتشي كيك", "Dolce Cake", 160, mp.gatheringsDolceCake),
      item("ترايفل مانجو", "Mango Trifle", 120, mp.gatheringsMangoTrifle),
      item("تشيز كيك توت أحمر أو باشن فروت", "Berry or Passion Fruit Cheesecake", 120, mp.gatheringsBerryOrPassionFruitCheesecake),
      item("بوكس القهوة", "Coffee Box", 80, mp.gatheringsCoffeeBox),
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
