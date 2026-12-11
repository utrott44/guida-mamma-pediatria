import { config } from '../config';

export const telHref = (num: string = config.phoneTel) => `tel:${num.replace(/\s+/g, '')}`;

/** Messaggio WhatsApp diretto alla pediatra */
export const waToDoctor = (text?: string) =>
  `https://wa.me/${config.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Condivisione libera su WhatsApp (l'utente sceglie il contatto) */
export const waShare = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

/** URL base dell'app (config.siteUrl se impostato, altrimenti indirizzo corrente) */
export function appBaseUrl(): string {
  if (config.siteUrl) return config.siteUrl.replace(/\/$/, '') + '/';
  if (typeof window === 'undefined') return '';
  return window.location.origin + window.location.pathname;
}

export const appLink = (hashPath: string) => `${appBaseUrl()}#${hashPath}`;
