// Convertit les photos de images-originales/ en WebP dans public/images/.
// Usage : npm run images
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "images-originales";
const OUT = "public/images";

const maxWidth = (file) =>
  /^(dessusCercueil\/|bgContact)/.test(file) ? 1600 : 1200;

for (const entry of await readdir(SRC, { recursive: true })) {
  const file = entry.split(path.sep).join("/");
  // Ignore les doublons macOS ("photo 2.jpg") et les formats non web (HEIC)
  if (!/\.(jpe?g|png)$/i.test(file) || / \d+\.\w+$/.test(file)) continue;

  const out = path.join(OUT, file.replace(/\.\w+$/, ".webp"));
  await mkdir(path.dirname(out), { recursive: true });
  // failOn "none" : tolère les en-têtes JPEG imparfaits de certains téléphones
  const { width, height, size } = await sharp(path.join(SRC, file), {
    failOn: "none",
  })
    .rotate() // applique l'orientation EXIF
    .resize({ width: maxWidth(file), withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(`${out} ${width}x${height} ${Math.round(size / 1024)} Ko`);
}
