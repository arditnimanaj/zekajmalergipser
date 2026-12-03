// Converts the original project photos in assets/originals into web-sized
// WebP files under public/img and writes src/data/photos.json with their sizes.
// Run with `npm run images` whenever photos are added or removed.
import { readdir, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const originals = path.join(root, "assets/originals");
const outDir = path.join(root, "public/img");

// Original folder name -> service slug used in URLs.
const folders = {
  Maler: "malerarbeiten",
  Lackierarbeit: "lackierarbeiten",
  Gipserarbeit: "gipserarbeiten",
  Fassaden: "fassadenarbeiten",
  Trockenbau: "trockenbau",
  Bodenleger: "bodenverlegung",
};

const SIZES = { sm: 720, lg: 1440 };

const num = (name) => Number(name.match(/\((\d+)\)/)?.[1] ?? 0);

async function convert(input, outBase) {
  const meta = await sharp(input).rotate().metadata();
  // .rotate() honours EXIF orientation, so swap the sizes for rotated photos.
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;
  for (const [suffix, max] of Object.entries(SIZES)) {
    await sharp(input)
      .rotate()
      .resize({ width: Math.min(max, width), withoutEnlargement: true })
      .webp({ quality: suffix === "sm" ? 70 : 66, effort: 5 })
      .toFile(`${outBase}-${suffix}.webp`);
  }
  return { width, height };
}

await rm(outDir, { recursive: true, force: true });
const manifest = {};

for (const [folder, slug] of Object.entries(folders)) {
  const dir = path.join(originals, "Portfolio", folder);
  const files = (await readdir(dir))
    .filter((f) => /\.jpe?g$/i.test(f))
    .sort((a, b) => num(a) - num(b));
  await mkdir(path.join(outDir, slug), { recursive: true });
  manifest[slug] = [];
  for (const [i, file] of files.entries()) {
    const base = String(i + 1).padStart(3, "0");
    const size = await convert(path.join(dir, file), path.join(outDir, slug, base));
    manifest[slug].push({ src: `/img/${slug}/${base}`, ...size });
  }
  console.log(`${slug}: ${files.length} photos`);
}

// Cover images for each service, plus the hero photo.
await mkdir(path.join(outDir, "covers"), { recursive: true });
const covers = {
  malerarbeiten: "Malerarbeiten.jpg",
  lackierarbeiten: "Lackierarbeiten.jpg",
  gipserarbeiten: "Gipserarbeiten.jpg",
  fassadenarbeiten: "Fassadenarbeiten.jpg",
  trockenbau: "Trockenbau.jpg",
  bodenverlegung: "Bodenverlegung.jpg",
};
manifest.covers = {};
for (const [slug, file] of Object.entries(covers)) {
  const size = await convert(
    path.join(originals, "services", file),
    path.join(outDir, "covers", slug),
  );
  manifest.covers[slug] = { src: `/img/covers/${slug}`, ...size };
}
manifest.hero = {
  src: "/img/hero",
  ...(await convert(path.join(originals, "hero.jpg"), path.join(outDir, "hero"))),
};

await mkdir(path.join(root, "src/data"), { recursive: true });
await writeFile(
  path.join(root, "src/data/photos.json"),
  JSON.stringify(manifest, null, 1) + "\n",
);
console.log("done");
