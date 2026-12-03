// Contact details and key numbers. Kept free of the photo manifest so client
// components (header, menu) can import it without shipping 378 photo entries.
export const site = {
  name: "Zekaj Maler & Gipser",
  owner: "Lundrim Zekaj",
  url: "https://zekajmalergipser.de",
  street: "Panoramastraße 48",
  city: "72654 Neckartenzlingen",
  phones: [
    { label: "+49 162 4319768", href: "tel:+491624319768" },
    { label: "+49 177 9174910", href: "tel:+491779174910" },
  ],
  email: "luki078@hotmail.com",
  whatsapp: "https://wa.me/491624319768",
  facebook: "https://www.facebook.com/profile.php?id=61558969792060",
  instagram: "https://www.instagram.com/zekaj_maler_gipser/",
  maps: "https://www.google.com/maps/place/Zekaj+%E2%80%93+Maler+%26+Gipser/@48.590578,9.2431441,17z",
  mapsEmbed:
    "https://maps.google.com/maps?hl=de&q=Panoramastra%C3%9Fe%2048,%2072654%20Neckartenzlingen&z=15&output=embed",
  years: 15,
  projects: 200,
  team: 10,
};

export type Photo = { src: string; width: number; height: number };
