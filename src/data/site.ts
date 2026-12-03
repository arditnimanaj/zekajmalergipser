import photos from "./photos.json";

import { site, type Photo } from "./contact";

export { site, type Photo };


export type Service = {
  slug: string;
  name: string;
  /** Name with soft hyphens, for large headings on narrow screens. */
  title: string;
  short: string;
  text: string;
  /** Fan-deck chip colour and the text colour that reads on it. */
  chip: string;
  ink: string;
  cover: Photo;
  photos: Photo[];
};

type Slug = keyof typeof photos.covers;

const make = (
  slug: Slug,
  name: string,
  short: string,
  text: string,
  chip: string,
  ink: string,
): Service => ({
  slug,
  name,
  title: name
    .replace(/(Maler|Lackier|Gipser|Fassaden)arbeiten/, "$1\u00ADarbeiten")
    .replace("Trockenbau", "Trocken\u00ADbau")
    .replace("Bodenverlegung", "Boden\u00ADverlegung"),
  short,
  text,
  chip,
  ink,
  cover: photos.covers[slug],
  photos: photos[slug],
});

export const services: Service[] = [
  make(
    "malerarbeiten",
    "Malerarbeiten",
    "Wände und Decken streichen, Farbtöne abstimmen, Akzente setzen.",
    "Ob ein frischer Anstrich für eine einzelne Wohnung oder ein neues Farbkonzept für das ganze Haus: Wir decken ab, bereiten den Untergrund vor und streichen sauber bis in die Ecken. Auf Wunsch beraten wir Sie bei Farbtönen und Mustern.",
    "#1E4E8C",
    "#F1F1ED",
  ),
  make(
    "lackierarbeiten",
    "Lackierarbeiten",
    "Holz und Metall schützen und ihnen wieder Glanz geben.",
    "Lack schützt Oberflächen vor Abnutzung und Witterung und lässt sie wieder wie neu aussehen. Wir schleifen an, grundieren und lackieren in mehreren Schichten, damit das Ergebnis lange hält.",
    "#6B2D2B",
    "#F1F1ED",
  ),
  make(
    "gipserarbeiten",
    "Gipserarbeiten",
    "Risse ausbessern, Wände und Decken verputzen und glätten.",
    "Wir schließen Risse und Löcher, verputzen Wände und Decken und spachteln sie glatt, sodass sie bereit für Farbe oder Tapete sind. Für Neubau, Renovierung und Sanierung.",
    "#DAD7CD",
    "#1B1D1F",
  ),
  make(
    "fassadenarbeiten",
    "Fassadenarbeiten",
    "Fassaden ausbessern, verputzen und neu streichen.",
    "Die Fassade ist das Erste, was man von Ihrem Haus sieht, und sie schützt es vor Wind und Wetter. Wir bessern Schäden aus, verputzen und streichen die Außenwände, mit eigenem Gerüst und Team.",
    "#B8862F",
    "#1B1D1F",
  ),
  make(
    "trockenbau",
    "Trockenbau",
    "Trennwände, Vorsatzschalen und abgehängte Decken.",
    "Mit Trockenbau teilen wir Räume neu auf, verkleiden Installationen und ziehen Decken ab, schnell, sauber und ohne lange Trocknungszeiten. Danach spachteln und streichen wir alles aus einer Hand.",
    "#7D8285",
    "#F1F1ED",
  ),
  make(
    "bodenverlegung",
    "Bodenverlegung",
    "Neue Böden verlegen, passend zu Raum und Nutzung.",
    "Wir entfernen alte Beläge, bereiten den Untergrund vor und verlegen Ihren neuen Boden mit sauberen Abschlüssen an Wänden und Türen.",
    "#4E3B2E",
    "#F1F1ED",
  ),
];

export const hero: Photo = photos.hero;

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);

export const totalPhotos = services.reduce((n, s) => n + s.photos.length, 0);
