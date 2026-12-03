/**
 * CONTENT COLLECTION "eventi"
 * Ogni file .md in src/content/eventi/ è un evento o una news.
 * Il nome del file diventa l'indirizzo della pagina (es. open-day.md → /eventi/open-day/).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const eventi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eventi' }),
  schema: ({ image }) =>
    z.object({
      titolo: z.string(),
      /** Data di pubblicazione o dell'evento (AAAA-MM-GG). */
      data: z.coerce.date(),
      tipo: z.enum(['evento', 'news']),
      descrizione: z.string().max(200),
      immagine: image(),
      alt: z.string(),
      luogo: z.string().optional(),
      orario: z.string().optional(),
      /** true = contenuto di esempio da sostituire. */
      segnaposto: z.boolean().default(false),
      bozza: z.boolean().default(false),
    }),
});

export const collections = { eventi };
