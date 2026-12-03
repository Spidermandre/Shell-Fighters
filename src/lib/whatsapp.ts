/**
 * Costruzione del messaggio WhatsApp del modulo d'iscrizione.
 * Nessun dato viene inviato a server: il testo viene solo messo nel link wa.me
 * e la persona lo invia (o no) dalla propria app WhatsApp.
 */
export interface DatiIscrizione {
  nome: string;
  eta: string;
  telefono: string;
  /** Corso scelto, es. "Boxe Principianti". */
  corso: string;
  esperienza: string;
  messaggio?: string;
}

export function messaggioIscrizione(d: DatiIscrizione): string {
  const righe = [
    '*RICHIESTA DI ISCRIZIONE – SHELL FIGHTERS*',
    '',
    `👤 *Nome e cognome:* ${d.nome}`,
    `🎂 *Età:* ${d.eta} anni`,
    `📞 *Telefono:* ${d.telefono}`,
    `🥊 *Corso:* ${d.corso}`,
    `📈 *Esperienza:* ${d.esperienza}`,
    '🐚 *Contradaiolo/a del Nicchio:* sì',
  ];
  const msg = d.messaggio?.trim();
  if (msg) righe.push('', '💬 *Messaggio:*', msg);
  righe.push('', '✅ Ho letto l’informativa privacy.', '', '_Inviato dal modulo del sito Shell Fighters_');
  return righe.join('\n');
}

export function linkIscrizione(numero: string, d: DatiIscrizione): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(messaggioIscrizione(d))}`;
}
