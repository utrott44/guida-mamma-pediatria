import { useCallback, useEffect, useState } from 'react';
import { addMonthsISO, todayISO, type Measurement, type Sex } from '../lib/growth';

/**
 * Dati della curva di crescita salvati SOLO in localStorage su questo dispositivo.
 * Nessun invio a server, nessun cookie.
 */
export const STORAGE_KEY = 'bimboamico.crescita.v1';

export interface GrowthData {
  sex: Sex | null;
  birthDate: string;
  measurements: Measurement[];
}

const EMPTY: GrowthData = { sex: null, birthDate: '', measurements: [] };

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

function load(): GrowthData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const d = JSON.parse(raw);
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    return {
      sex: d.sex === 'M' || d.sex === 'F' ? d.sex : null,
      birthDate: typeof d.birthDate === 'string' && iso.test(d.birthDate) ? d.birthDate : '',
      measurements: Array.isArray(d.measurements)
        ? d.measurements
            .filter((m: Measurement) => m && typeof m.date === 'string' && iso.test(m.date))
            .map((m: Measurement) => ({
              id: String(m.id ?? Math.random()),
              date: m.date,
              weightKg: num(m.weightKg),
              lengthCm: num(m.lengthCm),
              headCm: num(m.headCm),
            }))
        : [],
    };
  } catch {
    return EMPTY;
  }
}

const newId = () => Math.random().toString(36).slice(2, 10);

/** Misurazioni demo realistiche (bimba nata ~14 mesi fa, intorno al 50° percentile) */
export function demoData(sex: Sex | null): GrowthData {
  const birth = addMonthsISO(todayISO(), -14);
  const pts: [number, number, number, number][] = [
    // mese, peso kg, lunghezza cm, cranio cm
    [0, 3.3, 49.5, 34.0],
    [2, 5.4, 57.8, 38.6],
    [4, 6.6, 62.6, 40.8],
    [6, 7.5, 66.2, 42.4],
    [9, 8.4, 70.8, 43.9],
    [12, 9.1, 74.6, 45.1],
  ];
  return {
    sex: sex ?? 'F',
    birthDate: birth,
    measurements: pts.map(([m, w, l, h]) => ({ id: newId(), date: addMonthsISO(birth, m), weightKg: w, lengthCm: l, headCm: h })),
  };
}

export function useGrowthStore() {
  const [data, setData] = useState<GrowthData>(load);

  useEffect(() => {
    try {
      if (!data.sex && !data.birthDate && data.measurements.length === 0) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage non disponibile (es. navigazione privata): l'app funziona comunque */
    }
  }, [data]);

  const setSex = useCallback((sex: Sex) => setData((d) => ({ ...d, sex })), []);
  const setBirthDate = useCallback((birthDate: string) => setData((d) => ({ ...d, birthDate })), []);
  const addMeasurement = useCallback(
    (m: Omit<Measurement, 'id'>) =>
      setData((d) => ({
        ...d,
        measurements: [...d.measurements, { ...m, id: newId() }].sort((a, b) => a.date.localeCompare(b.date)),
      })),
    [],
  );
  const removeMeasurement = useCallback(
    (id: string) => setData((d) => ({ ...d, measurements: d.measurements.filter((m) => m.id !== id) })),
    [],
  );
  const loadDemo = useCallback(() => setData((d) => demoData(d.sex)), []);
  const clearAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignora */
    }
    setData(EMPTY);
  }, []);

  return { data, setSex, setBirthDate, addMeasurement, removeMeasurement, loadDemo, clearAll };
}
