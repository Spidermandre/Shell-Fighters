/**
 * CONFIGURAZIONE CENTRALE DEL SITO
 * ---------------------------------
 * Qui stanno tutti i dati che cambiano nel tempo: contatti, WhatsApp, social,
 * dati legali, età minima. Ogni valore segnaposto è marcato con "TODO".
 * Cerca "TODO" in tutto il progetto per trovare cosa manca.
 */

export const SITE = {
  nome: 'Shell Fighters',
  /** Denominazione legale completa. */
  ragioneSociale: 'A.S.D. Shell Fighters', // TODO: verificare la denominazione esatta da statuto
  motto: 'Nati nel Nicchio. Forgiati sul tappeto.',
  descrizione:
    'Shell Fighters è l’associazione sportiva indipendente dei contradaioli del Nicchio a Siena: MMA, Kickboxing, Muay Thai e Boxe per ragazzi e adulti, dai principianti agli agonisti.',
  /** Frase di indipendenza dalla Contrada: compare in home e nel footer. */
  indipendenza: 'Associazione sportiva indipendente di contradaioli del Nicchio',
  disclaimer:
    'Shell Fighters non è un organo ufficiale della Nobile Contrada del Nicchio e non ne usa lo stemma.',

  /** Età minima per l’iscrizione (usata da modulo e testi). */
  etaMinima: 16, // TODO: confermare l’età minima

  /** Numero WhatsApp in formato internazionale, SOLO cifre, senza + né spazi (es. 393331234567). */
  whatsapp: '390000000000', // TODO: numero WhatsApp reale dell’associazione
  /** Lo stesso numero, scritto per essere letto da una persona. */
  telefonoLeggibile: '+39 000 000 0000', // TODO

  email: 'info@esempio.it', // TODO: email reale

  /** Indirizzo della palestra (dove ci si allena). */
  palestra: {
    nome: 'Palestra Shell Fighters', // TODO
    via: 'Via Esempio 1', // TODO: indirizzo reale
    cap: '53100',
    citta: 'Siena',
    provincia: 'SI',
    /** Coordinate per la mappa OpenStreetMap. TODO: coordinate reali della palestra. */
    lat: 43.3177,
    lon: 11.3378,
  },

  /** Dati legali per il footer e la privacy. */
  legale: {
    codiceFiscale: '00000000000', // TODO: codice fiscale dell’associazione
    sedeLegale: 'Via Esempio 1, 53100 Siena (SI)', // TODO
    titolareTrattamento: 'A.S.D. Shell Fighters, in persona del legale rappresentante pro tempore', // TODO
  },

  social: {
    instagram: 'https://www.instagram.com/', // TODO: profilo Instagram
    facebook: 'https://www.facebook.com/', // TODO: pagina Facebook
    tiktok: 'https://www.tiktok.com/', // TODO: profilo TikTok
  },
} as const;

/** Link WhatsApp generico (pulsante flottante e pulsanti "Scrivici"). */
export function linkWhatsApp(testo = 'Ciao Shell Fighters! Vorrei avere qualche informazione.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(testo)}`;
}

/** Voci del menu principale. `href` è relativo alla base del sito. */
export const MENU = [
  { href: '/discipline/', label: 'Discipline' },
  { href: '/orari/', label: 'Orari' },
  { href: '/galleria/', label: 'Galleria' },
  { href: '/eventi/', label: 'Eventi' },
  { href: '/iscrizioni/', label: 'Contatti' },
] as const;
