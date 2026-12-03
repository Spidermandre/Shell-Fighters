// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * PUBBLICAZIONE
 * Oggi il sito è servito da GitHub Pages su https://spidermandre.github.io/Shell-Fighters/
 *
 * Se un giorno ci sarà un dominio proprio (es. https://www.shellfighters.it):
 *   1. imposta  site: 'https://www.shellfighters.it'
 *   2. imposta  base: '/'
 *   3. crea il file public/CNAME con dentro solo il dominio (es. www.shellfighters.it)
 *   4. aggiorna l'URL della sitemap in public/robots.txt
 */
export default defineConfig({
  site: 'https://spidermandre.github.io',
  base: '/Shell-Fighters',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: {
    responsiveStyles: true,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
