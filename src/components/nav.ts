export const nav = [
  { href: "/", label: "Home" },
  { href: "/leistungen/", label: "Leistungen" },
  { href: "/galerie/", label: "Galerie" },
  { href: "/ueber-uns/", label: "Über uns" },
  { href: "/kontakt/", label: "Kontakt" },
];

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);
