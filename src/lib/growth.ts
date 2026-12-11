import type { PercentileRow } from '../data/who/types';
import { WEIGHT_FOR_AGE } from '../data/who/weightForAge';
import { HEIGHT_FOR_AGE, LENGTH_FOR_AGE } from '../data/who/lengthHeightForAge';
import { WEIGHT_FOR_LENGTH, WFL_START_CM, WFL_STEP_CM } from '../data/who/weightForLength';
import { BMI_FOR_AGE } from '../data/who/bmiForAge';
import { HEAD_FOR_AGE } from '../data/who/headForAge';

export type Sex = 'M' | 'F';
export const PERCENTILES = [3, 15, 50, 85, 97] as const;
export const DAYS_PER_MONTH = 30.4375;

export const WHO_SOURCE_LABEL =
  'Fonte: OMS – WHO Child Growth Standards (2006), percentili P3–P97 calcolati dai parametri LMS ufficiali.';
export const WHO_SOURCE_URL = 'https://www.who.int/tools/child-growth-standards/standards';

/* ------------------------------------------------------------------ */
/* Misurazioni                                                         */
/* ------------------------------------------------------------------ */
export interface Measurement {
  id: string;
  /** Data ISO YYYY-MM-DD */
  date: string;
  weightKg?: number;
  lengthCm?: number;
  headCm?: number;
}

const parseISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export const daysBetween = (fromISO: string, toISO: string) => Math.round((parseISO(toISO) - parseISO(fromISO)) / 86400000);

/** Età in mesi (decimale) = giorni / 30,4375, come nelle tabelle OMS */
export const ageInMonths = (birthISO: string, dateISO: string) => daysBetween(birthISO, dateISO) / DAYS_PER_MONTH;

export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Aggiunge mesi di calendario a una data ISO */
export function addMonthsISO(iso: string, months: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + months, 1));
  const lastDay = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
  dt.setUTCDate(Math.min(d, lastDay));
  return dt.toISOString().slice(0, 10);
}

/** Differenza di calendario: mesi compiuti + giorni rimanenti */
export function calendarDiff(birthISO: string, dateISO: string): { months: number; days: number } {
  const [y1, m1, d1] = birthISO.split('-').map(Number);
  const [y2, m2, d2] = dateISO.split('-').map(Number);
  let months = (y2 - y1) * 12 + (m2 - m1);
  if (d2 < d1) months -= 1;
  const anchor = addMonthsISO(birthISO, months);
  return { months, days: daysBetween(anchor, dateISO) };
}

/** "1 anno e 2 mesi", "3 mesi", "10 giorni" (mesi di calendario compiuti) */
export function ageLabel(birthISO: string, dateISO: string): string {
  const days = daysBetween(birthISO, dateISO);
  if (days < 0) return '—';
  const { months: totalMonths } = calendarDiff(birthISO, dateISO);
  if (totalMonths < 1) return days === 0 ? 'alla nascita' : `${days} ${days === 1 ? 'giorno' : 'giorni'}`;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const y = years ? `${years} ${years === 1 ? 'anno' : 'anni'}` : '';
  const mo = months ? `${months} ${months === 1 ? 'mese' : 'mesi'}` : '';
  if (y && mo) return `${y} e ${mo}`;
  return y || mo;
}

/** Età in forma compatta per tabelle: "4m", "1a 2m", "10g" */
export function ageShort(birthISO: string, dateISO: string): string {
  const days = daysBetween(birthISO, dateISO);
  if (days < 0) return '—';
  const { months: tm } = calendarDiff(birthISO, dateISO);
  if (tm < 1) return `${days}g`;
  const y = Math.floor(tm / 12);
  const m = tm % 12;
  return y ? `${y}a${m ? ` ${m}m` : ''}` : `${m}m`;
}

export const bmi = (weightKg: number, heightCm: number) => weightKg / Math.pow(heightCm / 100, 2);

/* ------------------------------------------------------------------ */
/* Curve                                                               */
/* ------------------------------------------------------------------ */
export type CurveKind = 'wfa' | 'hfa' | 'hcfa' | 'wfl' | 'bmi';

export interface CurveSegment {
  xs: number[];
  rows: readonly PercentileRow[];
  /** Etichetta breve del tratto (es. "lunghezza", "altezza") */
  label?: string;
}

export interface CurveDef {
  kind: CurveKind;
  chip: string;
  title: string;
  xLabel: string;
  yLabel: string;
  unit: string;
  xMin: number;
  xMax: number;
  xTicks: number[];
  /** "della stessa età e sesso" / "della stessa lunghezza e sesso" */
  peers: string;
  segments: CurveSegment[];
}

const range = (from: number, to: number, step = 1) => {
  const out: number[] = [];
  for (let x = from; x <= to + 1e-9; x += step) out.push(Math.round(x * 10) / 10);
  return out;
};
const AGE_TICKS = range(0, 60, 6);

/** 'short' = vista ingrandita 0–2 anni (peso/lunghezza: 45–95 cm); 'full' = 0–5 anni */
export type Span = 'short' | 'full';

export function curveDef(kind: CurveKind, sex: Sex, span: Span = 'full'): CurveDef {
  const def = baseCurveDef(kind, sex);
  if (span === 'full' || kind === 'bmi') return def;
  const xMax = kind === 'wfl' ? 95 : 24;
  return {
    ...def,
    xMax,
    xTicks: kind === 'wfl' ? range(45, 95, 5) : range(0, 24, 3),
    segments: def.segments
      .filter((seg) => seg.xs[0] < xMax)
      .map((seg) => {
        const n = seg.xs.filter((x) => x <= xMax + 1e-9).length;
        return { ...seg, xs: seg.xs.slice(0, n), rows: seg.rows.slice(0, n), label: undefined };
      }),
  };
}

function baseCurveDef(kind: CurveKind, sex: Sex): CurveDef {
  switch (kind) {
    case 'wfa':
      return {
        kind, chip: 'Peso/età', title: 'Peso per età', xLabel: 'età (mesi)', yLabel: 'kg', unit: 'kg',
        xMin: 0, xMax: 60, xTicks: AGE_TICKS, peers: 'della stessa età e sesso',
        segments: [{ xs: range(0, 60), rows: WEIGHT_FOR_AGE[sex] }],
      };
    case 'hfa':
      return {
        kind, chip: 'Altezza/età', title: 'Lunghezza / altezza per età', xLabel: 'età (mesi)', yLabel: 'cm', unit: 'cm',
        xMin: 0, xMax: 60, xTicks: AGE_TICKS, peers: 'della stessa età e sesso',
        segments: [
          { xs: range(0, 24), rows: LENGTH_FOR_AGE[sex], label: 'sdraiato' },
          { xs: range(24, 60), rows: HEIGHT_FOR_AGE[sex], label: 'in piedi' },
        ],
      };
    case 'hcfa':
      return {
        kind, chip: 'Cranio/età', title: 'Circonferenza cranica per età', xLabel: 'età (mesi)', yLabel: 'cm', unit: 'cm',
        xMin: 0, xMax: 60, xTicks: AGE_TICKS, peers: 'della stessa età e sesso',
        segments: [{ xs: range(0, 60), rows: HEAD_FOR_AGE[sex] }],
      };
    case 'wfl':
      return {
        kind, chip: 'Peso/lunghezza', title: 'Peso per lunghezza (0–2 anni)', xLabel: 'lunghezza (cm)', yLabel: 'kg', unit: 'kg',
        xMin: 45, xMax: 110, xTicks: range(45, 110, 5), peers: 'della stessa lunghezza e sesso',
        segments: [{ xs: range(WFL_START_CM, 110, WFL_STEP_CM), rows: WEIGHT_FOR_LENGTH[sex] }],
      };
    case 'bmi':
      return {
        kind, chip: 'BMI/età', title: 'BMI per età (2–5 anni)', xLabel: 'età (mesi)', yLabel: 'kg/m²', unit: 'kg/m²',
        xMin: 24, xMax: 60, xTicks: range(24, 60, 6), peers: 'della stessa età e sesso',
        segments: [{ xs: range(24, 60), rows: BMI_FOR_AGE[sex] }],
      };
  }
}

/** Interpola linearmente i percentili alla x indicata (null se fuori dominio) */
export function rowAt(def: CurveDef, x: number): PercentileRow | null {
  // per la lunghezza/altezza: prima dei 24 mesi tratto "sdraiato", da 24 in poi "in piedi"
  const seg =
    def.segments.length > 1 ? (x < 24 ? def.segments[0] : def.segments[1]) : def.segments[0];
  const { xs, rows } = seg;
  if (x < xs[0] - 1e-9 || x > xs[xs.length - 1] + 1e-9) return null;
  let i = 0;
  while (i < xs.length - 2 && x > xs[i + 1]) i++;
  const t = xs[i + 1] === xs[i] ? 0 : (x - xs[i]) / (xs[i + 1] - xs[i]);
  const a = rows[i];
  const b = rows[i + 1] ?? a;
  return a.map((v, k) => v + (b[k] - v) * Math.max(0, Math.min(1, t))) as unknown as PercentileRow;
}

/* ------------------------------------------------------------------ */
/* Punti di una curva a partire dalle misurazioni                      */
/* ------------------------------------------------------------------ */
export interface ChartPoint {
  id: string;
  date: string;
  x: number;
  y: number;
  ageMonths: number;
}

export function pointsFor(def: CurveDef, birthISO: string, list: Measurement[]): ChartPoint[] {
  const kind = def.kind;
  const out: ChartPoint[] = [];
  for (const m of list) {
    const age = ageInMonths(birthISO, m.date);
    if (age < 0) continue;
    let x: number | null = null;
    let y: number | undefined;
    switch (kind) {
      case 'wfa':
        x = age; y = m.weightKg; break;
      case 'hfa':
        x = age; y = m.lengthCm; break;
      case 'hcfa':
        x = age; y = m.headCm; break;
      case 'wfl':
        if (age < 24 && m.lengthCm != null) { x = m.lengthCm; y = m.weightKg; }
        break;
      case 'bmi':
        if (age >= 24 && m.weightKg != null && m.lengthCm != null) { x = age; y = bmi(m.weightKg, m.lengthCm); }
        break;
    }
    if (x == null || y == null) continue;
    if (x < def.xMin || x > def.xMax) continue;
    out.push({ id: m.id, date: m.date, x, y, ageMonths: age });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/* ------------------------------------------------------------------ */
/* Fascia percentile DESCRITTIVA (nessuna etichetta diagnostica)       */
/* ------------------------------------------------------------------ */
export interface PercentileBand {
  /** 0 = sotto P3, 1 = P3–P15, … 5 = sopra P97 */
  index: number;
  text: string;
  explain: string;
}

const ilP = (p: number) => (p === 85 ? 'l’85°' : `il ${p}°`);
const sulP = (p: number) => (p === 85 ? 'sull’85°' : `sul ${p}°`);

export function bandFor(row: PercentileRow, value: number, peers: string): PercentileBand {
  const tol = (row[4] - row[0]) * 0.012; // ~1% dell'intervallo P3–P97
  for (let i = 0; i < 5; i++) {
    if (Math.abs(value - row[i]) <= tol) {
      const p = PERCENTILES[i];
      return {
        index: i + (value >= row[i] ? 1 : 0),
        text: `circa ${sulP(p)} percentile`,
        explain: `Su 100 bambini sani ${peers}, circa ${p} hanno un valore più basso.`,
      };
    }
  }
  if (value < row[0])
    return {
      index: 0,
      text: 'sotto il 3° percentile',
      explain: 'Il punto è sotto la curva più bassa del grafico: è un dato da guardare insieme alla pediatra, che valuta l’andamento nel tempo.',
    };
  if (value > row[4])
    return {
      index: 5,
      text: 'sopra il 97° percentile',
      explain: 'Il punto è sopra la curva più alta del grafico: è un dato da guardare insieme alla pediatra, che valuta l’andamento nel tempo.',
    };
  let i = 0;
  while (i < 4 && value > row[i + 1]) i++;
  const lo = PERCENTILES[i];
  const hi = PERCENTILES[i + 1];
  return {
    index: i + 1,
    text: `tra ${ilP(lo)} e ${ilP(hi)} percentile`,
    explain: `Su 100 bambini sani ${peers}, tra ${lo} e ${hi} hanno un valore più basso.`,
  };
}
