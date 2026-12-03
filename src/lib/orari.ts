import orari from '../data/orari.json';
import type { SlugCategoria, SlugDisciplina } from '../data/discipline';

export interface Lezione {
  inizio: string;
  fine: string;
  disciplina: SlugDisciplina;
  categoria: SlugCategoria;
}
export interface Giorno {
  giorno: string;
  lezioni: Lezione[];
}
export const ORARI = orari as { aggiornato: string; nota: string; giorni: Giorno[] };

/** Tutte le lezioni di una disciplina, con il giorno. */
export function lezioniDi(slug: string) {
  return ORARI.giorni.flatMap((g) => g.lezioni.filter((l) => l.disciplina === slug).map((l) => ({ ...l, giorno: g.giorno })));
}
