import { Link } from "@tanstack/react-router";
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

export function SiteHeader() {
  const lang = useLang();
  const search = langSearch(lang);
  const navClass =
    "py-2 text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:underline underline-offset-8 decoration-brand decoration-2";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-3 sm:px-8">
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          <Link to="/" search={search} activeOptions={{ exact: true }} className={navClass}>
            {ui.nav.home[lang]}
          </Link>
          <Link to="/menu" search={search} className={navClass}>
            {ui.nav.menu[lang]}
          </Link>
          <Link to="/branches" search={search} className={navClass}>
            {ui.nav.branches[lang]}
          </Link>
        </nav>
        <Link
          to="."
          search={langSearch(lang === "en" ? "ar" : "en")}
          className="justify-self-start text-sm text-muted-foreground hover:text-foreground md:hidden"
        >
          {ui.switchLang[lang]}
        </Link>

        <Link to="/" search={search} aria-label="Recolte Bakery" className="justify-self-center">
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-5">
          <Link
            to="."
            search={langSearch(lang === "en" ? "ar" : "en")}
            className="hidden text-sm text-muted-foreground hover:text-foreground md:inline"
          >
            {ui.switchLang[lang]}
          </Link>
          <a
            href={links.orderOnline}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85 sm:px-5 sm:text-sm"
          >
            {ui.order[lang]}
          </a>
        </div>
      </div>
      <nav
        aria-label="Main"
        className="flex items-center justify-center gap-8 border-t border-border py-1 md:hidden"
      >
        <Link to="/" search={search} activeOptions={{ exact: true }} className={navClass}>
          {ui.nav.home[lang]}
        </Link>
        <Link to="/menu" search={search} className={navClass}>
          {ui.nav.menu[lang]}
        </Link>
        <Link to="/branches" search={search} className={navClass}>
          {ui.nav.branches[lang]}
        </Link>
      </nav>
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
            <p className="mt-1 text-primary-foreground/70">{b.hours[lang]}</p>
            <a href={b.phoneHref} dir="ltr" className="mt-3 inline-block hover:text-brand">
              {b.phoneDisplay}
            </a>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-primary-foreground/60 sm:px-8">
          <p>© {new Date().getFullYear()} Recolte Bakery</p>
          <div className="flex gap-6">
            <Link to="/menu" search={search} className="hover:text-primary-foreground">
              {ui.nav.menu[lang]}
            </Link>
            <Link to="/branches" search={search} className="hover:text-primary-foreground">
              {ui.nav.branches[lang]}
            </Link>
          </div>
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
          <dd className="mt-1 text-base">{b.hours[lang]}</dd>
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
