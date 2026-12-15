import { createFileRoute, Link } from "@tanstack/react-router";

import { SocialLinks } from "@/components/site-chrome";
import { langSearch, ui, useLang } from "@/lib/i18n";
import { menuPhotos } from "@/lib/menu-photos";
import { branches, links, photos } from "@/lib/site";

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

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8 sm:py-24">
        <p className="eyebrow">{ui.contact[lang]}</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">
          {ar ? "يسعدنا تواصلكم" : "We'd love to hear from you"}
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          {ar
            ? "اتصلوا بالفرع الأقرب لكم، أو راسلونا عبر حساباتنا في مواقع التواصل."
            : "Call the branch closest to you, or message us on social media."}
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {branches.map((b) => (
            <li key={b.id} className="flex flex-col border border-border bg-card p-7">
              <p className="eyebrow">{b.area[lang]}</p>
              <h3 className="mt-3 font-display text-3xl">{b.name[lang]}</h3>
              <a href={b.phoneHref} dir="ltr" className="mt-4 self-start text-xl hover:underline">
                {b.phoneDisplay}
              </a>
              <ul className="mt-3 grid gap-0.5 text-sm text-muted-foreground">
                {b.hours.map((h) => (
                  <li key={h.days.en}>
                    {h.days[lang]}
                    {h.time ? ` · ${h.time[lang]}` : null}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <a
                  href={b.phoneHref}
                  className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-colors hover:bg-primary/85"
                >
                  {ui.call[lang]}
                </a>
                <a
                  href={b.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-foreground/30 px-6 py-3 text-sm transition-colors hover:bg-accent"
                >
                  {ui.directions[lang]}
                </a>
              </div>
            </li>
          ))}
          <li className="flex flex-col bg-brand-soft p-7">
            <p className="eyebrow text-foreground/70">{ui.followUs[lang]}</p>
            <p dir="ltr" className="mt-3 font-display text-3xl">
              @recolte.sa
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/75">
              {ar
                ? "إنستغرام، تيك توك وسناب شات — وللتوصيل اطلبوا عبر هنقرستيشن."
                : "Instagram, TikTok and Snapchat — and for delivery, order through HungerStation."}
            </p>
            <SocialLinks className="mt-5" />
            <div className="mt-auto pt-7">
              <a
                href={links.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-colors hover:bg-primary/85"
              >
                {ui.order[lang]}
              </a>
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
}
