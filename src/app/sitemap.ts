import type { MetadataRoute } from "next";
import { hero, services, site, type Photo } from "@/data/site";

export const dynamic = "force-static";

const abs = (p: string) => `${site.url}${p}`;
const img = (p: Photo) => abs(`${p.src}-lg.webp`);
const updated = new Date("2026-12-03");

/**
 * Every page, with the photos shown on it (Google image sitemap), so all
 * project photos can be found in Google Images.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: abs("/"),
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 1,
      images: [img(hero), ...services.map((s) => img(s.cover))],
    },
    {
      url: abs("/leistungen/"),
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
      images: services.map((s) => img(s.cover)),
    },
    ...services.map((s) => ({
      url: abs(`/leistungen/${s.slug}/`),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: s.photos.map(img),
    })),
    {
      url: abs("/galerie/"),
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.7,
      images: services.flatMap((s) => s.photos.slice(0, 6).map(img)),
    },
    { url: abs("/ueber-uns/"), lastModified: updated, changeFrequency: "yearly", priority: 0.6 },
    { url: abs("/kontakt/"), lastModified: updated, changeFrequency: "yearly", priority: 0.7 },
  ];
}
