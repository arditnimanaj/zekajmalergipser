import Link from "next/link";
import { services, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-graphit text-kalk/80 text-[0.95rem]">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="display text-kalk text-3xl">Zekaj</p>
          <p className="mt-1 text-kalk">Maler &amp; Gipser</p>
          <p className="mt-4">
            Inh. {site.owner}
            <br />
            {site.street}
            <br />
            {site.city}
          </p>
        </div>

        <div>
          <h2 className="text-kalk font-semibold mb-3">Kontakt</h2>
          <ul className="space-y-1.5">
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="hover:text-kalk">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-kalk">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} className="hover:text-kalk">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-kalk font-semibold mb-3">Leistungen</h2>
          <ul className="space-y-1.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/leistungen/${s.slug}/`} className="hover:text-kalk">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-kalk font-semibold mb-3">Folgen Sie uns</h2>
          <ul className="space-y-1.5">
            <li>
              <a href={site.instagram} className="hover:text-kalk">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.facebook} className="hover:text-kalk">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-kalk/15">
        <p className="mx-auto max-w-7xl px-5 md:px-8 py-5 text-sm text-kalk/60">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
