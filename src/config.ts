/**
 * ⚙️ CONFIGURAZIONE UNICA DI BIMBIO
 * ------------------------------------------------------------
 * Modifica SOLO questo file per personalizzare nome della pediatra,
 * numeri di telefono/WhatsApp e testi di brand.
 * I valori vengono usati sia dall'app sia dai meta tag di index.html
 * (titolo, descrizione, anteprima WhatsApp/OpenGraph) in fase di build.
 */
export const config = {
  /** Nome dell'app (prodotto) */
  appName: 'Bimbio',

  /** Nome della pediatra come appare nell'header e nei messaggi */
  doctorName: 'Dott.ssa Cristina',

  /** Nome completo (card profilo) */
  doctorFullName: 'Dott.ssa Cristina Rossi',

  /** Qualifica mostrata nella card profilo */
  doctorRole: 'Pediatra di libera scelta',

  /** Sottotitolo di brand */
  tagline: 'Guida pediatrica per genitori',

  /** Indirizzo / studio (segnaposto) */
  studioAddress: 'Via dei Bimbi 1, 00100 Città',

  /** Orari dello studio (segnaposto) */
  studioHours: 'Lun–Ven 9:00–12:30 · 15:30–18:30',

  /** Telefono come viene mostrato a schermo */
  phoneDisplay: '+39 000 000 0000',

  /** Telefono per i link tel: (solo cifre e +) */
  phoneTel: '+390000000000',

  /** Numero WhatsApp per wa.me: prefisso internazionale SENZA + né spazi */
  whatsappNumber: '390000000000',

  /**
   * URL pubblico dell'app (usato per og:image assoluta e per i link condivisi).
   * Lascia vuoto in sviluppo: a runtime l'app usa l'indirizzo corrente.
   * Esempio: 'https://bimbio.example.it'
   */
  siteUrl: 'https://utrott44.github.io/guida-mamma-pediatria/' as string,

  /** Descrizione per anteprime (WhatsApp, social, motori di ricerca) */
  shareDescription:
    'Guida pediatrica per genitori: schede sintomi basate sui protocolli pediatrici dei migliori ospedali italiani, curve di crescita OMS e calcolo latte. Gratis, senza registrazione.',

  /** Email per i consigli degli utenti (fallback mailto:) */
  feedbackEmail: 'raffaele1.trotta@gmail.com',

  /**
   * Endpoint FormSubmit (servizio terzo) per i consigli e per l'interesse "Chiama il pediatra".
   * Al primo invio FormSubmit manda una mail di conferma attivazione alla casella indicata.
   * Unica eccezione alla regola "nessuna chiamata di rete": mai dati clinici o del bambino.
   */
  feedbackEndpoint: 'https://formsubmit.co/ajax/raffaele1.trotta@gmail.com',

  /** Colore del tema (barra del browser / PWA) */
  themeColor: '#00B8D4',
} as const;

/** Titolo completo di brand, es. "Dott.ssa Cristina • Guida pediatrica per genitori" */
export const brandTitle = `${config.doctorName} • ${config.tagline}`;

export type AppConfig = typeof config;
