# Shell Fighters — sito web

Sito di **Shell Fighters**, associazione sportiva indipendente di contradaioli del Nicchio (Siena):
Boxe e Muay Thai, con corsi per principianti e avanzati. Sito statico costruito con [Astro](https://astro.build), pubblicato su GitHub Pages.

> Associazione sportiva indipendente di contradaioli del Nicchio. Non è un organo ufficiale della Nobile Contrada del Nicchio.

## Avvio in locale

Serve **Node.js 20 o superiore**.

```bash
npm install
```

```bash
npm run dev
```

Il sito è su http://localhost:4321/Shell-Fighters/ e si aggiorna da solo a ogni modifica.

## Build e anteprima

```bash
npm run build
```

```bash
npm run preview
```

Il sito pronto finisce nella cartella `dist/`.

## Pubblicazione

Ogni push sul ramo `main` avvia la GitHub Action `.github/workflows/deploy.yml`, che costruisce il sito e lo pubblica su
**https://spidermandre.github.io/Shell-Fighters/**.

Da fare **una volta sola** sul repository GitHub: *Settings → Pages → Build and deployment → Source: GitHub Actions*.

### Dominio proprio (in futuro)

1. In `astro.config.mjs` imposta `site: 'https://www.tuodominio.it'` e `base: '/'`.
2. Crea `public/CNAME` con dentro solo il dominio.
3. Aggiorna l'indirizzo della sitemap in `public/robots.txt` e `start_url`/icone in `public/manifest.webmanifest` (togli `/Shell-Fighters`).
4. Configura il DNS come indicato da GitHub Pages.

## Script di servizio

| Comando | A cosa serve |
|---|---|
| `npm run brand` | Rigenera favicon, icone e immagine Open Graph (`public/og.png`) da `src/assets/brand/logo.svg` |
| `npm run placeholder` | Rigenera le immagini segnaposto mancanti (`-- --forza` per sovrascriverle tutte) |

Entrambi richiedono Playwright con Chromium (`npx playwright install chromium`). Non servono per la build.

## Segnaposto da completare

Tutti i segnaposto sono marcati con `TODO`: per trovarli cerca `TODO` nel progetto.

| Cosa | Dove |
|---|---|
| Numero WhatsApp (solo cifre, es. `393331234567`) e numero leggibile | `src/config/site.ts` → `whatsapp`, `telefonoLeggibile` |
| Email | `src/config/site.ts` → `email` |
| Indirizzo e coordinate della palestra (mappa) | `src/config/site.ts` → `palestra` |
| Codice fiscale, sede legale, titolare del trattamento | `src/config/site.ts` → `legale` |
| Denominazione esatta (es. A.S.D.) | `src/config/site.ts` → `ragioneSociale` |
| Profili Instagram, Facebook, TikTok | `src/config/site.ts` → `social` |
| Età minima (ora 16) | `src/config/site.ts` → `etaMinima` |
| Orari reali | `src/data/orari.json` |
| Foto vere (discipline, chi siamo, eventi) | `src/assets/foto/` + testi `alt` in `src/data/discipline.ts` e negli articoli |
| Foto della galleria | `src/assets/foto/galleria/` + `src/data/galleria.json` |
| 3 articoli di esempio | `src/content/eventi/*.md` (sostituire o cancellare) |
| Logo definitivo | `src/assets/brand/logo.svg`, poi `npm run brand` |
| Informativa privacy (da far verificare) | `src/pages/privacy.astro` |
| Crediti delle foto | `CREDITS.md` |

## Struttura

Vedi [`CLAUDE.md`](./CLAUDE.md) per la mappa completa del progetto, le regole di stile e le istruzioni passo passo.
