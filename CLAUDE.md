# CLAUDE.md — Guida al progetto Shell Fighters

Sito statico (Astro 7) dell'associazione sportiva **Shell Fighters** di Siena: contradaioli della Nobile Contrada del
Nicchio che praticano **Boxe e Muay Thai**, ciascuna con due corsi: **Principianti** e **Avanzati**. Sito **solo in italiano**, pubblicato su GitHub Pages in
`/Shell-Fighters/`. Le modifiche future verranno chieste a Claude Code: questo file spiega dove mettere le mani.

## Regole d'identità (da rispettare sempre)

- L'associazione è **indipendente**: **non** è un organo ufficiale della Contrada. Non usare né imitare lo stemma
  ufficiale del Nicchio e non presentare il sito come sito della Contrada.
- La frase "Associazione sportiva indipendente di contradaioli del Nicchio" deve restare nel footer e in home
  (`SITE.indipendenza` in `src/config/site.ts`).
- **Società chiusa**: iscrizione riservata ai contradaioli del Nicchio. **Niente corsi per bambini.** Niente lezione di
  prova gratuita. **Mai pubblicare prezzi** ("Contattaci per info").
- Tono dei testi: diretto, energico, orgoglio contradaiolo; mai volgare né violento.
- Nessun cookie, nessun tracciamento, nessun servizio esterno (font in locale, mappa OpenStreetMap). Se si aggiunge un
  servizio esterno va aggiornata l'informativa privacy.

## Comandi

```bash
npm install          # dipendenze
npm run dev          # sviluppo: http://localhost:4321/Shell-Fighters/
npm run build        # build in dist/ (deve passare senza errori prima di ogni commit)
npm run preview      # anteprima della build
npm run brand        # rigenera favicon, icone e og.png dal logo (richiede Playwright)
npm run placeholder  # rigenera immagini segnaposto mancanti (richiede Playwright)
```

Pubblicazione: push su `main` → `.github/workflows/deploy.yml` → GitHub Pages.

## Mappa del progetto

```
astro.config.mjs            site + base (/Shell-Fighters) — istruzioni per un dominio proprio nel commento
src/
  config/site.ts            ★ contatti, WhatsApp, email, indirizzo+coordinate, dati legali, social, età minima, menu
  data/
    discipline.ts           ★ testi, corsi (principianti/avanzati) e foto delle 2 discipline
    orari.json              ★ orario settimanale
    galleria.json           ★ elenco foto della galleria (file + alt + didascalia)
  content/eventi/*.md       ★ eventi e news (content collection, schema in src/content.config.ts)
  assets/
    brand/logo.webp         ★ logo ufficiale (stemma con conchiglia e guantoni, sfondo trasparente)
    foto/                   foto di discipline, chi siamo, eventi (ottimizzate da astro:assets → AVIF/WebP)
    foto/galleria/          foto della galleria
  styles/tokens.css         design token (colori, font, spazi, movimento)
  styles/global.css         reset, base, pulsanti, duotone, corde, prosa, animazioni, prefers-reduced-motion
  layouts/Base.astro        <head> SEO/OG, font, header, footer, WhatsApp flottante, comparsa allo scroll
  layouts/Pagina.astro      layout delle pagine interne (intestazione con titolo monumentale)
  components/               Header, Footer, Logo, Hero, Round, Nastro, DisciplinaCard, EventoCard,
                            ModuloIscrizione, WhatsAppFlottante, Icona
  lib/url.ts                url() per i link interni (rispetta la base!) e dataIt()
  lib/orari.ts              lettura tipizzata di orari.json
  lib/whatsapp.ts           composizione del messaggio WhatsApp del modulo
  pages/                    index, discipline/(index,[slug]), orari, galleria, eventi/(index,[id]),
                            iscrizioni, privacy, 404
public/                     favicon, icone, og.png, manifest, robots.txt (generati/statici)
scripts/                    genera-brand.mjs, genera-segnaposto.mjs
```

★ = contenuti che si modificano normalmente.

## Come fare le modifiche più comuni

### Cambiare contatti, WhatsApp, social, indirizzo, età minima
Solo `src/config/site.ts`. Il numero WhatsApp va scritto **solo cifre con prefisso internazionale** (`393331234567`).
Per la mappa aggiornare anche `palestra.lat` e `palestra.lon` (si trovano su openstreetmap.org, tasto destro → "Mostra indirizzo").
L'età minima si propaga da sola a modulo, testi e privacy.

### Aggiungere un evento o una news
Creare `src/content/eventi/nome-breve.md` (il nome del file diventa l'URL `/eventi/nome-breve/`):

```md
---
titolo: "Titolo dell'evento"
data: 2027-03-14            # AAAA-MM-GG
tipo: evento                # evento | news
descrizione: "Una o due frasi (max 200 caratteri): appare nelle card e nei motori di ricerca."
immagine: ../../assets/foto/nome-foto.jpg
alt: "Descrizione della foto per chi non vede"
luogo: "Palestra Shell Fighters, Siena"   # facoltativo
orario: "Dalle 19:00 alle 21:00"          # facoltativo
bozza: false                # true = non pubblicato
---

Testo in Markdown. Usare titoli `##`, elenchi, **grassetto**.
```

La foto va messa in `src/assets/foto/`. La home mostra automaticamente i 3 contenuti più recenti.
Quando si sostituiscono gli articoli di esempio, cancellare i file con `segnaposto: true`.

### Aggiungere una foto alla galleria
1. Copiare il file (JPG/PNG/WebP, lato lungo ≥ 1600 px) in `src/assets/foto/galleria/`.
2. Aggiungere una voce in `src/data/galleria.json`: `{ "file": "nome.jpg", "alt": "…", "didascalia": "…" }`.
   L'`alt` è obbligatorio e deve descrivere la foto. Le foto verticali occupano automaticamente due righe.
L'ottimizzazione (AVIF/WebP, dimensioni multiple, lazy loading) è automatica.

### Cambiare gli orari
`src/data/orari.json`: per ogni giorno un elenco `lezioni` con `inizio`, `fine` (HH:MM), `disciplina`
(`boxe` | `muay-thai`) e `categoria` (`principianti` | `avanzati`). Giorno senza corsi: `"lezioni": []`.
La tabella desktop, le schede mobile e il box orari di ogni pagina disciplina si aggiornano da soli.

### Sostituire le foto segnaposto
Sovrascrivere il file in `src/assets/foto/` **con lo stesso nome** (es. `disciplina-boxe.jpg`) e aggiornare l'`alt`
corrispondente (`src/data/discipline.ts`, `src/pages/index.astro` per `chi-siamo.jpg`, frontmatter degli articoli).
Le foto vengono mostrate con un filtro **duotone blu notte → oro** (classe `.duotone`), quindi qualunque foto diventa
coerente con la palette. Aggiornare `CREDITS.md` con autore e fonte.

### Sostituire il logo
Il logo è un'immagine raster con sfondo trasparente: `src/assets/brand/logo.webp` (file UNICO, usato da header, footer,
hero, home e iscrizioni tramite `src/components/Logo.astro`, ottimizzato in AVIF/WebP). Per cambiarlo sovrascrivere il
file con lo stesso nome (PNG o WebP trasparente, lato ≥ 1200 px; se è PNG aggiornare l'import in `Logo.astro` e
`Hero.astro`), poi `npm run brand` per rigenerare favicon, icone e `og.png`.
Nella hero il logo entra "a colpo" e viene attraversato da un riflesso di luce mascherato sulla sua sagoma.

### Discipline e corsi
`src/data/discipline.ts`. Due discipline (`boxe`, `muay-thai`), ciascuna con i corsi `principianti` e `avanzati`
(campo `corsi`: per chi è e cosa si fa). Le pagine `/discipline/<slug>/`, le card in home, la legenda degli orari e le
4 opzioni "Corso di interesse" del modulo sono generate da lì. Non cambiare gli `slug` (sono usati da orari e modulo).
Per aggiungere una disciplina: nuova voce in `DISCIPLINE`, foto in `src/assets/foto/`, colore in `src/pages/orari.astro`
(`.lezione--<slug>`) e lo slug nel tipo `SlugDisciplina`.

## Design token e regole di stile

**Palette** (in `src/styles/tokens.css`, usare sempre le variabili, mai colori scritti a mano):

| Token | Valore | Uso |
|---|---|---|
| `--blu-notte` | `#071A3D` | sfondo dominante |
| `--blu-abisso` | `#040E24` | sezioni alternate, footer |
| `--blu-nicchio` | `#0B3A8C` | superfici, accenti su chiaro |
| `--oro` | `#F2C230` | CTA, accenti, focus |
| `--rosso` | `#C8102E` | **con parsimonia**: etichette "Round", date, momenti forti |
| `--avorio` | `#F5F0E6` | testo su scuro, sezioni chiare (`.sezione--chiara`) |
| `--nero` | `#0A0A0F` | neutro |

**Contrasti verificati (WCAG AA):** avorio/blu notte 15,1:1 · avorio 66%/blu notte 7,1:1 · oro/blu notte 10,2:1 ·
blu notte/oro (pulsanti) 10,2:1 · bianco/rosso 5,9:1 · #3c4660/avorio 8,3:1 · rosso/avorio 5,2:1.
Il rosso **non** va usato per testo piccolo su blu notte.

**Tipografia:**
- `--font-display` **Anton**: titoli, sempre MAIUSCOLO, interlinea stretta.
- `--font-serif` **Cormorant Garamond** corsivo: motti, citazioni, richiami alla tradizione.
- `--font-testo` **Archivo**: testo corrente.
- Scala fluida `--t-xs` … `--t-mostro`.

**Linguaggio visivo:**
- Sezioni numerate come round: componente `<Round numero="02" occhiello="…" titolo="Testo <em>evidenziato</em>" />`.
- Motivo bandiera: `var(--fasce)` (strisce diagonali oro/blu/rosso) per separatori e cornici; `<Nastro />` per i nastri inclinati.
- Corde del ring: `<div class="corde"><span></span><span></span><span></span></div>`.
- Pulsanti: `.btn` (oro), `.btn--contorno`, `.btn--chiaro`, `.btn--whatsapp`; angolo tagliato in basso a destra.
- Grana su tutto il sito (pseudo-elemento di `body`).
- Animazioni: `data-rivela` sugli elementi da far comparire allo scroll (`style="--ritardo:.1s"` per sfasarli).
  Tutto è disattivato con `prefers-reduced-motion` (regola in `global.css`): nuove animazioni non devono aggirarla.

**Regole tecniche:**
- Link interni sempre con `url('/percorso/')` da `src/lib/url.ts` (altrimenti si rompono su GitHub Pages).
- Immagini sempre tramite `astro:assets` (`<Picture>` con `formats={['avif','webp']}`), mai in `public/`.
- Ogni immagine con `alt` sensato (vuoto solo se decorativa e già descritta dal testo vicino).
- Icone: componente `<Icona nome="…" />` (decorative). Per stilare un'icona o il logo da un componente padre usare `:global(svg)`
  (gli stili con scope non raggiungono l'SVG del componente figlio).
- Un solo `<h1>` per pagina; titoli in ordine.
- JavaScript solo dove serve (menu, comparsa allo scroll, lightbox, modulo, giorno corrente negli orari).
- Ogni nuova pagina usa `Base` o `Pagina` (titolo + descrizione SEO obbligatori).
- Segnaposto nuovi: marcarli con `TODO`.

## Modulo d'iscrizione

`src/components/ModuloIscrizione.astro` + `src/lib/whatsapp.ts`. Nessun backend: alla conferma valida i campi
(messaggi in italiano, riepilogo errori focalizzato, `aria-invalid`), compone il messaggio e apre
`https://wa.me/<numero>?text=<messaggio>`: sullo smartphone nella stessa scheda (app), sul computer in una nuova scheda
(WhatsApp Web). Mostra anche un link di riserva. `?corso=<disciplina>-<categoria>` nell'URL (es. `?corso=boxe-avanzati`)
preseleziona il corso.
Per cambiare il testo del messaggio: `messaggioIscrizione()` in `src/lib/whatsapp.ts`.

## Verifica prima di pubblicare

1. `npm run build` senza errori.
2. `npm run preview` e controllo visivo su telefono (390 px) e desktop.
3. Obiettivo Lighthouse ≥ 95 in tutte le categorie (all'ultimo controllo: 99–100 / 100 / 100 / 100).
