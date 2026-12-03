import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

/** Closing call-to-action used at the bottom of most pages. */
export function ContactBand({
  title = "Erzählen Sie uns von Ihrem Projekt.",
}: {
  title?: string;
}) {
  return (
    <section className="bg-enzian text-kalk">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div className="min-w-0">
          <h2 className="display text-[clamp(2.4rem,11vw,3rem)] md:text-7xl">
            {title}
          </h2>
          <p className="mt-5 measure text-kalk/85 text-lg">
            Rufen Sie an oder schreiben Sie uns per WhatsApp, gern mit ein paar
            Fotos der Räume oder der Fassade. Wir melden uns mit einem Termin
            und einem Angebot.
          </p>
        </div>
        <ul className="grid gap-3 min-w-0">
          {site.phones.map((p) => (
            <li key={p.href}>
              <Button asChild variant="light" size="lg" className="w-full justify-start gap-4">
                <a href={p.href}>
                  <Phone size={20} aria-hidden className="text-enzian" />
                  {p.label}
                </a>
              </Button>
            </li>
          ))}
          <li>
            <Button asChild variant="outline-light" size="lg" className="w-full justify-start gap-4">
              <a href={site.whatsapp}>
                <MessageCircle size={20} aria-hidden />
                WhatsApp schreiben
              </a>
            </Button>
          </li>
          <li>
            <Button asChild variant="outline-light" size="lg" className="w-full justify-start gap-4 whitespace-normal break-all">
              <a href={`mailto:${site.email}`}>
                <Mail size={20} aria-hidden />
                {site.email}
              </a>
            </Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
