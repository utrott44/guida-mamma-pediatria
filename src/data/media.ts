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


export type MediaItem = VideoYouTube | FotoLocale;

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



const VIDEO_TEST_BICCHIERE: VideoYouTube = {
  tipo: 'youtube',
  id: 'YiBlYLUAM5M',
  titolo: 'Come fare il test del bicchiere (dal min. 1:13)',
  fonte: 'Northumbria NHS',
  descrizione: 'Il video parte dal minuto 1:13, dove viene spiegato il test del bicchiere.',
  durata: '3:59',
  start: 73,
};



const FOTO_ORTICARIA: FotoLocale = {
  tipo: 'foto',
  file: 'orticaria-bambino.jpg',
  titolo: 'Orticaria (pomfi)',
  descrizione: 'Rilievi rossi o rosati, spesso pruriginosi, che tendono a cambiare forma e sbiancano alla pressione.',
  attribuzione: 'Foto: Gzzz · CC BY-SA 4.0',
  fonteUrl: commons('Urticaria_child.jpg'),
};



const FOTO_MANI_BOCCA_PIEDI: FotoLocale = {
  tipo: 'foto',
  file: 'mani-bocca-piedi-bambino.jpg',
  titolo: 'Mani, bocca, piedi',
  descrizione:
    'Piccole vescicole o puntini su mani, piedi e attorno/dentro la bocca (spesso con febbricola e fastidio a mangiare). Esempio educativo: la valutazione spetta sempre al pediatra.',
  attribuzione: 'Foto: Ngufra · CC BY-SA 3.0',
  fonteUrl: commons('Hand_foot_and_mouth_disease_on_child_feet.jpg'),
};

const NOTA_RESPIRO =
  'Video clinico breve in inglese: guarda il movimento del torace (si capisce anche senza audio). Esempio educativo: se noti questi segni, chiama il 112 o vai in Pronto Soccorso.';

const SEZIONE_RESPIRO: SezioneMedia = {
  titolo: 'Come riconoscere i segnali di fatica respiratoria',
  nota: NOTA_RESPIRO,
  items: [VIDEO_RIENTRAMENTI_HT],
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
    items: [VIDEO_TEST_BICCHIERE],
    link: LINK_MENINGITIS_NOW,
  },
  pelle: {
    titolo: 'Esempi visivi sulla pelle',
    nota: 'Esempi educativi, non sostituiscono la visita: le eruzioni cutanee possono sembrare simili tra loro e vanno sempre valutate dal pediatra (o in Pronto Soccorso se non sbiancano al test del bicchiere).',
    items: [FOTO_ORTICARIA, FOTO_MANI_BOCCA_PIEDI],
  },
  allergia: {
    titolo: 'Esempi visivi: orticaria e pomfi',
    nota: 'Esempi educativi, non sostituiscono la visita: se insieme ai pomfi compaiono gonfiore di labbra, lingua o viso, difficoltà a respirare o il bimbo è molto abbattuto, chiama il 112.',
    items: [FOTO_ORTICARIA],
  },
};
