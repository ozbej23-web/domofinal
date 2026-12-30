// Obdelava fotografij: poravnava tonov, blago razšumljanje, ostrenje, enoten topel ton, pametni izrezi, WebP + JPG.
// Izvirniki (images/original, images/stock) ostanejo nedotaknjeni. Zagon: npm run images  (--force za vse znova)
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT = 'images/processed';
const RATIO = { '16x9': 16 / 9, '4x3': 4 / 3, '1x1': 1 };
const force = process.argv.includes('--force');
// Stock: samo izrezi, ki jih stran uporablja. Vse ostalo dobi 4x3.
const STOCK = { 'krovca-kritina': ['16x9', '4x3'], 'mesto-strehe': ['16x9'], 'ostresje-skelet': ['4x3'], 'pergola-tramovi': ['4x3'], 'opecna-streha': ['1x1'], 'ostresje-notranjost': ['1x1'], 'panelna-fasada-2': ['1x1'], 'strehe-frcade': ['1x1'] };
const exists = (p) => fs.stat(p).then(() => true, () => false);

export async function grade(input, client) {
  let s = sharp(input).rotate();
  if (client) s = s.median(3); // blago razšumljanje samo za starejše fotografije strank
  s = s.normalise({ lower: client ? 1 : 0.5, upper: client ? 99 : 99.5 });
  const buf = await s.toBuffer();
  return sharp(buf)
    .modulate({ saturation: 0.84, brightness: 1.01 })
    .recomb([[1.03, 0.02, 0], [0.01, 0.99, 0.01], [0, 0.04, 0.92]]) // topel ton: nekaj več rdeče, manj modre
    .sharpen({ sigma: client ? 1 : 0.6 })
    .toBuffer();
}

async function one(file, client) {
  const name = path.parse(file).name;
  const crops = client ? Object.keys(RATIO) : STOCK[name] || ['4x3'];
  const last = `${OUT}/${name}-${crops.at(-1)}-480.webp`;
  if (!force && (await exists(last)) && (await fs.stat(last)).mtimeMs > (await fs.stat(file)).mtimeMs) return;
  const g = await grade(file, client);
  for (const c of crops) {
    const sizes = c === '16x9' ? [1920, 1280, 800, 480] : [1280, 800, 480];
    for (const w of sizes) {
      const r = sharp(g).resize(w, Math.round(w / RATIO[c]), { fit: 'cover', position: sharp.strategy.attention });
      await r.clone().jpeg({ quality: 76, mozjpeg: true }).toFile(`${OUT}/${name}-${c}-${w}.jpg`);
      await r.clone().webp({ quality: 72 }).toFile(`${OUT}/${name}-${c}-${w}.webp`);
    }
  }
  console.log('✓', name);
}

const list = async (d) => (await fs.readdir(d).catch(() => [])).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).map((f) => path.join(d, f));
await fs.mkdir(OUT, { recursive: true });
const jobs = [...(await list('images/original')).map((f) => [f, true]), ...(await list('images/stock')).map((f) => [f, false])];
await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < jobs.length; i += 3) await one(...jobs[i]); }));
