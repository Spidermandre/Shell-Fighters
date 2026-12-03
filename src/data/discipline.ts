/**
 * LE QUATTRO DISCIPLINE
 * Testi e immagini delle pagine /discipline/ e delle card in home.
 * Per cambiare una foto sostituisci il file in src/assets/foto/ (stesso nome)
 * oppure cambia l'import qui sotto.
 */
import type { ImageMetadata } from 'astro';
import fotoMma from '../assets/foto/disciplina-mma.jpg';
import fotoKick from '../assets/foto/disciplina-kickboxing.jpg';
import fotoMuay from '../assets/foto/disciplina-muay-thai.jpg';
import fotoBoxe from '../assets/foto/disciplina-boxe.jpg';

export interface Disciplina {
  slug: 'mma' | 'kickboxing' | 'muay-thai' | 'boxe';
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
  foto: ImageMetadata;
  alt: string;
}

export const DISCIPLINE: Disciplina[] = [
  {
    slug: 'mma',
    nome: 'MMA',
    numero: '01',
    claim: 'In piedi, a terra, ovunque.',
    breve: 'Arti marziali miste: colpi, prese, proiezioni e lotta a terra in un unico sport completo.',
    descrizione: [
      'Le MMA mettono insieme il meglio degli sport da combattimento: i colpi del kickboxing e della boxe, le proiezioni della lotta, il controllo e le leve del grappling. È la disciplina più completa che ci sia, e anche la più onesta: ti mostra subito dove sei forte e dove devi lavorare.',
      'Da noi si impara per gradi. Prima le basi in piedi, poi il passaggio a terra, infine il collegamento tra le due cose. Lo sparring arriva quando sei pronto, mai prima, e sempre con le protezioni.',
    ],
    adatta: [
      'Chi vuole un allenamento completo, fisico e mentale',
      'Chi viene da un altro sport da combattimento e vuole completarsi',
      'Principianti curiosi: si parte da zero, senza fretta',
      'Agonisti che preparano incontri dilettantistici',
    ],
    allenamento: [
      'Riscaldamento e preparazione atletica a corpo libero',
      'Tecnica in piedi: guardia, colpi, difese',
      'Lotta: atterramenti, controllo, uscite da sotto',
      'Grappling a terra: posizioni, leve e strangolamenti in sicurezza',
      'Sparring tecnico e situazionale, a intensità controllata',
    ],
    armi: ['Pugni', 'Calci', 'Ginocchia', 'Proiezioni', 'Lotta a terra'],
    foto: fotoMma,
    alt: 'Immagine segnaposto per la disciplina MMA' /* TODO: alt della foto reale */,
  },
  {
    slug: 'kickboxing',
    nome: 'Kickboxing',
    numero: '02',
    claim: 'Gambe veloci, testa fredda.',
    breve: 'Pugni e calci in combinazione: ritmo, esplosività e una grande scuola di disciplina.',
    descrizione: [
      'Il kickboxing unisce le tecniche di pugno della boxe ai calci delle arti marziali. È uno sport dinamico e spettacolare, che costruisce coordinazione, fiato ed esplosività come pochi altri.',
      'Lavoriamo molto su combinazioni, distanza e tempismo. Si comincia ai sacchi e ai colpitori, poi si passa al lavoro a coppie: ogni esercizio ha un perché, e ogni round ti lascia qualcosa.',
    ],
    adatta: [
      'Chi cerca un allenamento intenso e divertente',
      'Chi vuole migliorare forma fisica e coordinazione',
      'Principianti assoluti',
      'Chi punta alle competizioni di light e full contact',
    ],
    allenamento: [
      'Salto della corda e mobilità',
      'Tecnica di pugni e calci, a vuoto e allo specchio',
      'Combinazioni ai sacchi e ai colpitori',
      'Lavoro a coppie su distanza e contrattacco',
      'Sparring leggero e condizionamento finale',
    ],
    armi: ['Pugni', 'Calci', 'Spostamenti', 'Combinazioni'],
    foto: fotoKick,
    alt: 'Immagine segnaposto per la disciplina Kickboxing' /* TODO: alt della foto reale */,
  },
  {
    slug: 'muay-thai',
    nome: 'Muay Thai',
    numero: '03',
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
      'Chi viene dal kickboxing e vuole aggiungere gomiti, ginocchia e clinch',
    ],
    allenamento: [
      'Riscaldamento tradizionale e corsa sul posto',
      'Tecnica delle otto armi',
      'Lavoro ai pao con l’istruttore',
      'Clinch: prese, sbilanciamenti e ginocchiate',
      'Sparring tecnico e condizionamento',
    ],
    armi: ['Pugni', 'Calci', 'Gomiti', 'Ginocchia', 'Clinch'],
    foto: fotoMuay,
    alt: 'Immagine segnaposto per la disciplina Muay Thai' /* TODO: alt della foto reale */,
  },
  {
    slug: 'boxe',
    nome: 'Boxe',
    numero: '04',
    claim: 'La nobile arte.',
    breve: 'Solo pugni, ma tutto il resto conta: gambe, schivate, strategia. La radice di tutto.',
    descrizione: [
      'La boxe è la nobile arte: quattro colpi, infinite combinazioni. Sembra semplice, ma è uno degli sport più tecnici al mondo. Impari a muovere i piedi, a schivare, a leggere l’avversario e a scegliere il momento giusto.',
      'È la base di qualunque sport da combattimento in piedi e un allenamento formidabile per il fiato e la testa. Si inizia dalla guardia, si finisce al ring: un passo alla volta.',
    ],
    adatta: [
      'Chi vuole tecnica pura e precisione',
      'Chi cerca un allenamento cardio di altissimo livello',
      'Principianti, ragazzi e adulti',
      'Chi vuole migliorare la parte in piedi per le MMA',
    ],
    allenamento: [
      'Corda, footwork e shadow boxing',
      'Tecnica: diretti, ganci, montanti e difese',
      'Sacchi, pera e colpitori',
      'Lavoro a coppie su schivate e contro',
      'Sparring a guanti, con regole e protezioni',
    ],
    armi: ['Diretto', 'Gancio', 'Montante', 'Footwork', 'Schivate'],
    foto: fotoBoxe,
    alt: 'Immagine segnaposto per la disciplina Boxe' /* TODO: alt della foto reale */,
  },
];

export const nomeDisciplina = (slug: string) => DISCIPLINE.find((d) => d.slug === slug)?.nome ?? slug;
