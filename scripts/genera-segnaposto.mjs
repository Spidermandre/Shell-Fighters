/**
 * Genera le immagini SEGNAPOSTO (duotone blu/oro con pattern) in src/assets/foto/.
 * Servono finché non ci sono foto vere: per sostituirle basta sovrascrivere i file
 * con foto reali (stesso nome) — vedi CLAUDE.md.
 *
 * Uso:  npm run placeholder
 * Richiede Playwright con Chromium (npx playwright install chromium).
 * ATTENZIONE: sovrascrive i file esistenti con lo stesso nome.
 */
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (p) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'node_modules', p)).toString('base64');
const out = path.join(root, 'src/assets/foto');
const forza = process.argv.includes('--forza');

const IMMAGINI = [
  // file, larghezza, altezza, parola gigante, didascalia, x faro (%), angolo, accento
  ['disciplina-mma.jpg', 1600, 1100, 'MMA', 'Tappeto e gabbia', 30, -7, '#C8102E'],
  ['disciplina-kickboxing.jpg', 1600, 1100, 'KICK', 'Calcio al sacco', 70, 6, '#F2C230'],
  ['disciplina-muay-thai.jpg', 1600, 1100, 'MUAY', 'Lavoro ai pao', 40, -4, '#C8102E'],
  ['disciplina-boxe.jpg', 1600, 1100, 'BOXE', 'Guantoni sotto le luci', 60, 5, '#F2C230'],
  ['chi-siamo.jpg', 1200, 1500, 'NICCHIO', 'Il gruppo in palestra', 50, -90, '#F2C230'],
  ['evento-open-day.jpg', 1600, 900, 'OPEN', 'Porte aperte', 25, -5, '#F2C230'],
  ['evento-stage.jpg', 1600, 900, 'STAGE', 'Stage tecnico', 75, 4, '#C8102E'],
  ['evento-gala.jpg', 1600, 900, 'GALA', 'Serata di gala', 50, -3, '#C8102E'],
  ['galleria/galleria-01.jpg', 1200, 1500, 'GUARDIA', 'Guardia alta', 45, -8, '#F2C230'],
  ['galleria/galleria-02.jpg', 1600, 1067, 'SACCO', 'Lavoro al sacco', 65, 5, '#C8102E'],
  ['galleria/galleria-03.jpg', 1600, 1067, 'RING', 'Il ring vuoto', 50, -2, '#F2C230'],
  ['galleria/galleria-04.jpg', 1200, 1500, 'PAO', 'Pao e tibie', 35, 7, '#C8102E'],
  ['galleria/galleria-05.jpg', 1600, 1067, 'CORDA', 'Salto della corda', 70, -6, '#F2C230'],
  ['galleria/galleria-06.jpg', 1600, 1067, 'CLINCH', 'Clinch', 30, 4, '#C8102E'],
  ['galleria/galleria-07.jpg', 1200, 1500, 'GUANTI', 'Guantoni appesi', 55, -5, '#F2C230'],
  ['galleria/galleria-08.jpg', 1600, 1067, 'SPARRING', 'Sparring tecnico', 40, 3, '#C8102E'],
  ['galleria/galleria-09.jpg', 1600, 1067, 'TEAM', 'La squadra', 60, -4, '#F2C230'],
  ['galleria/galleria-10.jpg', 1200, 1500, 'BENDE', 'Bende alle mani', 50, 6, '#C8102E'],
  ['galleria/galleria-11.jpg', 1600, 1067, 'GONG', 'Fine round', 25, -7, '#F2C230'],
  ['galleria/galleria-12.jpg', 1600, 1067, 'SIENA', 'Siena al tramonto', 75, 2, '#C8102E'],
];

const html = ([, w, h, parola, didascalia, x, ang, acc]) => { const c = Math.max(-8, Math.min(8, ang)); return `<!doctype html><html><head><style>
@font-face{font-family:Anton;src:url(${font('@fontsource/anton/files/anton-latin-400-normal.woff2')})}
@font-face{font-family:Archivo;src:url(${font('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#040c1f;font-family:Archivo}
.faro{position:absolute;inset:0;background:radial-gradient(ellipse 55% 85% at ${x}% -10%,#3d6fd1 0%,#0B3A8C 32%,#071A3D 62%,#03081a 100%)}
.cono{position:absolute;inset:0;background:conic-gradient(from 165deg at ${x}% -5%,transparent 0deg,rgba(242,194,48,.10) 12deg,transparent 30deg);mix-blend-mode:screen}
.retino{position:absolute;inset:0;background-image:radial-gradient(rgba(245,240,230,.16) 1.3px,transparent 1.6px);background-size:12px 12px;
  -webkit-mask-image:linear-gradient(${c + 120}deg,transparent 35%,#000 100%)}
.parola{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%) rotate(${Math.abs(ang) > 45 ? -90 : ang}deg);
  font-family:Anton;font-size:${Math.min(w, h) * (parola.length > 6 ? 0.42 : 0.62)}px;line-height:.8;white-space:nowrap;letter-spacing:.01em;
  color:transparent;-webkit-text-stroke:3px rgba(245,240,230,.22)}
.parola b{position:absolute;inset:0;color:rgba(11,58,140,.35);-webkit-text-stroke:0;transform:translate(18px,18px);z-index:-1;font-weight:400}
svg.corde{position:absolute;left:0;bottom:0;width:100%;height:46%}
.etichetta{position:absolute;left:5%;bottom:6%;color:#F5F0E6;text-transform:uppercase;letter-spacing:.22em;font-size:${Math.round(w / 70)}px;font-weight:700;display:flex;gap:.8em;align-items:center}
.etichetta i{display:block;width:3em;height:.25em;background:${acc}}
.etichetta span{opacity:.6;font-weight:500}
.grana{position:absolute;inset:0;opacity:.35;mix-blend-mode:overlay}
.vignetta{position:absolute;inset:0;box-shadow:inset 0 0 ${w / 6}px rgba(0,0,0,.75)}
</style></head><body>
<div class="faro"></div><div class="cono"></div><div class="retino"></div>
<div class="parola">${parola}<b>${parola}</b></div>
<svg class="corde" viewBox="0 0 100 46" preserveAspectRatio="none">
  <line x1="-5" y1="${12 + c / 3}" x2="105" y2="${8 - c / 3}" stroke="#C8102E" stroke-width=".9" opacity=".75"/>
  <line x1="-5" y1="${24 + c / 3}" x2="105" y2="${20 - c / 3}" stroke="#F5F0E6" stroke-width=".9" opacity=".55"/>
  <line x1="-5" y1="${36 + c / 3}" x2="105" y2="${32 - c / 3}" stroke="#0B3A8C" stroke-width="1.1" opacity=".9"/>
</svg>
<svg class="grana" width="100%" height="100%"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
<div class="vignetta"></div>
<div class="etichetta"><i></i>${didascalia}<span>· foto segnaposto</span></div>
</body></html>`; };

const browser = await chromium.launch();
const page = await browser.newPage();
for (const img of IMMAGINI) {
  const dest = path.join(out, img[0]);
  if (existsSync(dest) && !forza) { console.log('salto (esiste già):', img[0]); continue; }
  mkdirSync(path.dirname(dest), { recursive: true });
  await page.setViewportSize({ width: img[1], height: img[2] });
  await page.setContent(html(img), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  writeFileSync(dest, await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  console.log('creato', img[0]);
}
await browser.close();
