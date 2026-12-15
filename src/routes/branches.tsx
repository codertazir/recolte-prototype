import { createFileRoute } from "@tanstack/react-router";

import { BranchCard, SocialLinks } from "@/components/site-chrome";
import { ui, useLang } from "@/lib/i18n";
import { branches, links, photos } from "@/lib/site";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "الفروع والتواصل | Branches — Recolte Bakery" },
      {
        name: "description",
        content:
          "فروع ريكولت بيكري في الجبيل: الفناتير ومحطة ساسكو على طريق الظهران – الجبيل. العناوين وساعات العمل وأرقام التواصل. Recolte Bakery locations, hours and phone numbers.",
      },
      { property: "og:title", content: "الفروع والتواصل | Branches — Recolte Bakery" },
      {
        property: "og:description",
        content: "الفناتير ومحطة ساسكو — Fanateer and SASCO Station, Al Jubail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BranchesPage,
});

function BranchesPage() {
  const lang = useLang();
  const ar = lang === "ar";

  return (
    <main>
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <p className="eyebrow">{ar ? "زورونا" : "Visit us"}</p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">{ui.nav.branches[lang]}</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          {ar
            ? "فرعان في الجبيل: في الفناتير، وعلى طريق الظهران – الجبيل السريع على مدار الساعة."
            : "Two branches in Al Jubail: one in Fanateer, and one on the Dhahran–Jubail Expressway that never closes."}
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <div className="aspect-[4/3] overflow-hidden rounded-sm bg-sand shadow-soft sm:aspect-[21/9]">
          <img
            src={photos.storefront}
            alt={ar ? "واجهة ريكولت بيكري" : "Recolte Bakery storefront"}
            fetchPriority="high"
            width={1216}
            height={810}
            className="size-full object-cover"
          />
        </div>
      </div>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 sm:px-8 md:grid-cols-2">
        {branches.map((b) => (
          <BranchCard key={b.id} id={b.id} />
        ))}
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-4xl">{ar ? "اطلبوا من مكانكم" : "Order from wherever you are"}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-foreground/75">
              {ar
                ? "اطلبوا عبر هنقرستيشن ويصلكم طلبكم إلى باب البيت."
                : "Order through HungerStation and have it delivered to your door."}
            </p>
            <a
              href={links.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {ui.order[lang]}
            </a>
          </div>
          <div className="md:justify-self-end">
            <p className="eyebrow text-foreground/70">{ui.followUs[lang]}</p>
            <p dir="ltr" className="mt-3 font-display text-3xl">
              @recolte.sa
            </p>
            <SocialLinks className="mt-5" />
          </div>
        </div>
      </section>
    </main>
  );
}
