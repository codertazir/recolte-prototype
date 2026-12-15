import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { ui, useLang } from "@/lib/i18n";
import { links, menu } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "المنيو | Menu — Recolte Bakery" },
      {
        name: "description",
        content:
          "منيو ريكولت بيكري بالصور والأسعار: قهوة مقطرة، مشروبات ساخنة وباردة، حلى، مخبوزات، فطور وطلبات الجمعات. Recolte Bakery menu with photos and prices.",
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

const firstId = menu[0]?.id ?? "";
const lastId = menu.at(-1)?.id ?? "";

function MenuPage() {
  const lang = useLang();
  const ar = lang === "ar";
  const [active, setActive] = useState(firstId);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // The selected tab is the last section whose top has passed under the sticky tabs.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 32;
      let current = firstId;
      for (const c of menu) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom && window.scrollY > 0 ? lastId : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the selected tab centred in the strip, in either text direction.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!list || !tab) return;
    const l = list.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    list.scrollBy({ left: t.left + t.width / 2 - (l.left + l.width / 2), behavior: "smooth" });
  }, [active]);

  return (
    <main>
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <p className="eyebrow">Recolte Bakery</p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">{ui.nav.menu[lang]}</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          {ar
            ? "الأسعار بالريال السعودي. للتوصيل اطلبوا عبر هنقرستيشن."
            : "Prices are in Saudi riyals. For delivery, order through HungerStation."}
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
        ref={navRef}
        aria-label={ar ? "أقسام المنيو" : "Menu sections"}
        className="sticky top-[6.5rem] z-30 lg:top-[4.25rem]"
      >
        <div className="fade-blur" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <ul
          ref={listRef}
          className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 pb-3 pt-6 [scrollbar-width:none] sm:px-8"
        >
          {menu.map((c) => {
            const selected = c.id === active;
            return (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#${c.id}`}
                  data-tab={c.id}
                  aria-current={selected ? "true" : undefined}
                  className={`block rounded-full border px-4 py-1.5 text-sm whitespace-nowrap transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background/70 hover:border-brand hover:bg-brand-soft"
                  }`}
                >
                  {c.title[lang]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        {menu.map((c, ci) => (
          <section
            key={c.id}
            id={c.id}
            className="scroll-mt-8 border-b border-border py-14 last:border-b-0 lg:scroll-mt-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="font-display text-3xl sm:text-4xl">{c.title[lang]}</h2>
              <p className="text-sm text-muted-foreground">
                {c.note ? c.note[lang] : ar ? `${c.items.length} أصناف` : `${c.items.length} items`}
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {c.items.map((it, i) => (
                <li key={it.name.en} className="group">
                  <div className="aspect-[5/4] overflow-hidden rounded-sm bg-sand">
                    <img
                      src={it.photo}
                      alt={it.name[lang]}
                      loading={ci === 0 ? "eager" : "lazy"}
                      fetchPriority={ci === 0 && i === 0 ? "high" : "auto"}
                      width={800}
                      height={640}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 text-base leading-snug sm:text-lg">{it.name[lang]}</h3>
                  <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                    <span className="font-medium text-foreground">{it.price}</span>{" "}
                    {ui.currency[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
