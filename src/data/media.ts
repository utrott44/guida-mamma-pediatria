/**
 * Media educativi (video e foto) mostrati in alcune schede.
 * - Video YouTube: anteprima locale + click-to-play (nessuna richiesta a YouTube finché non si tocca "play").
 * - Foto e clip: file locali in public/media/ da Wikimedia Commons con licenza libera (attribuzione obbligatoria).
 */
import type { SymptomId } from './symptoms';

export interface VideoYouTube {
  tipo: 'youtube';
  id: string;
  titolo: string;
  fonte: string;
  descrizione: string;
  durata: string;
  /** Secondo da cui far partire il video */
  start?: number;
}

export interface FotoLocale {
  tipo: 'foto';
  file: string;
  titolo: string;
  descrizione: string;
  attribuzione: string;
  fonteUrl: string;
}

export interface ClipLocale {
  tipo: 'clip';
  file: string;
  poster: string;
  titolo: string;
  descrizione: string;
  attribuzione: string;
  fonteUrl: string;
}

export type MediaItem = VideoYouTube | FotoLocale | ClipLocale;

export interface SezioneMedia {
  titolo: string;
  nota: string;
  items: MediaItem[];
  link?: { label: string; href: string };
}

const commons = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + file;

const VIDEO_RIENTRAMENTI_HT: VideoYouTube = {
  tipo: 'youtube',
  id: 'Radr3Fr_Nro',
  titolo: 'Rientramenti del torace (0:30)',
  fonte: 'Healthier Together (NHS)',
  descrizione: 'Guarda come la pelle rientra tra le costole e sotto lo sterno mentre respira.',
  durata: '0:30',
};

const VIDEO_RIENTRAMENTI_STANFORD: VideoYouTube = {
  tipo: 'youtube',
  id: 'K_GJ2oGguyc',
  titolo: 'Rientramenti al giugulo, intercostali e sottocostali',
  fonte: 'Stanford Medicine',
  descrizione: 'Mostra i diversi punti in cui il torace rientra quando il bimbo fa fatica a respirare.',
  durata: '5:14',
};

const VIDEO_PINNE_NASALI: VideoYouTube = {
  tipo: 'youtube',
  id: 'RGkrCj0kgrw',
  titolo: 'Alitamento delle pinne nasali e dondolio del capo',
  fonte: 'Stanford Medicine',
  descrizione: 'Guarda le narici che si allargano ad ogni respiro e il movimento della testa.',
  durata: '4:23',
};

const VIDEO_TEST_BICCHIERE: VideoYouTube = {
  tipo: 'youtube',
  id: 'YiBlYLUAM5M',
  titolo: 'Come fare il test del bicchiere (dal min. 1:13)',
  fonte: 'Northumbria NHS',
  descrizione: 'Il video parte dal minuto 1:13, dove viene spiegato il test del bicchiere.',
  durata: '3:59',
  start: 73,
};

const FOTO_PETECCHIE_MACCHIE: FotoLocale = {
  tipo: 'foto',
  file: 'petecchie-gamba.jpg',
  titolo: 'Petecchie (non sbiancano alla pressione)',
  descrizione: 'Piccoli puntini rosso-violacei sotto la pelle che restano visibili anche premendo con un bicchiere.',
  attribuzione: 'Foto: James Heilman, MD · CC BY-SA 4.0',
  fonteUrl: commons('Petechia_lower_leg.jpg'),
};

const FOTO_PETECCHIE_PELLE: FotoLocale = {
  ...FOTO_PETECCHIE_MACCHIE,
  titolo: 'Petecchie (segnale d’allarme)',
  descrizione:
    'Puntini rosso-violacei che NON sbiancano premendo con un bicchiere: richiedono valutazione urgente in Pronto Soccorso.',
};

const FOTO_ORTICARIA: FotoLocale = {
  tipo: 'foto',
  file: 'orticaria-bambino.jpg',
  titolo: 'Orticaria (pomfi)',
  descrizione: 'Rilievi rossi o rosati, spesso pruriginosi, che tendono a cambiare forma e sbiancano alla pressione.',
  attribuzione: 'Foto: Gzzz · CC BY-SA 4.0',
  fonteUrl: commons('Urticaria_child.jpg'),
};

const FOTO_ROSEOLA: FotoLocale = {
  tipo: 'foto',
  file: 'roseola-bambina.jpg',
  titolo: 'Esantema virale (es. sesta malattia)',
  descrizione: 'Piccole macchie rosate diffuse, spesso comparse dopo qualche giorno di febbre; sbiancano alla pressione.',
  attribuzione: 'Foto: Pubblico dominio (Wikimedia Commons)',
  fonteUrl: commons('Roseola_on_a_21-month-old_girl.jpg'),
};

const CLIP_POMFI: ClipLocale = {
  tipo: 'clip',
  file: 'pomfi-sbiancamento.mp4',
  poster: 'pomfi-sbiancamento.jpg',
  titolo: 'Confronto: pomfi che sbiancano alla pressione',
  descrizione: 'A differenza delle petecchie, le macchie da orticaria schiariscono quando si preme.',
  attribuzione: 'Video: Doc James · CC BY-SA 4.0',
  fonteUrl: commons('BlanchingHives.webm'),
};

const NOTA_RESPIRO =
  'Video clinici brevi in inglese: guarda il movimento del torace e delle narici (si capisce anche senza audio). Esempi educativi: se noti questi segni, chiama il 112 o vai in Pronto Soccorso.';

const SEZIONE_RESPIRO: SezioneMedia = {
  titolo: 'Come riconoscere i segnali di fatica respiratoria',
  nota: NOTA_RESPIRO,
  items: [VIDEO_RIENTRAMENTI_HT, VIDEO_RIENTRAMENTI_STANFORD, VIDEO_PINNE_NASALI],
};

const LINK_MENINGITIS_NOW = {
  label: 'Guida illustrata al test del bicchiere (Meningitis Now), utile anche per la pelle scura',
  href: 'https://www.meningitisnow.org/meningitis-explained/signs-and-symptoms/glass-test/',
};

export const MEDIA_SCHEDE: Partial<Record<SymptomId, SezioneMedia>> = {
  respiro: SEZIONE_RESPIRO,
  asma: SEZIONE_RESPIRO,
  macchie: {
    titolo: 'Esempi visivi e test del bicchiere',
    nota: 'Esempi educativi, non sostituiscono la visita: se le macchie non sbiancano premendo un bicchiere trasparente, vai subito in Pronto Soccorso o chiama il 112.',
    items: [FOTO_PETECCHIE_MACCHIE, CLIP_POMFI, VIDEO_TEST_BICCHIERE],
    link: LINK_MENINGITIS_NOW,
  },
  pelle: {
    titolo: 'Esempi visivi sulla pelle',
    nota: 'Esempi educativi, non sostituiscono la visita: le eruzioni cutanee possono sembrare simili tra loro e vanno sempre valutate dal pediatra (o in Pronto Soccorso se non sbiancano al test del bicchiere).',
    items: [FOTO_ORTICARIA, FOTO_ROSEOLA, FOTO_PETECCHIE_PELLE, VIDEO_TEST_BICCHIERE],
  },
  allergia: {
    titolo: 'Esempi visivi: orticaria e pomfi',
    nota: 'Esempi educativi, non sostituiscono la visita: se insieme ai pomfi compaiono gonfiore di labbra, lingua o viso, difficoltà a respirare o il bimbo è molto abbattuto, chiama il 112.',
    items: [FOTO_ORTICARIA, CLIP_POMFI],
  },
};
