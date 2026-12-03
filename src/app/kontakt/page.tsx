import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { breadcrumbJsonLd, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Kontakt & Anfahrt",
  description: `Rufen Sie Zekaj Maler & Gipser an: ${site.phones[0].label} oder per WhatsApp. ${site.street}, ${site.city}. Wir melden uns mit Termin und Angebot.`,
  path: "/kontakt/",
  og: "kontakt",
  imageAlt: "Firmenwagen von Zekaj Maler & Gipser in Neckartenzlingen",
});

export default function Kontakt() {
  return (
    <>
      <PageIntro title="Kontakt">
        <p>
          Am schnellsten erreichen Sie uns per Telefon oder WhatsApp. Schicken
          Sie uns gern ein paar Fotos der Räume oder der Fassade, dann können
          wir Ihnen schneller ein Angebot machen.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-20 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <p className="font-semibold text-lg">Inhaber {site.owner}</p>
          <ul className="mt-6 grid gap-3 text-lg">
            {site.phones.map((p) => (
              <li key={p.href}>
                <Button asChild size="lg" className="w-full justify-start gap-4">
                  <a href={p.href}>
                    <Phone size={20} aria-hidden />
                    {p.label}
                  </a>
                </Button>
              </li>
            ))}
            <li>
              <Button asChild size="lg" variant="outline" className="w-full justify-start gap-4">
                <a href={site.whatsapp}>
                  <MessageCircle size={20} aria-hidden />
                  WhatsApp schreiben
                </a>
              </Button>
            </li>
            <li>
              <Button asChild size="lg" variant="outline" className="w-full justify-start gap-4 whitespace-normal break-all">
                <a href={`mailto:${site.email}`}>
                  <Mail size={20} aria-hidden />
                  {site.email}
                </a>
              </Button>
            </li>
          </ul>

          <div className="mt-10 pt-8 border-t border-putz flex gap-4">
            <MapPin size={22} aria-hidden className="text-enzian shrink-0 mt-1" />
            <div>
              <p className="font-semibold">Adresse</p>
              <p className="text-lg">
                {site.street}
                <br />
                {site.city}
              </p>
              <a
                href={site.maps}
                className="mt-2 inline-block font-semibold border-b-2 border-enzian pb-0.5 hover:text-enzian"
              >
                In Google Maps öffnen
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-putz">
            <p className="font-semibold">Folgen Sie uns</p>
            <p className="mt-1 flex gap-5 text-lg">
              <a href={site.instagram} className="border-b-2 border-enzian pb-0.5 hover:text-enzian">
                Instagram
              </a>
              <a href={site.facebook} className="border-b-2 border-enzian pb-0.5 hover:text-enzian">
                Facebook
              </a>
            </p>
          </div>
        </div>

        <iframe
          title="Karte: Zekaj Maler & Gipser, Panoramastraße 48, Neckartenzlingen"
          src={site.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-[26rem] lg:h-full lg:min-h-[34rem] border border-putz grayscale-[0.4]"
        />
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Kontakt", path: "/kontakt/" }])} />
    </>
  );
}
