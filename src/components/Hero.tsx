import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, site } from "@/data/site";

/**
 * The page's one orchestrated moment: the photo is "rolled on" top to bottom
 * like a coat of paint while the headline rises in line by line.
 *
 * Plain CSS keyframes (see globals.css, `.hero-*` and `.rise`), not JS: the
 * animation starts with the first paint instead of waiting for hydration,
 * which keeps the Largest Contentful Paint fast on phones.
 */
export function Hero() {
  return (
    <section className="mx-auto max-w-7xl lg:px-8 lg:pt-10 grid lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:items-stretch">
      {/* Container query: from 640px the headline is sized to its column
          (12cqi) so "aus Neckartenzlingen" always fits on one line. */}
      <div className="@container order-2 lg:order-1 px-5 sm:px-8 lg:px-0 pt-8 sm:pt-10 pb-12 lg:py-6 flex flex-col justify-between gap-10">
        <div>
          <h1 className="display text-[3.6rem] sm:text-[min(12cqi,7.25rem)]">
            <span className="rise block" style={{ "--d": "0.05s" } as React.CSSProperties}>
              Maler und Gipser
            </span>
            <span className="rise block" style={{ "--d": "0.13s" } as React.CSSProperties}>
              aus Neckar&shy;tenzlingen
            </span>
          </h1>
          <p
            className="rise mt-6 measure text-lg md:text-xl text-stein"
            style={{ "--d": "0.3s" } as React.CSSProperties}
          >
            Seit über {site.years} Jahren streichen, verputzen und renovieren
            wir Wohnungen, Häuser und Fassaden: mit einem Team von über{" "}
            {site.team} Fachleuten und mehr als {site.projects} abgeschlossenen
            Projekten.
          </p>
        </div>
        <div
          className="rise flex flex-col sm:flex-row gap-3"
          style={{ "--d": "0.42s" } as React.CSSProperties}
        >
          <Button asChild size="lg">
            <a href={site.phones[0].href}>
              <Phone size={20} aria-hidden />
              {site.phones[0].label}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={site.whatsapp}>
              <MessageCircle size={20} aria-hidden />
              WhatsApp schreiben
            </a>
          </Button>
        </div>
      </div>

      <div className="order-1 lg:order-2 relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[36rem] overflow-hidden bg-putz/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${hero.src}-lg.webp`}
          srcSet={`${hero.src}-sm.webp 720w, ${hero.src}-lg.webp ${hero.width}w`}
          sizes="(min-width: 1024px) 45vw, 100vw"
          width={hero.width}
          height={hero.height}
          alt="Firmenwagen von Zekaj Maler & Gipser vor einem eingerüsteten Haus in Neckartenzlingen während der Fassadenarbeiten"
          fetchPriority="high"
          decoding="async"
          className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_60%]"
        />
        {/* The roller: a band of blue riding the wet edge, then lifting off. */}
        <div aria-hidden className="hero-roller absolute inset-x-0 h-2.5 bg-enzian" />
      </div>
    </section>
  );
}
