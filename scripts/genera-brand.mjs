/**
 * Genera favicon, icone e immagine Open Graph a partire da src/assets/brand/logo.svg.
 * Da eseguire ogni volta che cambi il logo:   npm run brand
 * Richiede Playwright con Chromium per l'immagine OG (npx playwright install chromium).
 *
 * Output in public/: favicon.svg, favicon-32.png, apple-touch-icon.png,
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

const logo = readFileSync(path.join(root, 'src/assets/brand/logo.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim();
const icona = logo
  .replace(/viewBox="[^"]*"/, 'viewBox="0 0 100 100"')
  .replace(/<g class="sf-scritta"[\s\S]*?<\/g>/, '')
  .replace(/ pathLength="1"/g, '');

// favicon.svg: icona su fondo blu notte arrotondato (leggibile su schede chiare e scure)
const conFondo = (pad = 8) =>
  icona
    .replace('viewBox="0 0 100 100"', `viewBox="${-pad} ${-pad} ${100 + 2 * pad} ${100 + 2 * pad}"`)
    .replace(/(<svg[^>]*>)/, `$1<rect x="${-pad}" y="${-pad}" width="${100 + 2 * pad}" height="${100 + 2 * pad}" rx="${(100 + 2 * pad) * 0.2}" fill="#071a3d"/>`);

writeFileSync(pub('favicon.svg'), conFondo(6));
const png = async (svg, size, file) => writeFileSync(pub(file), await sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer());
await png(conFondo(6), 32, 'favicon-32.png');
await png(conFondo(16).replace(/rx="[^"]*"/, 'rx="0"'), 180, 'apple-touch-icon.png');
await png(conFondo(16), 192, 'icon-192.png');
await png(conFondo(16), 512, 'icon-512.png');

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
.icona{position:absolute;right:70px;top:90px;width:400px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.5))}
.testo{position:absolute;left:80px;top:110px}
.occ{font-size:20px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#f2c230;display:flex;gap:14px;align-items:center}
.occ i{width:44px;height:4px;background:#c8102e;display:block}
h1{font-family:Anton;font-weight:400;font-size:168px;line-height:.86;text-transform:uppercase;margin-top:22px}
h1 span{display:block;color:transparent;-webkit-text-stroke:4px #f2c230}
p{font-family:Cormorant;font-style:italic;font-size:44px;margin-top:26px}
.corde{position:absolute;left:0;right:0;bottom:34px;display:grid;gap:7px}
.corde b{height:4px}.corde b:nth-child(1){background:#c8102e}.corde b:nth-child(2){background:#f5f0e6;opacity:.85}.corde b:nth-child(3){background:#174ba6}
</style></head><body><div class="fasce"></div><div class="icona">${icona}</div>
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
