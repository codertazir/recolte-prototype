import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { siInstagram, siSnapchat, siTiktok } from "simple-icons";

import { langSearch, ui, useLang } from "@/lib/i18n";
import { branches, links } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-display text-2xl tracking-[0.08em] sm:text-3xl">RECOLTE</span>
      <span className="mt-1 font-sans text-[0.55rem] tracking-[0.5em] ps-[0.5em]">BAKERY</span>
    </span>
  );
}

const socials = [
  { label: "Instagram", href: links.instagram, path: siInstagram.path },
  { label: "TikTok", href: links.tiktok, path: siTiktok.path },
  { label: "Snapchat", href: links.snapchat, path: siSnapchat.path },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="flex size-11 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-brand hover:text-foreground"
          >
            <svg viewBox="0 0 24 24" className="size-4.5 fill-current" aria-hidden="true">
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

const navItems = [
  { to: "/", label: ui.nav.home, exact: true },
  { to: "/menu", label: ui.nav.menu, exact: false },
  { to: "/branches", label: ui.nav.branches, exact: false },
  { to: "/about", label: ui.nav.about, exact: false },
] as const;

export function SiteHeader() {
  const lang = useLang();
  const search = langSearch(lang);
  const otherLang = langSearch(lang === "en" ? "ar" : "en");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navClass =
    "py-2 text-sm tracking-wide whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:underline underline-offset-8 decoration-brand decoration-2";
  const line = "absolute inset-x-0 h-[1.5px] rounded-full bg-current transition duration-300 motion-reduce:transition-none";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-3 sm:px-8">
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              search={search}
              activeOptions={{ exact: n.exact }}
              className={navClass}
            >
              {n.label[lang]}
            </Link>
          ))}
        </nav>
        <Link
          to="."
          search={otherLang}
          onClick={close}
          className="justify-self-start rounded-full border border-foreground/25 px-4 py-2 text-sm transition-colors hover:bg-accent lg:hidden"
        >
          {ui.switchLang[lang]}
        </Link>

        <Link
          to="/"
          search={search}
          onClick={close}
          aria-label="Recolte Bakery"
          className="justify-self-center"
        >
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-5">
          <Link
            to="."
            search={otherLang}
            className="hidden text-sm text-muted-foreground hover:text-foreground lg:inline"
          >
            {ui.switchLang[lang]}
          </Link>
          <a
            href={links.orderOnline}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 lg:inline-block"
          >
            {ui.order[lang]}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? ui.closeNav[lang] : ui.openNav[lang]}
            onClick={() => setOpen((o) => !o)}
            className={`flex size-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
              open
                ? "border-primary bg-primary text-primary-foreground"
                : "border-foreground/25 hover:bg-accent"
            }`}
          >
            <span className="relative block h-3 w-[1.125rem]" aria-hidden="true">
              <span className={`${line} top-0 ${open ? "translate-y-[5.25px] rotate-45" : ""}`} />
              <span className={`${line} top-[5.25px] ${open ? "opacity-0" : ""}`} />
              <span
                className={`${line} bottom-0 ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        inert={!open}
        className={`absolute inset-x-0 top-full border-b border-border bg-background shadow-soft transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Main" className="mx-auto max-w-6xl px-5 pb-6 pt-2 sm:px-8">
          <ul>
            {navItems.map((n) => (
              <li key={n.to} className="border-b border-border">
                <Link
                  to={n.to}
                  search={search}
                  activeOptions={{ exact: n.exact }}
                  onClick={close}
                  className="block py-4 font-display text-2xl decoration-brand decoration-2 underline-offset-8 data-[status=active]:underline"
                >
                  {n.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={links.orderOnline}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-6 block rounded-full bg-primary px-7 py-3.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {ui.order[lang]}
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const lang = useLang();
  const search = langSearch(lang);
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Wordmark className="items-start" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {lang === "ar"
              ? "لسنا قهوة مختصة فقط.. نصنّع اللذة في كل قطعة."
              : "More than specialty coffee — we bake delight into every piece."}
          </p>
          <SocialLinks className="mt-6" />
        </div>
        {branches.map((b) => (
          <div key={b.id} className="text-sm">
            <h2 className="font-display text-xl">{b.name[lang]}</h2>
            <p className="mt-3 leading-relaxed text-primary-foreground/70">{b.address[lang]}</p>
            <ul className="mt-2 grid gap-0.5 text-primary-foreground/70">
              {b.hours.map((h) => (
                <li key={h.days.en}>
                  {h.days[lang]}
                  {h.time ? ` · ${h.time[lang]}` : null}
                </li>
              ))}
            </ul>
            <a href={b.phoneHref} dir="ltr" className="mt-3 inline-block hover:text-brand">
              {b.phoneDisplay}
            </a>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 text-xs text-primary-foreground/60 sm:px-8">
          <p>© {new Date().getFullYear()} Recolte Bakery</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((n) => (
              <Link key={n.to} to={n.to} search={search} className="hover:text-primary-foreground">
                {n.label[lang]}
              </Link>
            ))}
            <a
              href={links.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground"
            >
              {ui.order[lang]}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function BranchCard({ id }: { id: string }) {
  const lang = useLang();
  const b = branches.find((x) => x.id === id);
  if (!b) return null;
  return (
    <article className="flex flex-col border border-border bg-card p-7 sm:p-9">
      <p className="eyebrow">{b.area[lang]}</p>
      <h3 className="mt-3 font-display text-3xl sm:text-4xl">{b.name[lang]}</h3>
      <dl className="mt-7 grid gap-5 text-sm">
        <div>
          <dt className="text-muted-foreground">{ui.address[lang]}</dt>
          <dd className="mt-1 text-base">{b.address[lang]}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{ui.hours[lang]}</dt>
          <dd className="mt-1 text-base">
            <ul className="grid gap-1">
              {b.hours.map((h) => (
                <li
                  key={h.days.en}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4"
                >
                  <span className="min-w-0">{h.days[lang]}</span>
                  {h.time ? (
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {h.time[lang]}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{ui.phone[lang]}</dt>
          <dd className="mt-1 text-base">
            <a href={b.phoneHref} dir="ltr" className="inline-block hover:underline">
              {b.phoneDisplay}
            </a>
          </dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-wrap gap-3 pt-2">
        <a
          href={b.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-colors hover:bg-primary/85"
        >
          {ui.directions[lang]}
        </a>
        <a
          href={b.phoneHref}
          className="rounded-full border border-foreground/30 px-6 py-3 text-sm transition-colors hover:bg-accent"
        >
          {ui.call[lang]}
        </a>
      </div>
    </article>
  );
}
