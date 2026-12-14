import { createFileRoute, Link } from "@tanstack/react-router";

import { langSearch, ui, useLang } from "@/lib/i18n";
import { branches, menu } from "@/lib/site";

export const Route = createFileRoute("/gatherings")({
  head: () => ({
    meta: [
      { title: "الجمعات | Gatherings — Recolte Bakery" },
      {
        name: "description",
        content:
          "بوكس القهوة وكيكات ريكولت بأحجام كاملة للجمعات والمناسبات في الجبيل. Coffee boxes and whole cakes for gatherings from Recolte Bakery, Al Jubail.",
      },
      { property: "og:title", content: "الجمعات | Gatherings — Recolte Bakery" },
      {
        property: "og:description",
        content: "بوكس القهوة وكيكات بأحجام كاملة — Coffee boxes and whole cakes made for sharing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GatheringsPage,
});

function GatheringsPage() {
  const lang = useLang();
  const ar = lang === "ar";
  const items = menu.find((c) => c.id === "gatherings")?.items ?? [];

  return (
    <main>
      <header className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <p className="eyebrow">{ar ? "للمشاركة" : "Made for sharing"}</p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">{ui.nav.gatherings[lang]}</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          {ar
            ? "كيكات ريكولت بأحجام كاملة وبوكس القهوة، لجمعاتكم ومناسباتكم في البيت أو العمل."
            : "Whole Recolte cakes and the coffee box, for your gatherings and occasions at home or at work."}
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.name.en} className="group">
              <div className="aspect-[5/4] overflow-hidden rounded-sm bg-sand">
                <img
                  src={it.photo}
                  alt={it.name[lang]}
                  loading={i < 3 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  width={800}
                  height={640}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                <h2 className="min-w-0 font-display text-2xl">{it.name[lang]}</h2>
                <p className="shrink-0 text-sm tabular-nums text-muted-foreground">
                  <span className="font-medium text-foreground">{it.price}</span>{" "}
                  {ui.currency[lang]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="eyebrow text-foreground/70">{ar ? "للطلب" : "To order"}</p>
            <h2 className="mt-4 font-display text-4xl">
              {ar ? "اتصلوا بأقرب فرع" : "Call your nearest branch"}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-foreground/75">
              {ar
                ? "تواصلوا مع الفرع الأقرب لكم لترتيب طلب الجمعة."
                : "Get in touch with the branch closest to you to arrange your gathering order."}
            </p>
            <Link
              to="/branches"
              search={langSearch(lang)}
              className="mt-6 inline-block text-sm underline decoration-foreground/40 decoration-2 underline-offset-8 hover:decoration-foreground"
            >
              {ar ? "العناوين وساعات العمل" : "Addresses and hours"}
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {branches.map((b) => (
              <li key={b.id} className="bg-card p-6">
                <h3 className="font-display text-2xl">{b.name[lang]}</h3>
                <ul className="mt-2 grid gap-0.5 text-sm text-muted-foreground">
                  {b.hours.map((h) => (
                    <li key={h.days.en}>
                      {h.days[lang]} · {h.time[lang]}
                    </li>
                  ))}
                </ul>
                <a
                  href={b.phoneHref}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground transition-colors hover:bg-primary/85"
                >
                  <span>{ui.call[lang]}</span>
                  <span dir="ltr">{b.phoneDisplay}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
