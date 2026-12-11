// Genera src/data/who/*.ts dalle tabelle LMS ufficiali WHO Child Growth Standards.
// Sorgente LMS: pacchetto ufficiale WHO "anthro" (data-raw/growthstandards/*.txt)
//   https://github.com/WorldHealthOrganization/anthro/tree/master/data-raw/growthstandards
// Uso: node scripts/build-who-data.mjs <cartella-con-i-file-txt>
// Percentile = M * (1 + L*S*z)^(1/L)   (se L = 0: M * exp(S*z))
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const srcDir = process.argv[2];
if (!srcDir) throw new Error('Specifica la cartella con weianthro.txt, lenanthro.txt, ...');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'src', 'data', 'who');
mkdirSync(outDir, { recursive: true });

// z esatti dei percentili 3, 15, 50, 85, 97
const Z = [-1.880794, -1.036433, 0, 1.036433, 1.880794];
const DAYS_PER_MONTH = 30.4375;

function load(file) {
  const lines = readFileSync(path.join(srcDir, file), 'utf8').trim().split(/\r?\n/);
  const head = lines[0].split('\t');
  return lines.slice(1).map((l) => {
    const c = l.split('\t');
    const o = {};
    head.forEach((h, i) => (o[h] = /^[A-Z]$/.test(c[i]) ? c[i] : Number(c[i])));
    return o;
  });
}

const pct = ({ l, m, s }) =>
  Z.map((z) => {
    const v = Math.abs(l) < 1e-9 ? m * Math.exp(s * z) : m * Math.pow(1 + l * s * z, 1 / l);
    return Math.round(v * 1000) / 1000;
  });

function byAge(rows, sex, day, loh) {
  const r = rows.find((x) => x.sex === sex && x.age === day && (!loh || x.loh === loh));
  if (!r) throw new Error(`Riga mancante sex=${sex} day=${day} ${loh ?? ''}`);
  return r;
}
const dayOf = (month) => Math.round(month * DAYS_PER_MONTH);

function monthly(rows, sex, from, to, pick = (m) => [dayOf(m), undefined]) {
  const out = [];
  for (let m = from; m <= to; m++) {
    const [d, loh] = pick(m);
    out.push(pct(byAge(rows, sex, d, loh)));
  }
  return out;
}

const fmt = (arr) => '[\n' + arr.map((r, i) => `    [${r.join(', ')}], // ${i}`).join('\n') + '\n  ]';
const fmtX = (arr, xs) => '[\n' + arr.map((r, i) => `    [${r.join(', ')}], // ${xs[i]}`).join('\n') + '\n  ]';
const HEADER = (title) => `/**
 * ${title}
 * WHO Child Growth Standards (2006) — percentili P3, P15, P50, P85, P97.
 * Valori calcolati dai parametri LMS ufficiali WHO (pacchetto "anthro"),
 * P = M·(1 + L·S·z)^(1/L). File GENERATO da scripts/build-who-data.mjs: non modificare a mano.
 */
import type { PercentileRow } from './types';
`;

const SEX = { M: 1, F: 2 };

// 1. Peso per età 0–60 mesi
{
  const rows = load('weianthro.txt');
  const body = Object.entries(SEX)
    .map(([k, s]) => `  ${k}: ${fmt(monthly(rows, s, 0, 60))}`)
    .join(',\n');
  writeFileSync(
    path.join(outDir, 'weightForAge.ts'),
    HEADER('Peso per età (kg), 0–60 mesi, un valore al mese (indice = mese).') +
      `\nexport const WEIGHT_FOR_AGE: Record<'M' | 'F', readonly PercentileRow[]> = {\n${body},\n};\n`,
  );
}

// 2. Lunghezza (0–24, sdraiato) e altezza (24–60, in piedi) per età
{
  const rows = load('lenanthro.txt');
  const len = Object.entries(SEX)
    .map(([k, s]) => `  ${k}: ${fmt(monthly(rows, s, 0, 24, (m) => [m === 24 ? 730 : dayOf(m), 'L']))}`)
    .join(',\n');
  const hei = Object.entries(SEX)
    .map(([k, s]) => {
      const xs = Array.from({ length: 37 }, (_, i) => i + 24);
      return `  ${k}: ${fmtX(monthly(rows, s, 24, 60, (m) => [m === 24 ? 731 : dayOf(m), 'H']), xs)}`;
    })
    .join(',\n');
  writeFileSync(
    path.join(outDir, 'lengthHeightForAge.ts'),
    HEADER('Lunghezza per età (cm, misurata sdraiato) 0–24 mesi e altezza per età (cm, in piedi) 24–60 mesi.') +
      `\n/** Lunghezza (sdraiato), indice = mese 0..24 */\nexport const LENGTH_FOR_AGE: Record<'M' | 'F', readonly PercentileRow[]> = {\n${len},\n};\n` +
      `\n/** Altezza (in piedi), indice 0 = 24 mesi … 36 = 60 mesi */\nexport const HEIGHT_FOR_AGE: Record<'M' | 'F', readonly PercentileRow[]> = {\n${hei},\n};\n`,
  );
}

// 3. Peso per lunghezza 45–110 cm (passo 0,5 cm)
{
  const rows = load('wflanthro.txt');
  const xs = [];
  for (let x = 45; x <= 110.0001; x += 0.5) xs.push(Math.round(x * 10) / 10);
  const body = Object.entries(SEX)
    .map(([k, s]) => {
      const data = xs.map((x) => {
        const r = rows.find((q) => q.sex === s && Math.abs(q.length - x) < 1e-6);
        if (!r) throw new Error('wfl mancante ' + x);
        return pct(r);
      });
      return `  ${k}: ${fmtX(data, xs)}`;
    })
    .join(',\n');
  writeFileSync(
    path.join(outDir, 'weightForLength.ts'),
    HEADER('Peso (kg) per lunghezza (cm), 45–110 cm ogni 0,5 cm — per i primi 2 anni.') +
      `\nexport const WFL_START_CM = 45;\nexport const WFL_STEP_CM = 0.5;\nexport const WEIGHT_FOR_LENGTH: Record<'M' | 'F', readonly PercentileRow[]> = {\n${body},\n};\n`,
  );
}

// 4. BMI per età 24–60 mesi (altezza in piedi)
{
  const rows = load('bmianthro.txt');
  const xs = Array.from({ length: 37 }, (_, i) => i + 24);
  const body = Object.entries(SEX)
    .map(([k, s]) => `  ${k}: ${fmtX(monthly(rows, s, 24, 60, (m) => [m === 24 ? 731 : dayOf(m), 'H']), xs)}`)
    .join(',\n');
  writeFileSync(
    path.join(outDir, 'bmiForAge.ts'),
    HEADER('BMI per età (kg/m²), 24–60 mesi. Indice 0 = 24 mesi … 36 = 60 mesi.') +
      `\nexport const BMI_FOR_AGE: Record<'M' | 'F', readonly PercentileRow[]> = {\n${body},\n};\n`,
  );
}

// 5. Circonferenza cranica per età 0–60 mesi
{
  const rows = load('hcanthro.txt');
  const body = Object.entries(SEX)
    .map(([k, s]) => `  ${k}: ${fmt(monthly(rows, s, 0, 60))}`)
    .join(',\n');
  writeFileSync(
    path.join(outDir, 'headForAge.ts'),
    HEADER('Circonferenza cranica per età (cm), 0–60 mesi, un valore al mese.') +
      `\nexport const HEAD_FOR_AGE: Record<'M' | 'F', readonly PercentileRow[]> = {\n${body},\n};\n`,
  );
}

writeFileSync(
  path.join(outDir, 'types.ts'),
  `/** Riga di percentili: [P3, P15, P50, P85, P97] */\nexport type PercentileRow = readonly [number, number, number, number, number];\n`,
);
console.log('✓ Dati WHO generati in src/data/who/');
