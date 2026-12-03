/** Costruisce un percorso interno rispettando la `base` di astro.config (es. /Shell-Fighters). */
export function url(percorso = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = percorso.startsWith('/') ? percorso : `/${percorso}`;
  return `${base}${p}`;
}

/** Data in italiano, es. "14 marzo 2027". */
export function dataIt(d: Date): string {
  return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
}
