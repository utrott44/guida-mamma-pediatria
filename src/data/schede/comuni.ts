/**
 * Elementi condivisi tra le schede: colori per area, nomi dei protocolli Buzzi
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

/** Algoritmo del manuale di triage del PS Pediatrico Buzzi (IDF_BUZ_PSP_05 Rev. 02 del 20.09.2022) */
export const triage = (algoritmo: string) => `Triage in PS Pediatrico – algoritmo “${algoritmo}” (Rev. 02, 2022)`;

/** Nomi dei protocolli e dei moduli per i genitori del PS Pediatrico Buzzi usati come fonte */
export const FONTI = {
  febbreGenitori: 'IDI_BUZ_PSP_08 Gestione della febbre – consigli per i genitori (Rev. 03, 2021)',
  sepsi: 'Sepsi – protocollo PS (tabella a semaforo dei segni di allarme)',
  kawasaki: 'Malattia di Kawasaki – protocollo PS',
  misc: 'MIS-C, sindrome infiammatoria multisistemica – PDTA (Rev. 02, 2022)',
  convGenitori: 'IDI_BUZ_PSP_02 Convulsioni febbrili – raccomandazioni per i genitori (Rev. 03, 2020)',
  convProtocollo: 'Convulsioni febbrili – protocollo PS',
  otite: 'Otite media acuta – protocollo PS',
  faringo: 'Faringotonsillite acuta – protocollo PS',
  tosse: 'IDI_BUZ_PSP_18 La tosse – informazioni per i genitori (Rev. 0, 2020)',
  bronchiolite: 'Bronchiolite (2024) – IDF_BUZ_PED_14 Rev. 02 del 18.10.2023, Allegato 1 per i familiari',
  bronchioliteGenitori: 'IDI_BUZ_PSP_10 Bronchiolite – informazioni per i genitori (Rev. 0, 2020)',
  polmoniti: 'Polmoniti acquisite in comunità – protocollo PS',
  croup: 'Croup – laringotracheite (IDF_BUZ_PSP_02 Rev. 01, 2021)',
  asma: 'Asma acuto (IDF_BUZ_PSP_01 Rev. 02, 2021)',
  distanziatore: 'IDI_BUZ_PSP_05 Come utilizzare un distanziatore (Rev. 01, 2021)',
  gastroGenitori: 'IDI_BUZ_PSP_011 Raccomandazioni nella gastroenterite acuta – informativa per i genitori (Rev. 01, 2022)',
  gastro: 'Gastroenterite acuta in età pediatrica (IDF_BUZ_PSP_09 Rev. 02, 2023)',
  sanguinamento: 'Sanguinamento gastrointestinale superiore (IDF_BUZ_PSP_15 Rev. 01, 2024)',
  stipsi: 'IDI_BUZ_PSP_16 Come affrontare ed evitare la stipsi (Rev. 0, 2020)',
  urine: 'IDI_BUZ_PSP_17 Urinocoltura: come raccogliere le urine (Rev. 0, 2020)',
  ivu: 'Infezioni delle vie urinarie (IDF_BUZ_PSP_03 Rev. 00, 2021)',
  diabete: 'Chetoacidosi diabetica – protocollo PS (segni d’esordio)',
  meningite: 'Meningite batterica – protocollo PS',
  porpora: 'Porpora di Schönlein-Henoch – protocollo PS',
  anafilassi: 'Anafilassi – protocollo PS',
  traumaCranico: 'Trauma cranico minore in PS Pediatrico (IDF_BUZ_PSP_11 Rev. 02, 2023) – Allegato 1 per i genitori',
  traumaGenitori: 'IDI_BUZ_PSP_03 Trauma cranico – raccomandazioni ai genitori (Rev. 02, 2020)',
  corpoEstraneo: 'Corpo estraneo inalato (IDF_BUZ_PSP_16 Rev. 01, 2024)',
  soffocamentoGenitori: 'IDI_BUZ_PSP_13bis Soffocamento da cibo: prevenzione (Rev. 0, 2023)',
  aspirazioneGenitori: 'IDI_BUZ_PSP_13 Aspirazione di corpo estraneo – indicazioni per il domicilio (Rev. 0, 2020)',
  intossicazioni: 'IDI_BUZ_PSP_15 Intossicazioni domestiche: riconoscere segni e sintomi (Rev. 0, 2020)',
  ustioni: 'Ustioni (IDF_BUZ_CHP_01 Rev. 00, 2022)',
  sincopeGenitori: 'IDI_BUZ_PSP_12 Sincope riflessa: raccomandazioni (Rev. 0, 2020)',
  sincope: 'Sincope – protocollo PS',
  favismoGenitori: 'IDI_BUZ_PSP_04 Deficit di G6PD o favismo (Rev. 01, 2021)',
  favismo: 'Favismo – protocollo PS',
  dolore: 'Dolore in triage (IDF_BUZ_PSP_12 Rev. 01, 2023)',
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

/** Centro Antiveleni indicato nei moduli Buzzi (CAV Milano – Niguarda) */
export const CAV_MILANO = { label: 'Centro Antiveleni', numero: '02 6610 1029', tel: '+390266101029' } as const;
