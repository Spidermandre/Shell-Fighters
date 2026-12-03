/**
 * LE DISCIPLINE E I LORO CORSI
 * Due discipline (Boxe e Muay Thai), ciascuna con due corsi: Principianti e Avanzati.
 * Testi e immagini delle pagine /discipline/, delle card in home, degli orari e del modulo.
 * Per cambiare una foto sostituisci il file in src/assets/foto/ (stesso nome)
 * oppure cambia l'import qui sotto.
 */
import type { ImageMetadata } from 'astro';
import fotoMuay from '../assets/foto/disciplina-muay-thai.jpg';
import fotoBoxe from '../assets/foto/disciplina-boxe.jpg';

export type SlugDisciplina = 'boxe' | 'muay-thai';
export type SlugCategoria = 'principianti' | 'avanzati';

/** Le categorie (corsi) valide per ogni disciplina, nell'ordine in cui vengono mostrate. */
export const CATEGORIE: { slug: SlugCategoria; nome: string }[] = [
  { slug: 'principianti', nome: 'Principianti' },
  { slug: 'avanzati', nome: 'Avanzati' },
];

export interface Corso {
  categoria: SlugCategoria;
  /** Per chi è il corso, in una frase. */
  perChi: string;
  /** Cosa si fa, in breve. */
  contenuti: string[];
}

export interface Disciplina {
  slug: SlugDisciplina;
  nome: string;
  numero: string;
  /** Una riga d'impatto. */
  claim: string;
  /** Testo breve per le card. */
  breve: string;
  descrizione: string[];
  adatta: string[];
  allenamento: string[];
  /** Le "armi" della disciplina, mostrate come etichette. */
  armi: string[];
  corsi: Corso[];
  foto: ImageMetadata;
  alt: string;
}

export const DISCIPLINE: Disciplina[] = [
  {
    slug: 'boxe',
    nome: 'Boxe',
    numero: '01',
    claim: 'La nobile arte.',
    breve: 'Solo pugni, ma tutto il resto conta: gambe, schivate, strategia. La radice di tutto.',
    descrizione: [
      'La boxe è la nobile arte: quattro colpi, infinite combinazioni. Sembra semplice, ma è uno degli sport più tecnici al mondo. Impari a muovere i piedi, a schivare, a leggere l’avversario e a scegliere il momento giusto.',
      'È un allenamento formidabile per il fiato e per la testa. Si inizia dalla guardia, si finisce al ring: un passo alla volta, nel corso giusto per il tuo livello.',
    ],
    adatta: [
      'Chi vuole tecnica pura e precisione',
      'Chi cerca un allenamento cardio di altissimo livello',
      'Principianti, ragazzi e adulti',
      'Chi ha già esperienza e vuole fare sparring con regolarità',
    ],
    allenamento: [
      'Corda, footwork e shadow boxing',
      'Tecnica: diretti, ganci, montanti e difese',
      'Sacchi, pera e colpitori',
      'Lavoro a coppie su schivate e contro',
      'Sparring a guanti, con regole e protezioni',
    ],
    armi: ['Diretto', 'Gancio', 'Montante', 'Footwork', 'Schivate'],
    corsi: [
      {
        categoria: 'principianti',
        perChi: 'Per chi parte da zero o non si allena da tempo.',
        contenuti: ['Guardia, postura e spostamenti', 'I quattro colpi base e le prime difese', 'Sacco e colpitori, senza contatto pieno', 'Preparazione atletica progressiva'],
      },
      {
        categoria: 'avanzati',
        perChi: 'Per chi ha già basi solide e vuole alzare il ritmo.',
        contenuti: ['Combinazioni, contrattacchi e lavoro di distanza', 'Strategia e lettura dell’avversario', 'Sparring regolare a intensità controllata', 'Condizionamento da combattimento'],
      },
    ],
    foto: fotoBoxe,
    alt: 'Immagine segnaposto per la disciplina Boxe' /* TODO: alt della foto reale */,
  },
  {
    slug: 'muay-thai',
    nome: 'Muay Thai',
    numero: '02',
    claim: 'L’arte delle otto armi.',
    breve: 'La boxe thailandese: pugni, calci, gomiti, ginocchia e clinch. Tradizione e potenza.',
    descrizione: [
      'La Muay Thai è chiamata “l’arte delle otto armi” perché usa pugni, calci, gomiti e ginocchia. È uno sport antico, pieno di rispetto e di rituali, e allo stesso tempo durissimo e concreto.',
      'In palestra impari a colpire con tutto il corpo, a gestire il clinch e a restare lucido sotto pressione. È una scuola di carattere: si suda, si rispetta il compagno, si torna la volta dopo.',
    ],
    adatta: [
      'Chi ama la tradizione e la tecnica',
      'Chi vuole costruire resistenza e potenza',
      'Principianti motivati',
      'Chi viene dalla boxe e vuole aggiungere calci, gomiti, ginocchia e clinch',
    ],
    allenamento: [
      'Riscaldamento tradizionale e corsa sul posto',
      'Tecnica delle otto armi',
      'Lavoro ai pao con l’istruttore',
      'Clinch: prese, sbilanciamenti e ginocchiate',
      'Sparring tecnico e condizionamento',
    ],
    armi: ['Pugni', 'Calci', 'Gomiti', 'Ginocchia', 'Clinch'],
    corsi: [
      {
        categoria: 'principianti',
        perChi: 'Per chi si avvicina alla Muay Thai per la prima volta.',
        contenuti: ['Guardia e spostamenti', 'Pugni, calci e ginocchiate di base', 'Lavoro ai pao e al sacco', 'Prime prese di clinch, in sicurezza'],
      },
      {
        categoria: 'avanzati',
        perChi: 'Per chi conosce già le otto armi e vuole affinarle.',
        contenuti: ['Combinazioni complete con gomiti e ginocchia', 'Clinch avanzato: sbilanciamenti e uscite', 'Sparring tecnico regolare', 'Preparazione per chi vuole gareggiare'],
      },
    ],
    foto: fotoMuay,
    alt: 'Immagine segnaposto per la disciplina Muay Thai' /* TODO: alt della foto reale */,
  },
];

export const nomeDisciplina = (slug: string) => DISCIPLINE.find((d) => d.slug === slug)?.nome ?? slug;
export const nomeCategoria = (slug: string) => CATEGORIE.find((c) => c.slug === slug)?.nome ?? slug;

/** Tutti i corsi (disciplina × categoria), es. per il modulo d'iscrizione. */
export const CORSI = DISCIPLINE.flatMap((d) =>
  d.corsi.map((c) => ({
    slug: `${d.slug}-${c.categoria}`,
    disciplina: d,
    categoria: c.categoria,
    nome: `${d.nome} ${nomeCategoria(c.categoria)}`,
  })),
);
