import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36">
      <h1 className="display text-6xl md:text-8xl">Diese Seite gibt es nicht.</h1>
      <p className="mt-6 measure text-lg text-stein">
        Vielleicht hat sich die Adresse geändert. Auf der Startseite finden Sie
        alle Leistungen und unsere Kontaktdaten.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Zur Startseite</Link>
      </Button>
    </section>
  );
}
