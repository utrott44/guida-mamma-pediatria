/**
 * Schede informative STATICHE sui disturbi più comuni del bambino (focus 0–3 anni).
 *
 * Contenuti basati sui protocolli dei Pronto Soccorso
 * pediatrici dei migliori ospedali italiani e sui moduli informativi
 * per i genitori, riscritti in linguaggio semplice. Dove l'app e i
 * protocolli erano in conflitto prevalgono i protocolli ospedalieri.
 * ⚠️ Testi comunque DA VALIDARE clinicamente da un pediatra prima dell'uso reale.
 *
 * Linguaggio: pensato per i genitori, senza medichese (i termini tecnici sono spiegati tra
 * parentesi). Ogni blocco ha
 *  - `punti`: 2–4 frasi cortissime, leggibili in 5 secondi (prima vista);
 *  - `approfondisci`: dettagli extra (chiuso di default).
 * Eccezione: i segnali ROSSI sono tutti in `punti` e sono SEMPRE visibili (mai collassati).
 *
 * Nota regolatoria (perimetro MDR): le schede sono statiche e indipendenti tra loro.
 * Nessun algoritmo incrocia i sintomi né produce esiti personalizzati; il semaforo è
 * descrittivo; nessuna dose di farmaci.
 */
import { SCHEDE_FEBBRE } from './schede/febbre';
import { SCHEDE_RESPIRO } from './schede/respiro';
import { SCHEDE_PANCIA } from './schede/pancia';
import { SCHEDE_PELLE } from './schede/pelle';
import { SCHEDE_TRAUMI } from './schede/traumi';
import { SCHEDE_ALTRO } from './schede/altro';
import { GUIDE, type GuidaId } from './guide';

export type SymptomId =
  // Febbre e infezioni
  | 'febbre'
  | 'febbre-lunga'
  | 'convulsione'
  | 'orecchio'
  | 'gola'
  // Respiro
  | 'respiro'
  | 'bronchiolite'
  | 'laringite'
  | 'asma'
  // Pancia e pipì
  | 'pancia'
  | 'stipsi'
  | 'pipi'
  // Pelle e allergie
  | 'pelle'
  | 'macchie'
  | 'allergia'
  // Traumi e incidenti
  | 'testa'
  | 'soffocamento'
  | 'intossicazione'
  | 'ustioni'
  // Altro
  | 'pianto'
  | 'svenimento'
  | 'favismo';

export type AreaId = 'febbre' | 'respiro' | 'pancia' | 'pelle' | 'traumi' | 'altro';

export interface Area {
  id: AreaId;
  titolo: string;
  emoji: string;
}

/** Raggruppamento della lista completa in home (solo navigazione, nessuna valutazione) */
export const AREE: Area[] = [
  { id: 'febbre', titolo: 'Febbre e infezioni', emoji: '🌡️' },
  { id: 'respiro', titolo: 'Respiro', emoji: '🌬️' },
  { id: 'pancia', titolo: 'Pancia e pipì', emoji: '🧷' },
  { id: 'pelle', titolo: 'Pelle e allergie', emoji: '🧴' },
  { id: 'traumi', titolo: 'Traumi e incidenti', emoji: '🩹' },
  { id: 'altro', titolo: 'Altro', emoji: '💬' },
];

/** Le 6 schede in evidenza ("Più frequenti"): Vomito e diarrea subito dopo la febbre */
export const PIU_FREQUENTI: SymptomId[] = ['febbre', 'pancia', 'respiro', 'testa', 'pelle', 'pianto'];

/* ------------------------------------------------------------------ */
/* Categorie (tab scorrevoli). Una scheda può stare in più categorie.  */
/* ------------------------------------------------------------------ */
export type CategoriaId = 'frequenti' | 'febbre' | 'respiro' | 'pancia' | 'pelle' | 'traumi' | 'guide';

/** Voce di una categoria: scheda sintomo oppure guida pratica */
export type Voce = { kind: 'scheda'; id: SymptomId } | { kind: 'guida'; id: GuidaId };

const sc = (...ids: SymptomId[]): Voce[] => ids.map((id) => ({ kind: 'scheda', id }));
const gd = (...ids: GuidaId[]): Voce[] => ids.map((id) => ({ kind: 'guida', id }));

export const CATEGORIE: { id: CategoriaId; label: string; emoji: string; voci: Voce[] }[] = [
  { id: 'frequenti', label: 'Più frequenti', emoji: '⭐', voci: sc(...PIU_FREQUENTI) },
  { id: 'febbre', label: 'Febbre', emoji: '🌡️', voci: [...sc('febbre', 'febbre-lunga', 'convulsione', 'orecchio', 'gola'), ...gd('febbre-casa')] },
  { id: 'respiro', label: 'Respiro', emoji: '🌬️', voci: [...sc('respiro', 'asma', 'soffocamento'), ...gd('distanziatore')] },
  { id: 'pancia', label: 'Pancia', emoji: '🧷', voci: [...sc('pancia', 'stipsi', 'pipi'), ...gd('urinocoltura')] },
  { id: 'pelle', label: 'Pelle', emoji: '🧴', voci: sc('pelle', 'macchie', 'allergia') },
  { id: 'traumi', label: 'Traumi & Emergenze', emoji: '🚑', voci: sc('testa', 'soffocamento', 'intossicazione', 'ustioni', 'svenimento', 'convulsione', 'allergia') },
  {
    id: 'guide',
    label: 'Guide pratiche',
    emoji: '📘',
    voci: [...gd('distanziatore', 'urinocoltura', 'febbre-casa'), ...sc('soffocamento', 'intossicazione', 'stipsi', 'favismo'), ...gd('alcol-sostanze')],
  },
];

/** Nota fonti piccola nel footer (una sola volta, in fondo a ogni pagina) */
export const FOOTER_FONTI =
  'Fonti: informazioni basate sui principali studi medici e sui protocolli pediatrici dei migliori ospedali italiani. Guida educativa per genitori: non sostituisce il parere del pediatra né il 112.';

/** Trust / fonti (testo richiesto dal proprietario) */
export const TRUST_TEXT =
  'Informazioni basate sui principali e più aggiornati studi medici e sui protocolli pediatrici dei migliori ospedali italiani, controllate da un team di pediatri. Guida educativa per genitori: non sostituisce il parere del pediatra né il 112.';

export interface Approfondimento {
  titolo: string;
  testo?: string;
  lista?: string[];
}

export interface Blocco {
  /** 2–4 punti cortissimi in prima vista */
  punti: string[];
  /** Livello "Vuoi approfondire?" */
  approfondisci: Approfondimento[];
}

export interface Luce {
  /** Segnali principali, in parole semplici (per il ROSSO: tutti i segnali, anche più di 4) */
  punti: string[];
  /** Altri segnali dello stesso colore. Per il ROSSO resta vuoto (e comunque viene mostrato sempre) */
  altri: string[];
  /** Azione diversa da quella standard del semaforo (es. Centro Antiveleni) */
  azione?: string;
  /** Se true, il pulsante del blocco chiama il `contatto` della scheda invece della pediatra */
  usaContatto?: boolean;
}

export interface Contatto {
  label: string;
  /** Numero leggibile */
  numero: string;
  /** Numero per il link tel: */
  tel: string;
}

export interface SymptomSheet {
  id: SymptomId;
  title: string;
  /** Sottotitolo breve per chip e hero */
  short: string;
  area: AreaId;
  color: string;
  shadow: string;
  /** Tinta chiara per sfondi */
  tint: string;
  /** Parole "da mamma" e sinonimi per la ricerca */
  keywords: string[];
  /** Primi passi in emergenza: sempre visibili in cima alla scheda, mai collassati */
  subito?: { titolo: string; passi: string[] };
  /** Numero utile specifico della scheda (es. Centro Antiveleni) */
  contatto?: Contatto;
  cosE: Blocco;
  segnali: { rosso: Luce; arancione: Luce; verde: Luce };
  aCasa: Blocco;
  richiamare: Blocco;
  /** Scheda SOS: solo "Cos’è" + "Cosa fare subito" e blocco finale 112 / Pronto Soccorso (niente semaforo, niente card pediatra) */
  sosOnly?: boolean;
  /** Testo del blocco finale rosso nelle schede SOS */
  sosFinale?: string;
  /** Protocolli pediatrici ospedalieri da cui derivano i contenuti */
  fonte?: { protocolli: string[]; nota?: string };
}

/** Semaforo descrittivo: identico per tutte le schede (salvo `azione` specifica) */
export const SEMAFORO = {
  rosso: { label: 'Rosso', action: 'Chiama il 112 o vai al Pronto Soccorso subito' },
  arancione: { label: 'Arancione', action: 'Chiama la pediatra oggi' },
  verde: { label: 'Verde', action: 'Di solito puoi stare a casa e osservare' },
} as const;

/** Testo di riferimento ai protocolli mostrato in app */
export const NOTA_FONTI =
  'Contenuti basati sui protocolli pediatrici dei migliori ospedali italiani, adattati in linguaggio semplice. Non sostituiscono il parere del pediatra.';

/** Schede tolte dalla UI (restano nei dati): i vecchi link vengono reindirizzati alla scheda indicata */
export const SCHEDE_NASCOSTE: Partial<Record<SymptomId, SymptomId>> = { bronchiolite: 'respiro', laringite: 'respiro' };

/** Ordine: per area (come AREE), poi come definito in ciascun file */
export const SYMPTOMS: SymptomSheet[] = [
  ...SCHEDE_FEBBRE,
  ...SCHEDE_RESPIRO,
  ...SCHEDE_PANCIA,
  ...SCHEDE_PELLE,
  ...SCHEDE_TRAUMI,
  ...SCHEDE_ALTRO,
].filter((s) => !(s.id in SCHEDE_NASCOSTE));

export const SYMPTOMS_BY_ID: Record<SymptomId, SymptomSheet> = Object.fromEntries(
  SYMPTOMS.map((s) => [s.id, s]),
) as Record<SymptomId, SymptomSheet>;

export const isSymptomId = (v: string): v is SymptomId => Object.prototype.hasOwnProperty.call(SYMPTOMS_BY_ID, v);

/* ------------------------------------------------------------------ */
/* Ricerca testuale con sinonimi (solo filtro, nessuna valutazione)    */
/* ------------------------------------------------------------------ */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’'`]/g, ' ')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export interface SearchHit {
  kind: 'scheda' | 'guida';
  id: SymptomId | GuidaId;
  /** Parola chiave che ha fatto scattare la corrispondenza */
  matched: string;
}

/** Filtra TUTTE le schede e guide per parola (ignora la categoria selezionata): le più pertinenti per prime. */
export function searchSymptoms(query: string): SearchHit[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  const words = q.split(' ').filter((w) => w.length >= 3);
  const items: { kind: 'scheda' | 'guida'; id: SymptomId | GuidaId; keys: string[] }[] = [
    ...SYMPTOMS.map((s) => ({ kind: 'scheda' as const, id: s.id, keys: [s.title, s.short, ...s.keywords] })),
    ...GUIDE.map((g) => ({ kind: 'guida' as const, id: g.id, keys: [g.title, g.short, ...g.keywords] })),
  ];
  const found: { hit: SearchHit; score: number; order: number }[] = [];
  items.forEach((it, order) => {
    let best: string | null = null;
    let bestScore = 0;
    for (const k of it.keys) {
      const nk = normalize(k);
      let score = 0;
      if (nk === q) score = 4;
      else if (nk.startsWith(q)) score = 3;
      // inizio di una parola della chiave (es. "testa" in "botta in testa")
      else if (` ${nk}`.includes(` ${q}`)) score = 2;
      // a metà parola solo per ricerche lunghe (evita "ape" → "capello", "gola" → "fragola")
      else if (q.length >= 5 && nk.includes(q)) score = 1.8;
      // la frase scritta contiene la parola chiave intera (es. "il bimbo scotta")
      else if (nk.length >= 3 && ` ${q} `.includes(` ${nk} `)) score = 1.5;
      else if (words.length > 1 && words.every((w) => ` ${nk}`.includes(` ${w}`))) score = 1.2;
      if (score > bestScore) {
        bestScore = score;
        best = k;
      }
    }
    if (best) found.push({ hit: { kind: it.kind, id: it.id, matched: best }, score: bestScore, order });
  });
  return found.sort((a, b) => b.score - a.score || a.order - b.order).map((f) => f.hit);
}
