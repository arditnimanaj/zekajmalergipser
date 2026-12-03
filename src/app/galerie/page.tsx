import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { ContactBand } from "@/components/ContactBand";
import { services, totalPhotos } from "@/data/site";
import { breadcrumbJsonLd, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Galerie: Fotos unserer Projekte",
  description: `${totalPhotos} Fotos unserer Arbeit in Neckartenzlingen und Umgebung: Malerarbeiten, Gipserarbeiten, Fassaden, Lackierarbeiten, Trockenbau und Böden.`,
  path: "/galerie/",
  og: "galerie",
  imageAlt: "Eingerüstetes Haus während der Fassadenarbeiten von Zekaj Maler & Gipser",
});

const PREVIEW = 6;

export default function Galerie() {
  return (
    <>
      <PageIntro title="Galerie">
        <p>
          {totalPhotos} Fotos aus unseren Projekten, sortiert nach Gewerk.
          Wählen Sie ein Gewerk, um alle Fotos dazu zu sehen.
        </p>
      </PageIntro>

      <nav
        aria-label="Gewerke"
        className="sticky top-16 md:top-20 z-30 bg-kalk/95 backdrop-blur border-b border-putz"
      >
        <ul className="mx-auto max-w-7xl px-5 md:px-8 flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="flex items-center gap-2 px-3 py-1.5 border border-putz hover:border-graphit text-[0.95rem] font-medium"
              >
                <span
                  aria-hidden
                  className="size-3"
                  style={{ backgroundColor: s.chip }}
                />
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-16 grid gap-16 md:gap-24">
        {services.map((s, si) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-36">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-5 border-b-4 pb-3" style={{ borderColor: s.chip }}>
              <h2 className="display text-4xl md:text-6xl min-w-0">{s.title}</h2>
              <Link
                href={`/leistungen/${s.slug}/`}
                className="font-semibold border-b-2 border-enzian pb-0.5 hover:text-enzian"
              >
                Alle {s.photos.length} Fotos ansehen
              </Link>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
              {s.photos.slice(0, PREVIEW).map((p, i) => (
                <li key={p.src}>
                  <Link
                    href={`/leistungen/${s.slug}/`}
                    className="group block aspect-square overflow-hidden bg-putz/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${p.src}-sm.webp`}
                      alt={`${s.name}: Projektfoto ${i + 1} von Zekaj Maler & Gipser`}
                      loading={si === 0 && i < 4 ? "eager" : "lazy"}
                      fetchPriority={si === 0 && i < 2 ? "high" : undefined}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ContactBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Galerie", path: "/galerie/" }])} />
    </>
  );
}
