/**
 * Elementi condivisi tra le schede: colori per area, nomi dei protocolli pediatrici ospedalieri
 * citati come fonte e il promemoria "cosa tenere pronto quando chiami".
 */
import type { Approfondimento, AreaId } from '../symptoms';

/** Palette Pop Color-Block: un colore per area, uguale a quello delle 6 schede storiche */
export const COLORI: Record<AreaId, { color: string; shadow: string; tint: string }> = {
  febbre: { color: '#00B8D4', shadow: '#0093AA', tint: '#E3F8FB' },
  respiro: { color: '#FFB703', shadow: '#D99A00', tint: '#FFF5DA' },
  pancia: { color: '#9B72CF', shadow: '#7B53AF', tint: '#F1EAFA' },
  pelle: { color: '#B388EB', shadow: '#9068C9', tint: '#F5EEFD' },
  traumi: { color: '#FF6B6B', shadow: '#D94F4F', tint: '#FFECEC' },
  altro: { color: '#2EC4B6', shadow: '#20A094', tint: '#E2F7F5' },
};

/** Algoritmo del manuale di triage del PS Pediatrico (Rev. 02 del 20.09.2022) */
export const triage = (algoritmo: string) => `Triage in PS Pediatrico – algoritmo “${algoritmo}” (Rev. 02, 2022)`;

/** Nomi dei protocolli e dei moduli per i genitori usati come fonte */
export const FONTI = {
  febbreGenitori: 'Gestione della febbre – consigli per i genitori (Rev. 03, 2021)',
  sepsi: 'Sepsi – protocollo PS (tabella a semaforo dei segni di allarme)',
  kawasaki: 'Malattia di Kawasaki – protocollo PS',
  misc: 'MIS-C, sindrome infiammatoria multisistemica – PDTA (Rev. 02, 2022)',
  convGenitori: 'Convulsioni febbrili – raccomandazioni per i genitori (Rev. 03, 2020)',
  convProtocollo: 'Convulsioni febbrili – protocollo PS',
  otite: 'Otite media acuta – protocollo PS',
  faringo: 'Faringotonsillite acuta – protocollo PS',
  tosse: 'La tosse – informazioni per i genitori (Rev. 0, 2020)',
  bronchiolite: 'Bronchiolite – Rev. 02 del 18.10.2023, Allegato 1 per i familiari',
  bronchioliteGenitori: 'Bronchiolite – informazioni per i genitori (Rev. 0, 2020)',
  polmoniti: 'Polmoniti acquisite in comunità – protocollo PS',
  croup: 'Croup – laringotracheite (Rev. 01, 2021)',
  asma: 'Asma acuto (Rev. 02, 2021)',
  distanziatore: 'Come utilizzare un distanziatore (Rev. 01, 2021)',
  gastroGenitori: 'Raccomandazioni nella gastroenterite acuta – informativa per i genitori (Rev. 01, 2022)',
  gastro: 'Gastroenterite acuta in età pediatrica (Rev. 02, 2023)',
  sanguinamento: 'Sanguinamento gastrointestinale superiore (Rev. 01, 2024)',
  stipsi: 'Come affrontare ed evitare la stipsi (Rev. 0, 2020)',
  urine: 'Urinocoltura: come raccogliere le urine (Rev. 0, 2020)',
  ivu: 'Infezioni delle vie urinarie (Rev. 00, 2021)',
  diabete: 'Chetoacidosi diabetica – protocollo PS (segni d’esordio)',
  meningite: 'Meningite batterica – protocollo PS',
  porpora: 'Porpora di Schönlein-Henoch – protocollo PS',
  anafilassi: 'Anafilassi – protocollo PS',
  traumaCranico: 'Trauma cranico minore in PS Pediatrico (Rev. 02, 2023) – Allegato 1 per i genitori',
  traumaGenitori: 'Trauma cranico – raccomandazioni ai genitori (Rev. 02, 2020)',
  corpoEstraneo: 'Corpo estraneo inalato (Rev. 01, 2024)',
  soffocamentoGenitori: 'Soffocamento da cibo: prevenzione (Rev. 0, 2023)',
  aspirazioneGenitori: 'Aspirazione di corpo estraneo – indicazioni per il domicilio (Rev. 0, 2020)',
  intossicazioni: 'Intossicazioni domestiche: riconoscere segni e sintomi (Rev. 0, 2020)',
  ustioni: 'Ustioni (Rev. 00, 2022)',
  sincopeGenitori: 'Sincope riflessa: raccomandazioni (Rev. 0, 2020)',
  sincope: 'Sincope – protocollo PS',
  favismoGenitori: 'Deficit di G6PD o favismo (Rev. 01, 2021)',
  favismo: 'Favismo – protocollo PS',
  dolore: 'Dolore in triage (Rev. 01, 2023)',
} as const;

/** Cosa tenere a portata di mano quando chiami: uguale per tutte le schede */
export const PRONTA_PER_LA_TELEFONATA: Approfondimento = {
  titolo: 'Cosa tenere pronto quando chiami',
  lista: [
    'Da quanto tempo va avanti',
    'Quanto beve e quanti pannolini bagna',
    'La temperatura, se l’hai misurata, e l’ora',
    'Eventuali medicine già date, con l’orario',
    'Una foto o un breve video, se può aiutare',
  ],
};

/** Centro Antiveleni indicato nei moduli informativi (CAV Milano – Niguarda) */
export const CAV_MILANO = { label: 'Centro Antiveleni', numero: '02 6610 1029', tel: '+390266101029' } as const;
