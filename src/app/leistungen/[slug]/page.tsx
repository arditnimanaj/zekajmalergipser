import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ContactBand } from "@/components/ContactBand";
import { getService, services, site } from "@/data/site";
import { breadcrumbJsonLd, JsonLd, pageMeta, type OgImage } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.name} in Neckartenzlingen`,
    description: `${service.short} ${service.photos.length} Fotos aus unseren Projekten. Zekaj Maler & Gipser, Neckartenzlingen – Tel. ${site.phones[0].label}.`,
    path: `/leistungen/${service.slug}/`,
    og: service.slug as OgImage,
    imageAlt: `${service.name}: Projektbeispiel von Zekaj Maler & Gipser`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageIntro title={service.title} band={service}>
        <p>{service.text}</p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-16">
        <h2 className="text-stein mb-6">
          {service.photos.length} Fotos aus unseren Projekten. Tippen Sie auf
          ein Foto, um es groß anzusehen.
        </h2>
        <PhotoGrid photos={service.photos} label={service.name} />
      </section>

      <nav
        aria-label="Weitere Leistungen"
        className="mx-auto max-w-7xl px-5 md:px-8 pb-16 md:pb-24"
      >
        <h2 className="display text-4xl md:text-5xl mb-6">Weitere Leistungen</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
          {others.map((s) => (
            <li key={s.slug} className="min-w-0 last:col-span-2 sm:last:col-span-1">
              <Link
                href={`/leistungen/${s.slug}/`}
                style={{ backgroundColor: s.chip, color: s.ink }}
                className="display flex items-end h-28 md:h-40 p-4 text-[1.4rem] sm:text-2xl lg:text-[1.75rem] hover:brightness-110 transition-[filter]"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ContactBand title={`Sie planen ${articleFor(service.slug)}?`} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Leistungen", path: "/leistungen/" },
          { name: service.name, path: `/leistungen/${service.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          description: service.text,
          url: `${site.url}/leistungen/${service.slug}/`,
          image: `${site.url}${service.cover.src}-lg.webp`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: "Neckartenzlingen" },
        }}
      />
    </>
  );
}

function articleFor(slug: string) {
  switch (slug) {
    case "malerarbeiten":
      return "einen neuen Anstrich";
    case "lackierarbeiten":
      return "Lackier\u00ADarbeiten";
    case "gipserarbeiten":
      return "Putz- oder Gipser\u00ADarbeiten";
    case "fassadenarbeiten":
      return "eine Fassaden\u00ADsanierung";
    case "trockenbau":
      return "einen Umbau im Trocken\u00ADbau";
    default:
      return "einen neuen Boden";
  }
}
