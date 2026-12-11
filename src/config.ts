/**
 * ⚙️ CONFIGURAZIONE UNICA DI BIMBOAMICO
 * ------------------------------------------------------------
 * Modifica SOLO questo file per personalizzare nome della pediatra,
 * numeri di telefono/WhatsApp e testi di brand.
 * I valori vengono usati sia dall'app sia dai meta tag di index.html
 * (titolo, descrizione, anteprima WhatsApp/OpenGraph) in fase di build.
 */
export const config = {
  /** Nome dell'app (prodotto) */
  appName: 'BimboAmico',

  /** Nome della pediatra come appare nell'header e nei messaggi */
  doctorName: 'Dott.ssa Cristina',

  /** Nome completo (card profilo) */
  doctorFullName: 'Dott.ssa Cristina Rossi',

  /** Qualifica mostrata nella card profilo */
  doctorRole: 'Pediatra di libera scelta',

  /** Sottotitolo di brand */
  tagline: 'Guida Mamma',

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
   * Esempio: 'https://bimboamico.example.it'
   */
  siteUrl: 'https://utrott44.github.io/guida-mamma-pediatria/' as string,

  /** Descrizione per anteprime (WhatsApp, social, motori di ricerca) */
  shareDescription:
    'Schede sintomi, curva di crescita OMS, calcolo latte e contatto diretto con la pediatra. Tutto sul tuo telefono, senza registrazione.',

  /** Colore del tema (barra del browser / PWA) */
  themeColor: '#00B8D4',
} as const;

/** Titolo completo di brand, es. "Dott.ssa Cristina • Guida Mamma" */
export const brandTitle = `${config.doctorName} • ${config.tagline}`;

export type AppConfig = typeof config;
