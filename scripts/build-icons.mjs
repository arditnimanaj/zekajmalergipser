// Builds the app icons from the roof mark on the left of the logo.
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const logo = path.join(root, "assets/originals/logo.png");
const meta = await sharp(logo).metadata();
// The roof mark is the left ~57% of the wordmark.
// sharp trims before it extracts, so crop first and trim in a second pass.
const cropped = await sharp(logo)
  .extract({ left: 12, top: 8, width: Math.round(meta.width * 0.57) - 12, height: meta.height - 8 })
  .toBuffer();
const mark = await sharp(cropped).trim().toBuffer();

async function icon(size, file, pad) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(mark).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#f1f1ed" } })
    .composite([{ input: m, gravity: "center" }])
    .png()
    .toFile(path.join(root, file));
}
await icon(512, "src/app/icon.png", 0.14);
await icon(180, "src/app/apple-icon.png", 0.16);
await icon(192, "public/icon-192.png", 0.14);
console.log("icons done");

// favicon.ico: an ICO container holding a 48px PNG (supported by all current browsers).
const { writeFile } = await import("node:fs/promises");
const inner = await sharp(mark).resize({ width: 40, height: 40, fit: "inside" }).toBuffer();
const png = await sharp({ create: { width: 48, height: 48, channels: 4, background: "#f1f1ed" } })
  .composite([{ input: inner, gravity: "center" }])
  .png()
  .toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(48, 6); // width
header.writeUInt8(48, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14); // image size
header.writeUInt32LE(22, 18); // image offset
await writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, png]));
console.log("favicon done");
