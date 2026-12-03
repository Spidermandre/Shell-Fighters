/**
 * Genera favicon, icone e immagine Open Graph a partire da src/assets/brand/logo.webp
 * (logo ufficiale dell'associazione, PNG/WebP con sfondo trasparente).
 * Da eseguire ogni volta che cambi il logo:   npm run brand
 * Richiede Playwright con Chromium per l'immagine OG.
 *
 * Output in public/: favicon-32.png, favicon-48.png, apple-touch-icon.png,
 * icon-192.png, icon-512.png, og.png
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);

// Logo ritagliato sui bordi trasparenti
const logo = await sharp(path.join(root, 'src/assets/brand/logo.webp')).trim().png().toBuffer();
const TRASPARENTE = { r: 0, g: 0, b: 0, alpha: 0 };
const BLU_NOTTE = { r: 7, g: 26, b: 61, alpha: 1 };

/** Logo centrato in un quadrato `size`, con margine `pad` (frazione) e fondo opzionale. */
const icona = async (size, pad, sfondo, file) => {
  const lato = Math.round(size * (1 - 2 * pad));
  const dentro = await sharp(logo).resize(lato, lato, { fit: 'contain', background: TRASPARENTE }).png().toBuffer();
  const out = await sharp({ create: { width: size, height: size, channels: 4, background: sfondo } })
    .composite([{ input: dentro, gravity: 'center' }])
    .png()
    .toBuffer();
  if (file) writeFileSync(pub(file), out);
  return out;
};

await icona(32, 0, TRASPARENTE, 'favicon-32.png');
await icona(48, 0, TRASPARENTE, 'favicon-48.png');
await icona(180, 0.08, BLU_NOTTE, 'apple-touch-icon.png');
await icona(192, 0.1, BLU_NOTTE, 'icon-192.png');
await icona(512, 0.1, BLU_NOTTE, 'icon-512.png');
const logoOg = (await icona(800, 0, TRASPARENTE)).toString('base64');

// Immagine Open Graph 1200x630
const b64 = (p) => readFileSync(path.join(root, 'node_modules', p)).toString('base64');
const html = `<!doctype html><html><head><style>
@font-face{font-family:Anton;src:url(data:font/woff2;base64,${b64('@fontsource/anton/files/anton-latin-400-normal.woff2')})}
@font-face{font-family:Cormorant;font-style:italic;src:url(data:font/woff2;base64,${b64('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2')})}
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${b64('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#f5f0e6;font-family:Archivo;
 background:radial-gradient(ellipse 50% 80% at 78% 10%,#174ba6,transparent 70%),radial-gradient(ellipse 50% 60% at 0% 110%,rgba(200,16,46,.35),transparent 70%),#071a3d}
.fasce{position:absolute;right:-120px;top:-60px;width:520px;height:800px;transform:rotate(14deg);opacity:.08;
 background:repeating-linear-gradient(-45deg,#f2c230 0 30px,#0b3a8c 30px 60px,#c8102e 60px 90px,#0b3a8c 90px 120px)}
.icona{position:absolute;right:60px;top:65px;width:470px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.5))}
.testo{position:absolute;left:80px;top:110px}
.occ{font-size:20px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#f2c230;display:flex;gap:14px;align-items:center}
.occ i{width:44px;height:4px;background:#c8102e;display:block}
h1{font-family:Anton;font-weight:400;font-size:168px;line-height:.86;text-transform:uppercase;margin-top:22px}
h1 span{display:block;color:transparent;-webkit-text-stroke:4px #f2c230}
p{font-family:Cormorant;font-style:italic;font-size:44px;margin-top:26px}
.corde{position:absolute;left:0;right:0;bottom:34px;display:grid;gap:7px}
.corde b{height:4px}.corde b:nth-child(1){background:#c8102e}.corde b:nth-child(2){background:#f5f0e6;opacity:.85}.corde b:nth-child(3){background:#174ba6}
</style></head><body><div class="fasce"></div><img class="icona" src="data:image/png;base64,${logoOg}" alt="">
<div class="testo"><div class="occ"><span>Siena</span><i></i><span>Contradaioli del Nicchio</span></div>
<h1>Shell<span>Fighters</span></h1><p>Nati nel Nicchio. Forgiati sul tappeto.</p></div>
<div class="corde"><b></b><b></b><b></b></div></body></html>`;

const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
writeFileSync(pub('og.png'), await sharp(await page.screenshot()).png({ quality: 90, palette: false }).toBuffer());
await browser.close();
console.log('Brand generato in public/');
