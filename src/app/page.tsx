import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { ServiceFan } from "@/components/ServiceFan";
import { ContactBand } from "@/components/ContactBand";
import { services, site, totalPhotos } from "@/data/site";

// A few strong photos from different trades for the homepage teaser.
const teaser = [
  { slug: "fassadenarbeiten", i: 3 },
  { slug: "malerarbeiten", i: 1 },
  { slug: "bodenverlegung", i: 4 },
  { slug: "trockenbau", i: 2 },
  { slug: "lackierarbeiten", i: 1 },
  { slug: "gipserarbeiten", i: 2 },
].map(({ slug, i }) => {
  const s = services.find((x) => x.slug === slug)!;
  return { service: s, photo: s.photos[i] };
});

export const metadata: Metadata = {
  ...pageMeta({
    title: "Zekaj Maler & Gipser | Malerbetrieb in Neckartenzlingen",
    description:
      "Maler- und Gipserarbeiten, Fassaden, Lackierarbeiten, Trockenbau und Bodenverlegung aus Neckartenzlingen. Über 15 Jahre Erfahrung, über 200 Projekte.",
    path: "/",
    og: "home",
    imageAlt: "Firmenwagen von Zekaj Maler & Gipser vor einer Baustelle in Neckartenzlingen",
  }),
  title: { absolute: "Zekaj Maler & Gipser | Malerbetrieb in Neckartenzlingen" },
};

export default function Home() {
  return (
    <>
      <Hero />

      {/* Services as a colour fan. */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-20 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <h2 className="display text-5xl md:text-7xl">Was wir machen</h2>
          <p className="measure text-stein md:text-right md:max-w-sm">
            Sechs Gewerke aus einer Hand. Wählen Sie eins aus, um Beispiele
            unserer Arbeit zu sehen.
          </p>
        </div>
        <ServiceFan
          services={services.map((s) => ({
            slug: s.slug,
            name: s.name,
            title: s.title,
            short: s.short,
            chip: s.chip,
            ink: s.ink,
            cover: s.cover,
            count: s.photos.length,
          }))}
        />
      </section>

      {/* Project teaser. */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <h2 className="display text-5xl md:text-7xl">Aus unseren Projekten</h2>
          <Link
            href="/galerie/"
            className="self-start md:self-auto font-semibold border-b-2 border-enzian pb-0.5 hover:text-enzian"
          >
            Alle {totalPhotos} Fotos in der Galerie
          </Link>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
          {teaser.map(({ service, photo }, n) => (
            <li
              key={photo.src}
              className={
                n === 0
                  ? "col-span-2 row-span-2"
                  : n === teaser.length - 1
                    ? "hidden md:block"
                    : ""
              }
            >
              <Link
                href={`/leistungen/${service.slug}/`}
                className="group relative block h-full overflow-hidden bg-putz/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${photo.src}-${n === 0 ? "lg" : "sm"}.webp`}
                  alt={`${service.name} in Neckartenzlingen: Projektfoto von Zekaj Maler & Gipser`}
                  loading="lazy"
                  className="h-full w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  className="absolute left-0 bottom-0 px-3 py-1.5 text-sm font-semibold"
                  style={{ backgroundColor: service.chip, color: service.ink }}
                >
                  {service.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* About in brief. */}
      <section className="border-t border-putz">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <h2 className="display text-5xl md:text-7xl">
            Ein Betrieb, ein Ansprech&shy;partner
          </h2>
          <div className="text-lg space-y-5 measure">
            <p>
              Hinter Zekaj Maler &amp; Gipser steht Inhaber {site.owner} mit
              einem festen Team. Von der ersten Besichtigung bis zur
              Abnahme sprechen Sie mit denselben Leuten, und weil wir Putz,
              Trockenbau, Farbe, Lack und Boden selbst machen, müssen Sie keine
              Gewerke koordinieren.
            </p>
            <p>
              Unser Ziel ist immer dasselbe: dass Sie mit dem Ergebnis zufrieden
              sind. Über {site.projects} Kundinnen und Kunden waren es bisher.
            </p>
            <Link
              href="/ueber-uns/"
              className="inline-block font-semibold border-b-2 border-enzian pb-0.5 hover:text-enzian"
            >
              Mehr über uns
            </Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
