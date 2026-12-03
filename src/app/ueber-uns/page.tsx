import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/ContactBand";
import { services, site } from "@/data/site";
import { breadcrumbJsonLd, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Über uns – Malerbetrieb Lundrim Zekaj",
  description: `Zekaj Maler & Gipser aus Neckartenzlingen, Inhaber ${site.owner}: über ${site.years} Jahre Erfahrung, über ${site.team} Fachleute, mehr als ${site.projects} Projekte.`,
  path: "/ueber-uns/",
  og: "ueber-uns",
  imageAlt: "Mitarbeiter von Zekaj Maler & Gipser beim Verputzen einer Wand",
});

const facts = [
  { value: `${site.years}+`, label: "Jahre Erfahrung im Handwerk" },
  { value: `${site.projects}+`, label: "zufriedene Kundinnen und Kunden" },
  { value: `${site.team}+`, label: "Fachleute im Team" },
];

export default function UeberUns() {
  const team = services.find((s) => s.slug === "gipserarbeiten")!.photos[2];
  const facade = services.find((s) => s.slug === "fassadenarbeiten")!.photos[3];

  return (
    <>
      <PageIntro title="Über uns">
        <p>
          Zekaj Maler &amp; Gipser ist ein Handwerksbetrieb aus
          Neckartenzlingen, geführt von Inhaber {site.owner}.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-24 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="text-lg space-y-5 measure">
          <p>
            Seit über {site.years} Jahren verwandeln wir Wohnungen und Häuser
            und geben ihnen neuen Glanz. Unser Team aus mehr als {site.team}{" "}
            erfahrenen Kollegen streicht, lackiert, verputzt, baut Trockenbau
            und verlegt Böden – alles aus einer Hand.
          </p>
          <p>
            Was uns dabei antreibt, ist einfach: Sie sollen mit dem Ergebnis
            zufrieden sein. Über {site.projects} Kundinnen und Kunden waren es
            bisher, und wir freuen uns darauf, auch Ihr Projekt umzusetzen,
            ganz egal, ob groß oder klein.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Button asChild>
              <Link href="/kontakt/">Kontakt aufnehmen</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/galerie/">Projekte ansehen</Link>
            </Button>
          </div>
        </div>

        <dl className="grid gap-px bg-putz self-start border border-putz">
          {facts.map((f) => (
            <div key={f.label} className="bg-kalk px-6 py-5 flex items-baseline gap-5">
              <dt className="order-2 text-stein">{f.label}</dt>
              <dd className="order-1 display text-6xl md:text-7xl text-enzian w-36 md:w-44 shrink-0">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-16 md:pb-24 grid grid-cols-2 gap-2 md:gap-3">
        {[team, facade].map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p.src}
            src={`${p.src}-lg.webp`}
            alt={
              i === 0
                ? "Zwei Mitarbeiter von Zekaj beim Verputzen einer Wand"
                : "Zwei Mitarbeiter von Zekaj bei Fassadenarbeiten"
            }
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
        ))}
      </section>

      <ContactBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Über uns", path: "/ueber-uns/" }])} />
    </>
  );
}
