// Small copies of the city photos for the Case Studies list (480px wide WebP).
// Run after adding a photo: node scripts/make-thumbs.mjs
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const src = 'public/images/cities';
const out = path.join(src, 'thumbs');
await mkdir(out, { recursive: true });
for (const f of await readdir(src)) {
  if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
  const dest = path.join(out, f.replace(/\.\w+$/, '.webp'));
  const s = await stat(path.join(src, f));
  const d = await stat(dest).catch(() => null);
  if (d && d.mtimeMs >= s.mtimeMs) continue;
  await sharp(path.join(src, f)).resize({ width: 480, height: 320, fit: 'cover' }).webp({ quality: 70 }).toFile(dest);
  console.log('thumb', dest);
}
