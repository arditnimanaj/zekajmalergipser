// Builds 1200x630 JPG share images (Open Graph / Twitter) for every page:
// a project photo with the Zekaj logo on a limewash panel in the corner.
// JPG, not WebP, because some platforms (older WhatsApp, LinkedIn) skip WebP.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "assets/originals");
const out = path.join(root, "public/og");
await mkdir(out, { recursive: true });

const pages = {
  home: "hero.jpg",
  leistungen: "services/Fassadenarbeiten.jpg",
  galerie: "Portfolio/Fassaden/Fassaden (4).jpg",
  "ueber-uns": "Portfolio/Gipserarbeit/Gipser (3).jpg",
  kontakt: "hero.jpg",
  malerarbeiten: "services/Malerarbeiten.jpg",
  lackierarbeiten: "services/Lackierarbeiten.jpg",
  gipserarbeiten: "services/Gipserarbeiten.jpg",
  fassadenarbeiten: "services/Fassadenarbeiten.jpg",
  trockenbau: "services/Trockenbau.jpg",
  bodenverlegung: "services/Bodenverlegung.jpg",
};

const logo = await sharp(path.join(src, "logo.png"))
  .extract({ left: 12, top: 8, width: 1488, height: 420 })
  .resize({ width: 360 })
  .png()
  .toBuffer();
const logoMeta = await sharp(logo).metadata();
const panel = await sharp({
  create: {
    width: logoMeta.width + 64,
    height: logoMeta.height + 44,
    channels: 4,
    background: "#f1f1ed",
  },
})
  .composite([{ input: logo, top: 22, left: 32 }])
  .png()
  .toBuffer();

for (const [name, file] of Object.entries(pages)) {
  await sharp(path.join(src, file))
    .rotate()
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .composite([{ input: panel, left: 0, top: 630 - (logoMeta.height + 44) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(out, `${name}.jpg`));
}
console.log(`og images: ${Object.keys(pages).length}`);
