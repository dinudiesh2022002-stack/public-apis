// Converts every JPG/PNG in public/images/ to WebP (max 1280px wide, plus a 640px "-sm" copy).
// Usage: put photos in public/images/, run `npm run images`, then point content.json at the .webp file.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { join, parse } from 'node:path';

const dir = new URL('../public/images/', import.meta.url).pathname;
for (const f of readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const { name } = parse(f);
  for (const [w, suffix] of [[1280, ''], [640, '-sm']]) {
    await sharp(join(dir, f)).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(dir, `${name}${suffix}.webp`));
  }
  console.log(`${f} -> ${name}.webp, ${name}-sm.webp`);
}
