import { createFileRoute } from "@tanstack/react-router";

import { ui, useLang } from "@/lib/i18n";
import { links, menu } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "المنيو | Menu — Recolte Bakery" },
      {
        name: "description",
        content:
          "منيو ريكولت بيكري بالأسعار: قهوة مقطرة، مشروبات ساخنة وباردة، حلى، مخبوزات، فطور وطلبات الجمعات. Recolte Bakery menu with prices.",
      },
      { property: "og:title", content: "المنيو | Menu — Recolte Bakery" },
      {
        property: "og:description",
        content: "قهوة مقطرة، حلى، مخبوزات وفطور — Drip coffee, desserts, pastries and breakfast.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const lang = useLang();
  const ar = lang === "ar";

  return (
    <main>
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <p className="eyebrow">Recolte Bakery</p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">{ui.nav.menu[lang]}</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          {ar
            ? "الأسعار بالريال السعودي. للطلب والتوصيل استخدموا الطلب الإلكتروني."
            : "Prices are in Saudi riyals. For pickup and delivery, use online ordering."}
        </p>
        <a
          href={links.orderOnline}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
        >
          {ui.order[lang]}
        </a>
      </header>

      <nav
        aria-label={ar ? "أقسام المنيو" : "Menu sections"}
        className="sticky top-[6.5rem] z-30 border-y border-border bg-background/95 backdrop-blur-md md:top-[4.25rem]"
      >
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {menu.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="block rounded-full border border-border px-4 py-1.5 text-sm whitespace-nowrap transition-colors hover:border-brand hover:bg-brand-soft"
              >
                {c.title[lang]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        {menu.map((c) => (
          <section
            key={c.id}
            id={c.id}
            className="grid gap-8 border-b border-border py-14 last:border-b-0 md:grid-cols-[1fr_1.6fr] md:gap-14"
          >
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">{c.title[lang]}</h2>
              {c.note ? <p className="mt-2 text-sm text-muted-foreground">{c.note[lang]}</p> : null}
              {c.photo ? (
                <div className="mt-6 hidden aspect-[5/4] overflow-hidden bg-sand md:block">
                  <img
                    src={c.photo}
                    alt=""
                    loading="lazy"
                    width={1000}
                    height={800}
                    className="size-full object-cover"
                  />
                </div>
              ) : null}
            </div>
            <ul className="divide-y divide-border self-start">
              {c.items.map((it) => (
                <li
                  key={it.name.en}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-4"
                >
                  <span className="min-w-0 text-lg">{it.name[lang]}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    <span className="text-foreground">{it.price}</span> {ui.currency[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
