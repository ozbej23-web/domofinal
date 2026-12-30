// Zagon: npm run content
// Sestavi index.html, robots.txt in sitemap.xml iz src/ + site.config.json + reviews.txt + images/original.
import fs from 'node:fs';
import path from 'node:path';
const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const P = 'images/processed/';

const pic = (name, crop, sizes, alt, cls = '', eager = false) => {
  const [a, b] = crop.split('x').map(Number);
  const ws = crop === '16x9' ? [480, 800, 1280, 1920] : [480, 800, 1280];
  if (!fs.existsSync(`${P}${name}-${crop}-480.webp`)) return `<div class="grid h-full min-h-48 place-items-center bg-stone p-6 text-center font-semibold text-muted">FOTO: ${esc(alt)}</div>`;
  const set = (e) => ws.map((w) => `${P}${name}-${crop}-${w}.${e} ${w}w`).join(', ');
  return `<picture><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${P}${name}-${crop}-800.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="800" height="${Math.round((800 * b) / a)}" alt="${esc(alt)}" class="${cls}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
};

// ── Galerija: če so v images/original fotografije stranke, se pokažejo SAMO te ──
const CATS = { ostresje: 'Ostrešja', kritina: 'Kritine', ravna: 'Ravne strehe', nadstresek: 'Nadstreški', fasada: 'Fasade' };
const orig = fs.existsSync('images/original') ? fs.readdirSync('images/original').filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).map((f) => path.parse(f).name) : [];
const real = orig.filter((n) => CATS[n.split('-')[0]]);
const STOCK = [
  ['ostresje-spirovci', '4x3', 'ostresje', 'Leseni špirovci novega ostrešja'], ['opecna-streha', '1x1', 'kritina', 'Opečna kritina'],
  ['pergola-lok', '4x3', 'nadstresek', 'Lesena pergola na vrtu'], ['ravna-streha-2', '4x3', 'ravna', 'Hiša z ravno streho'],
  ['ostresje-notranjost', '1x1', 'ostresje', 'Leseno ostrešje od znotraj'], ['glinena-streha', '4x3', 'kritina', 'Streha z rdečo glineno kritino'],
  ['panelna-fasada-2', '1x1', 'fasada', 'Fasada iz kovinskih panelov'], ['mansarda-tramovi', '4x3', 'ostresje', 'Vidno ostrešje v mansardi'],
  ['zelena-streha-2', '4x3', 'ravna', 'Zazelenjena streha'], ['strehe-frcade', '1x1', 'kritina', 'Opečna streha s frčadami'],
  ['pergola-vrt', '4x3', 'nadstresek', 'Pergola med zasaditvijo'],
];
const isReal = real.length > 0;
const gal = isReal ? real.map((n, i) => [n, i % 3 === 1 ? '1x1' : '4x3', n.split('-')[0], CATS[n.split('-')[0]]]) : STOCK;
const used = Object.keys(CATS).filter((c) => gal.some((g) => g[2] === c));
const chip = (f, t, on) => `<button type="button" class="chip" data-f="${f}" aria-pressed="${on}">${t}</button>`;
const gallery = `<div class="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter galerije">${chip('vse', 'Vse', true)}${used.map((c) => chip(c, CATS[c], false)).join('')}</div>
<div class="columns-1 gap-5 sm:columns-2 lg:columns-3">${gal.map(([n, c, cat, cap]) => `
<button type="button" class="g-item zoom group relative mb-5 block w-full break-inside-avoid rounded-card shadow-soft" data-cat="${cat}" data-cap="${cap}${isReal ? '' : ' (simbolična fotografija)'}" data-full="${P}${n}-${c}-1280.jpg">${pic(n, c, '(min-width:1024px) 390px, (min-width:640px) 46vw, 92vw', cap)}<span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-deep/90 to-transparent px-4 pb-3 pt-14 text-left font-semibold leading-snug text-white">${cap}${isReal ? '' : '<span class="block text-sm font-normal">Simbolična fotografija</span>'}</span></button>`).join('')}</div>`;
const galleryNote = isReal ? 'Izbor naših izvedenih del.' : 'Fotografije so simbolične in prikazujejo vrste del, ki jih izvajamo. Fotografije naših izvedenih projektov bomo dodali kmalu.';

// ── Prej / potem: par datotek pred-IME.jpg in po-IME.jpg v images/original ──
const pairs = orig.filter((n) => n.startsWith('pred-') && orig.includes('po-' + n.slice(5))).map((n) => n.slice(5));
const beforeAfter = pairs.length ? `<h3 class="mb-5 mt-14 text-3xl">Prej in potem</h3><div class="grid gap-6 md:grid-cols-2">${pairs.map((n) => `<div class="ba relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">${pic('po-' + n, '4x3', '(min-width:768px) 48vw, 92vw', 'Streha po prenovi', 'absolute inset-0 h-full w-full object-cover')}<div class="top absolute inset-0">${pic('pred-' + n, '4x3', '(min-width:768px) 48vw, 92vw', 'Streha pred prenovo', 'absolute inset-0 h-full w-full object-cover')}</div><span class="absolute left-3 top-3 rounded bg-slate px-3 py-1 font-semibold text-white">Prej</span><span class="absolute right-3 top-3 rounded bg-copper-dark px-3 py-1 font-semibold text-white">Potem</span><input type="range" min="0" max="100" value="50" aria-label="Primerjava prej in potem" class="absolute inset-0 z-10 h-full w-full opacity-0"><span class="bar pointer-events-none absolute inset-y-0 -ml-0.5 w-1 bg-white"><span class="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xl font-bold text-slate shadow-lift">↔</span></span></div>`).join('')}</div>` : '';

// ── Mnenja: dobesedno iz reviews.txt ──
const raw = fs.readFileSync('reviews.txt', 'utf8').split(/\r?\n/).filter((l) => !l.startsWith('#')).join('\n');
const get = (b, k) => (b.match(new RegExp(`^${k}:\\s*([\\s\\S]*?)(?=\\n[A-Z]+:|$(?![\\s\\S]))`, 'm')) || [])[1]?.trim();
const revs = raw.split(/^---\s*$/m).map((b) => ({ ime: get(b, 'IME'), z: +get(b, 'ZVEZDICE'), vir: get(b, 'VIR'), t: get(b, 'BESEDILO') })).filter((r) => r.ime && r.t && r.z);
const rUrl = cfg.reviewsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('DOMOFINAL Pepelno 1 Šmartno v Rožni dolini');
const stars = (n) => `<span role="img" aria-label="Ocena ${n} od 5" class="text-xl tracking-widest text-copper">${'★'.repeat(n)}<span class="text-stone">${'★'.repeat(5 - n)}</span></span>`;
const head = raw.split(/^---\s*$/m)[0];
const reviews = revs.length
  ? `<div class="mb-10 flex flex-wrap items-end justify-between gap-6"><div><h2>Mnenja strank</h2>${get(head, 'OCENA') ? `<p class="mt-3 text-lg"><strong class="font-heading text-3xl">${esc(get(head, 'OCENA'))}</strong> od 5${get(head, 'STEVILO') ? `, število ocen: ${esc(get(head, 'STEVILO'))}` : ''}</p>` : ''}</div><a class="btn-line" href="${rUrl}" target="_blank" rel="noopener">Preberite vse ocene</a></div><div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">${revs.map((r) => `<figure class="card p-7">${stars(r.z)}<blockquote class="mt-3">${esc(r.t)}</blockquote><figcaption class="mt-5 font-semibold">${esc(r.ime)}${r.vir ? `<span class="block font-normal text-muted">${esc(r.vir)}</span>` : ''}</figcaption></figure>`).join('')}</div>`
  : `<div class="flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between"><div class="max-w-2xl"><h2>Smo delali pri vas?</h2><p class="mt-4 text-lg text-muted">Vaša izkušnja pomaga drugim lastnikom hiš pri odločitvi. Veseli bomo vaše iskrene ocene.</p></div><a class="btn-main shrink-0" href="${rUrl}" target="_blank" rel="noopener">Ocenite nas na Googlu</a></div>`;

// ── Telefon ──
let d = cfg.phone.replace(/[^\d+]/g, '');
if (d.startsWith('00')) d = '+' + d.slice(2); else if (d.startsWith('0')) d = '+386' + d.slice(1);
const phone = cfg.phone || '0XX XXX XXX';
const telAttr = d ? `href="tel:${d}"` : 'href="#kontakt" data-placeholder="PHONE"';

const AZ = 'CONFIRM ASBESTOS PERMIT BEFORE PUBLISHING';
const services = ['Izdelava ostrešja', 'Tesarstvo', 'Prenova strehe', 'Krovstvo', 'Kleparstvo', 'Ravne strehe', 'Zelene strehe', 'Panelne fasade', 'Vgradnja strešnih oken Velux', 'Leseni nadstreški in pergole', ...(cfg.asbestosPermitConfirmed ? ['Odstranjevanje azbestne kritine'] : [])];
const ld = { '@context': 'https://schema.org', '@type': 'RoofingContractor', name: 'DOMOFINAL', legalName: 'DOMOFINAL, kleparstvo, krovstvo in druge storitve, d.o.o.', url: cfg.url, image: cfg.url + 'assets/img/og-image.jpg', ...(d && { telephone: d }), email: 'domofinal@t-1.si', vatID: 'SI34820779', address: { '@type': 'PostalAddress', streetAddress: 'Pepelno 1', postalCode: '3201', addressLocality: 'Šmartno v Rožni dolini', addressCountry: 'SI' }, areaServed: ['Šmartno v Rožni dolini', 'Celje', 'Žalec', 'Vojnik', 'Štore', 'Šentjur', 'Laško', 'Velenje', 'Slovenske Konjice', 'Ljubljana', 'Maribor'].map((name) => ({ '@type': 'City', name })), hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Storitve', itemListElement: services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) } };

let h = fs.readFileSync('src/index.template.html', 'utf8')
  .replace(/\{\{#azbest\}\}([\s\S]*?)\{\{\/azbest\}\}/g, (_, b) => (cfg.asbestosPermitConfirmed ? `<!-- ${AZ} -->${b}<!-- /${AZ} -->` : `<!-- ${AZ}\n${b}\n-->`))
  .replace(/\{\{#leta\}\}([\s\S]*?)\{\{\/leta\}\}/g, (_, b) => (cfg.years ? b.replace('{{years}}', esc(cfg.years)) : ''))
  .replace(/\{\{pic ([^}]+)\}\}/g, (_, a) => { const [n, c, s, alt, cls, e] = a.split('|').map((x) => x.trim()); return pic(n, c, s, alt, cls, e === 'eager'); });
const photoNote = isReal ? 'Fotografije zunaj galerije so simbolične.' : 'Fotografije na strani so simbolične.';
const map = { gallery, photoNote, galleryNote, beforeAfter, reviews, phone, telAttr, url: cfg.url, formEndpoint: esc(cfg.formEndpoint), jsonld: JSON.stringify(ld), robots: cfg.visibleToGoogle ? 'index, follow' : 'noindex, nofollow', year: String(new Date().getFullYear()) };
h = h.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in map)) throw new Error('Neznana oznaka ' + m); return map[k]; });
fs.writeFileSync('index.html', h);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.url}sitemap.xml\n`);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${cfg.url}</loc></url>\n</urlset>\n`);
console.log(`index.html: galerija ${gal.length} (${isReal ? 'prave' : 'simbolične'}), pari prej/potem ${pairs.length}, mnenja ${revs.length}`);
