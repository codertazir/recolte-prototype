import { createFileRoute, Link } from "@tanstack/react-router";

import { SocialLinks } from "@/components/site-chrome";
import { langSearch, ui, useLang } from "@/lib/i18n";
import { menuPhotos } from "@/lib/menu-photos";
import { photos } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن ريكولت | About — Recolte Bakery" },
      {
        name: "description",
        content:
          "ريكولت بيكري في الجبيل: قهوة مختصة ومخبوزات وحلى تُحضَّر بعناية كل يوم. About Recolte Bakery, specialty coffee and bakery in Al Jubail.",
      },
      { property: "og:title", content: "عن ريكولت | About — Recolte Bakery" },
      {
        property: "og:description",
        content: "لسنا قهوة مختصة فقط — More than specialty coffee.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    photo: menuPhotos.icedDripV60Yemeni,
    title: { ar: "القهوة", en: "The coffee" },
    text: {
      ar: "قهوة مقطرة V60 من إثيوبيا واليمن وكولومبيا، حارة أو باردة، إلى جانب مشروبات الإسبريسو.",
      en: "V60 drip coffee from Ethiopia, Yemen and Colombia, hot or iced, alongside the full espresso bar.",
    },
  },
  {
    photo: menuPhotos.bakeryFigWalnutDanish,
    title: { ar: "البيكري", en: "The bakery" },
    text: {
      ar: "كرواسون ودانش ومخبوزات بنكهات مالحة وحلوة، من الفيتا والشبت إلى التين والجوز.",
      en: "Croissants, danishes and pastries, savoury and sweet — from feta and dill to fig and walnut.",
    },
  },
  {
    photo: menuPhotos.dessertsKinderFrenchToast,
    title: { ar: "الحلى", en: "The desserts" },
    text: {
      ar: "ريكولت كيك، دولتشي كيك، الفرنش توست والتشيز كيك، بالقطعة أو بأحجام كاملة للجمعات.",
      en: "Recolte Cake, Dolce Cake, French toast and cheesecakes, by the slice or in full sizes for gatherings.",
    },
  },
];

function AboutPage() {
  const lang = useLang();
  const ar = lang === "ar";
  const search = langSearch(lang);

  return (
    <main>
      <header className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pt-24 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="eyebrow">{ui.nav.about[lang]}</p>
          <h1 className="mt-4 font-display text-5xl text-balance sm:text-6xl">
            {ar ? "لسنا قهوة مختصة فقط" : "More than specialty coffee"}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {ar
              ? "ريكولت بيكري مكان يجمع القهوة المختصة بالمخبوزات والحلى تحت سقف واحد في الجبيل. نصنّع اللذة في كل قطعة."
              : "Recolte Bakery brings specialty coffee, pastries and desserts together under one roof in Al Jubail. We bake delight into every piece."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/menu"
              search={search}
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {ui.viewMenu[lang]}
            </Link>
            <Link
              to="/branches"
              search={search}
              className="rounded-full border border-foreground/30 px-7 py-3.5 text-sm font-medium transition-colors hover:bg-accent"
            >
              {ui.findUs[lang]}
            </Link>
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-sm bg-sand shadow-soft">
          <img
            src={photos.storefront}
            alt={ar ? "واجهة ريكولت بيكري" : "Recolte Bakery storefront"}
            fetchPriority="high"
            width={1216}
            height={810}
            className="size-full object-cover"
          />
        </div>
      </header>

      <section className="border-y border-border bg-secondary/60">
        <ul className="mx-auto grid max-w-6xl gap-x-6 gap-y-12 px-5 py-20 sm:px-8 md:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.title.en}>
              <div className="aspect-[5/4] overflow-hidden rounded-sm bg-sand">
                <img
                  src={p.photo}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={640}
                  className="size-full object-cover"
                />
              </div>
              <h2 className="mt-5 font-display text-3xl">{p.title[lang]}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.text[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col items-center px-5 py-20 text-center sm:px-8">
        <p className="eyebrow">{ui.followUs[lang]}</p>
        <p dir="ltr" className="mt-4 font-display text-4xl">
          @recolte.sa
        </p>
        <SocialLinks className="mt-7" />
      </section>
    </main>
  );
}
