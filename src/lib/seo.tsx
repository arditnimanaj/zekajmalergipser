import type { Metadata } from "next";
import { services, site } from "@/data/site";

const abs = (path: string) => `${site.url}${path}`;

/** Share images (1200x630 JPG) built by scripts/build-og.mjs into public/og/. */
export type OgImage =
  | "home"
  | "leistungen"
  | "galerie"
  | "ueber-uns"
  | "kontakt"
  | (typeof services)[number]["slug"];

/**
 * Metadata for one page: title, description, canonical URL, and the
 * Open Graph / Twitter card used when the page is shared or previewed.
 */
export function pageMeta({
  title,
  description,
  path,
  og,
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  og: OgImage;
  imageAlt: string;
}): Metadata {
  const image = {
    url: `/og/${og}.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: imageAlt,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** schema.org WebSite: lets Google show "Zekaj Maler & Gipser" as the site name. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: ["Zekaj", "Zekaj Maler und Gipser"],
  url: `${site.url}/`,
  inLanguage: "de-DE",
  publisher: { "@id": `${site.url}/#business` },
};

/** schema.org LocalBusiness (HousePainter) data for the whole site. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HousePainter",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: `${site.url}/`,
  logo: abs("/logo.png"),
  image: [abs("/og/home.jpg"), abs("/img/hero-lg.webp")],
  description:
    "Malerbetrieb aus Neckartenzlingen: Malerarbeiten, Lackierarbeiten, Gipserarbeiten, Fassadenarbeiten, Trockenbau und Bodenverlegung.",
  telephone: site.phones[0].href.replace("tel:", ""),
  email: site.email,
  founder: { "@type": "Person", name: site.owner },
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: site.team },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: "72654",
    addressLocality: "Neckartenzlingen",
    addressRegion: "Baden-Württemberg",
    addressCountry: "DE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 48.590578, longitude: 9.2431441 },
  areaServed: { "@type": "City", name: "Neckartenzlingen" },
  hasMap: site.maps,
  sameAs: [site.facebook, site.instagram],
  contactPoint: site.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.href.replace("tel:", ""),
    contactType: "customer service",
    availableLanguage: ["German"],
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Leistungen",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.short,
        url: abs(`/leistungen/${s.slug}/`),
      },
    })),
  },
};

/** BreadcrumbList for an inner page (Home is added automatically). */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

/** Renders structured data. `<` is escaped so text can never close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
