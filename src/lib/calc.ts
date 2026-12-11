export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const round5 = (v: number) => Math.round(v / 5) * 5;

const nf1 = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf0 = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0 });
export const fmtKg = (v: number) => nf1.format(v);
export const fmtInt = (v: number) => nf0.format(v);

/** Converte testo con virgola o punto in numero (NaN se non valido) */
export function parseDecimal(text: string): number {
  const t = text.trim().replace(',', '.');
  if (t === '' || !/^-?\d*\.?\d*$/.test(t)) return NaN;
  return Number(t);
}

/* ------------------------------------------------------------------ */
/* Calcolo latte                                                       */
/* ------------------------------------------------------------------ */
export const ML_PER_KG = { low: 140, mid: 150, high: 160 } as const;
export const MAX_ML_DAY = 1000;

export interface MilkInput {
  weightKg: number;
  meals: number;
  mode: 'formula' | 'misto';
  mixedBy: 'ml' | 'percent';
  breastMlPerMeal: number;
  breastPercent: number;
}

export interface MilkResult {
  dayMid: number;
  dayLow: number;
  dayHigh: number;
  mealMid: number;
  mealLow: number;
  mealHigh: number;
  /** Solo in misto: aggiunta di formula per pasto */
  addMid: number;
  addLow: number;
  addHigh: number;
  addDay: number;
  capped: boolean;
}

export function computeMilk(i: MilkInput): MilkResult {
  const w = Math.max(0, i.weightKg);
  const day = (mlKg: number) => Math.min(mlKg * w, MAX_ML_DAY);
  const rawMid = day(ML_PER_KG.mid);
  const rawLow = day(ML_PER_KG.low);
  const rawHigh = day(ML_PER_KG.high);
  const meals = clamp(Math.round(i.meals), 1, 12);

  const perMeal = (d: number) => d / meals;
  const add = (meal: number) => {
    if (i.mode === 'formula') return meal;
    if (i.mixedBy === 'percent') return Math.max(0, meal * (1 - clamp(i.breastPercent, 0, 100) / 100));
    return Math.max(0, meal - Math.max(0, i.breastMlPerMeal));
  };

  const addMidRaw = add(perMeal(rawMid));
  return {
    dayMid: round5(rawMid),
    dayLow: round5(rawLow),
    dayHigh: round5(rawHigh),
    mealMid: round5(perMeal(rawMid)),
    mealLow: round5(perMeal(rawLow)),
    mealHigh: round5(perMeal(rawHigh)),
    addMid: round5(addMidRaw),
    addLow: round5(add(perMeal(rawLow))),
    addHigh: round5(add(perMeal(rawHigh))),
    addDay: round5(addMidRaw * meals),
    capped: ML_PER_KG.high * w > MAX_ML_DAY,
  };
}
