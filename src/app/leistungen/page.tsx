import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { ContactBand } from "@/components/ContactBand";
import { services } from "@/data/site";
import { breadcrumbJsonLd, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Leistungen: Maler, Gipser, Trockenbau",
  description:
    "Malerarbeiten, Lackierarbeiten, Gipserarbeiten, Fassaden, Trockenbau und Bodenverlegung in Neckartenzlingen und Umgebung – alles aus einer Hand.",
  path: "/leistungen/",
  og: "leistungen",
  imageAlt: "Fassadenarbeiten von Zekaj Maler & Gipser",
});

export default function Leistungen() {
  return (
    <>
      <PageIntro title="Leistungen">
        <p>
          Sechs Gewerke aus einer Hand: Wir bereiten vor, verputzen, bauen,
          streichen und verlegen, sodass Sie für Ihr Projekt nur einen
          Ansprechpartner brauchen.
        </p>
      </PageIntro>

      <ul className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-20 grid gap-12 md:gap-16">
        {services.map((s, i) => (
          <li
            key={s.slug}
            className="grid gap-6 md:grid-cols-2 md:gap-12 md:items-center"
          >
            <Link
              href={`/leistungen/${s.slug}/`}
              className={`group relative block aspect-[4/3] overflow-hidden ${
                i % 2 ? "md:order-2" : ""
              }`}
              tabIndex={-1}
              aria-label={`${s.name}: ${s.photos.length} Projektfotos ansehen`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${s.cover.src}-lg.webp`}
                alt={`${s.name} in Neckartenzlingen: Projektbeispiel von Zekaj Maler & Gipser`}
                loading={i < 2 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                className="absolute left-0 top-0 bottom-0 w-3"
                style={{ backgroundColor: s.chip }}
              />
            </Link>
            <div className="min-w-0">
              <h2 className="display text-[clamp(2.4rem,11vw,3rem)] md:text-5xl lg:text-6xl">{s.title}</h2>
              <p className="mt-4 measure text-lg text-stein">{s.text}</p>
              <Link
                href={`/leistungen/${s.slug}/`}
                className="mt-6 inline-block font-semibold border-b-2 border-enzian pb-0.5 hover:text-enzian"
              >
                {s.photos.length} Projektfotos ansehen
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <ContactBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Leistungen", path: "/leistungen/" }])} />
    </>
  );
}
