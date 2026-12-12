import { config } from '../config';
import { waShare } from './links';

/**
 * Unici invii di rete dell'app (FormSubmit, servizio terzo). Mai dati clinici o del bambino:
 * solo i campi passati qui (categoria + testo libero scritto dall'utente, oppure l'interesse "Chiama il pediatra").
 */
async function postJson(body: Record<string, string>): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    const res = await fetch(config.feedbackEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export type PediatraAzione = 'chiama' | 'scrivi';

export const sendPediatraInterest = (note: string, azione: PediatraAzione = 'chiama') =>
  postJson({
    _subject: `[Bimbio] Interesse funzione ${azione === 'scrivi' ? 'Scrivi' : 'Chiama'} al pediatra`,
    tipo: azione === 'scrivi' ? 'pediatra_write_interest' : 'pediatra_call_interest',
    azione,
    dettaglio: note.trim() || '(nessuna nota)',
    _captcha: 'false',
    _template: 'table',
  });

export const sendFeedback = (categoria: string, messaggio: string) =>
  postJson({
    _subject: '[Bimbio] Consiglio da un genitore',
    categoria,
    messaggio,
    _captcha: 'false',
    _template: 'table',
  });

export const feedbackMailto = (categoria: string, messaggio: string) =>
  `mailto:${config.feedbackEmail}?subject=${encodeURIComponent(`[Bimbio] ${categoria}`)}&body=${encodeURIComponent(messaggio)}`;

/** Copia negli appunti (con fallback per browser/contesti non sicuri) */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* prova il fallback */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/* ---- Condivisione tra genitori (nessun tracking) ---- */
export const shareUrl = () => window.location.origin + window.location.pathname;
export const shareText = (url: string) =>
  `Ti giro ${config.appName}, una guida pediatrica super chiara (basata sui protocolli pediatrici dei migliori ospedali italiani, più curve di crescita OMS) per quando hai mille dubbi col bimbo alle 2 di notte! È gratis e non serve registrarsi: ${url}`;

export async function shareApp(): Promise<void> {
  const url = shareUrl();
  const text = shareText(url);
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: config.appName, text, url });
      return;
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return;
    }
  }
  window.open(waShare(text), '_blank', 'noopener,noreferrer');
}

/* ---- Interesse "Chiama il pediatra" ---- */
export const INTEREST_KEY = 'bimbio.pediatra-interesse.v1';
export const OPEN_PEDIATRA_EVENT = 'bimbio:pediatra-interesse';
export const openPediatraModal = (azione: PediatraAzione = 'chiama') =>
  window.dispatchEvent(new CustomEvent<PediatraAzione>(OPEN_PEDIATRA_EVENT, { detail: azione }));
