import { createFileRoute, Link } from "@tanstack/react-router";

import { BranchCard, SocialLinks } from "@/components/site-chrome";
import { langSearch, ui, useLang } from "@/lib/i18n";
import { branches, links, photos, signatures } from "@/lib/site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Recolte Bakery | ريكولت بيكري — قهوة مختصة ومخبوزات في الجبيل" },
      {
        name: "description",
        content:
          "ريكولت بيكري: قهوة مختصة ومخبوزات وحلى طازجة في الجبيل. فرع الفناتير وفرع محطة ساسكو. Specialty coffee and bakery in Al Jubail.",
      },
      { property: "og:title", content: "Recolte Bakery | ريكولت بيكري" },
      {
        property: "og:description",
        content: "قهوة مختصة ومخبوزات وحلى طازجة في الجبيل — Specialty coffee and bakery in Al Jubail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const lang = useLang();
  const search = langSearch(lang);
  const ar = lang === "ar";

  return (
    <main>
      <section className="relative isolate flex min-h-[78vh] max-h-[860px] items-end overflow-hidden">
        <img
          src={photos.storefront}
          alt=""
          fetchPriority="high"
          width={1216}
          height={810}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-foreground via-foreground/55 to-foreground/20" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-40 text-background sm:px-8 sm:pb-24">
          <p className="eyebrow text-background/75">
            {ar ? "قهوة مختصة · مخبوزات · الجبيل" : "Specialty coffee · Bakery · Al Jubail"}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.1] text-balance sm:text-7xl">
            {ar ? "نصنّع اللذة في كل قطعة" : "Delight, baked into every piece"}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-background/80 sm:text-lg">
            {ar
              ? "لسنا قهوة مختصة فقط. في ريكولت تلتقي القهوة المقطرة بمخبوزات وحلى تُحضَّر بعناية كل يوم."
              : "More than specialty coffee. At Recolte, slow-brewed cups meet pastries and desserts made with care every day."}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/menu"
              search={search}
              className="rounded-full bg-background px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-brand-soft"
            >
              {ui.viewMenu[lang]}
            </Link>
            <Link
              to="/branches"
              search={search}
              className="rounded-full border border-background/50 px-7 py-3.5 text-sm font-medium transition-colors hover:bg-background/10"
            >
              {ui.findUs[lang]}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{ar ? "الأكثر طلبًا" : "House favourites"}</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              {ar ? "من الفرن وبار القهوة" : "From the oven and the bar"}
            </h2>
          </div>
          <Link
            to="/menu"
            search={search}
            className="text-sm underline decoration-brand decoration-2 underline-offset-8 hover:text-muted-foreground"
          >
            {ar ? "المنيو كاملًا" : "See the full menu"}
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
          {signatures.map((s) => (
            <li key={s.name.en}>
              <div className="aspect-[5/4] overflow-hidden bg-sand">
                <img
                  src={s.photo}
                  alt={s.name[lang]}
                  loading="lazy"
                  width={1000}
                  height={800}
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="min-w-0 font-display text-xl sm:text-2xl">{s.name[lang]}</h3>
                <p className="shrink-0 text-sm text-muted-foreground">
                  {s.price} {ui.currency[lang]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2">
          <div className="aspect-[5/4] overflow-hidden bg-sand shadow-soft">
            <img
              src={photos.coffeeBox}
              alt={ar ? "بوكس القهوة من ريكولت" : "Recolte coffee box"}
              loading="lazy"
              width={1000}
              height={800}
              className="size-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">{ar ? "للجمعات" : "For gatherings"}</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              {ar ? "ضيافتكم علينا" : "We'll bring the table"}
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-foreground/75">
              {ar
                ? "بوكس القهوة وكيكات ريكولت بأحجام كاملة لجمعاتكم ومناسباتكم — من 80 ر.س."
                : "Coffee boxes and whole Recolte cakes sized for sharing, for your gatherings and occasions — from 80 SAR."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={links.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                {ui.order[lang]}
              </a>
              <Link
                to="/menu"
                search={search}
                hash="gatherings"
                className="rounded-full border border-foreground/30 px-7 py-3.5 text-sm font-medium transition-colors hover:bg-background/60"
              >
                {ar ? "قائمة الجمعات" : "Gatherings menu"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow">{ar ? "زورونا" : "Visit us"}</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">
          {ar ? "فرعان في الجبيل" : "Two branches in Al Jubail"}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {branches.map((b) => (
            <BranchCard key={b.id} id={b.id} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-16 text-center sm:px-8">
          <p className="eyebrow">{ui.followUs[lang]}</p>
          <p dir="ltr" className="mt-4 font-display text-4xl">
            @recolte.sa
          </p>
          <SocialLinks className="mt-7" />
        </div>
      </section>
    </main>
  );
}
