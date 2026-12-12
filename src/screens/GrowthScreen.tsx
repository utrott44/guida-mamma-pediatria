import { useMemo, useState, type CSSProperties, type FormEvent } from 'react';
import { GrowthChart, BAND_LEGEND } from '../components/GrowthChart';
import { ScreenTitle, Segmented } from '../components/ui';
import { IconCalendar, IconClose, IconInfo, IconLock, IconPlus } from '../components/icons';
import { useGrowthStore } from '../hooks/useGrowthStore';
import { parseDecimal } from '../lib/calc';
import {
  WHO_SOURCE_LABEL,
  WHO_SOURCE_URL,
  ageInMonths,
  ageLabel,
  ageShort,
  bandFor,
  bmi,
  curveDef,
  pointsFor,
  rowAt,
  todayISO,
  type CurveKind,
  type Sex,
  type Span,
} from '../lib/growth';

type ChipId = 'wfa' | 'hfa' | 'hcfa' | 'third';

const RESULT_COLORS = ['#FFB703', '#FFB703', '#2EC4B6', '#00B8D4', '#9B72CF', '#9B72CF'];
const nf1 = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmtDate = (iso: string) => iso.split('-').reverse().join('/');
const fmtDateShort = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y.slice(2)}`;
};

export function GrowthScreen() {
  const store = useGrowthStore();
  const { sex, birthDate, measurements } = store.data;
  const [chip, setChip] = useState<ChipId>('wfa');

  const today = todayISO();
  const ready = !!sex && !!birthDate;
  const lastM = measurements[measurements.length - 1];
  // Età di riferimento: ultima misurazione, altrimenti oggi
  const refAge = birthDate ? ageInMonths(birthDate, lastM?.date ?? today) : 0;
  const thirdKind: CurveKind = refAge < 24 ? 'wfl' : 'bmi';
  const kind: CurveKind = chip === 'third' ? thirdKind : chip;
  const accent = sex === 'M' ? '#00B8D4' : '#FF6B6B';

  // Vista automatica: 0–2 anni finché il bimbo è piccolo, 0–5 anni dopo (modificabile)
  const autoSpan: Span = refAge < 22 ? 'short' : 'full';
  const [spanChoice, setSpanChoice] = useState<Span | null>(null);
  const span: Span = spanChoice ?? autoSpan;
  const canZoom = kind !== 'bmi';
  const def = useMemo(() => curveDef(kind, sex ?? 'F', canZoom ? span : 'full'), [kind, sex, span, canZoom]);
  const points = useMemo(() => (birthDate ? pointsFor(def, birthDate, measurements) : []), [def, birthDate, measurements]);
  const hiddenPoints = useMemo(
    () => (birthDate && canZoom && span === 'short' ? pointsFor(curveDef(kind, sex ?? 'F', 'full'), birthDate, measurements).length - points.length : 0),
    [birthDate, canZoom, span, kind, sex, measurements, points.length],
  );
  const last = points[points.length - 1];
  const row = last ? rowAt(def, last.x) : null;
  const band = last && row ? bandFor(row, last.y, def.peers) : null;

  const chips: { id: ChipId; label: string; color: string }[] = [
    { id: 'wfa', label: 'Peso/età', color: '#FF6B6B' },
    { id: 'hfa', label: 'Altezza/età', color: '#00B8D4' },
    { id: 'hcfa', label: 'Cranio/età', color: '#9B72CF' },
    { id: 'third', label: thirdKind === 'wfl' ? 'Peso/lunghezza' : 'BMI/età', color: '#2EC4B6' },
  ];

  const onDemo = () => {
    if (measurements.length && !window.confirm('Sostituire le misurazioni attuali con i dati di esempio?')) return;
    store.loadDemo();
    setChip('wfa');
    setSpanChoice(null);
  };
  const onClear = () => {
    if (window.confirm('Cancellare tutti i dati della crescita salvati su questo dispositivo? L’operazione non si può annullare.')) store.clearAll();
  };

  const lastLabel = last
    ? `${fmtDate(last.date)} · ${ageLabel(birthDate, last.date)}${kind === 'wfl' ? ` · ${nf1.format(last.x)} cm` : ''}`
    : '';

  return (
    <div className="screen">
      <ScreenTitle
        kicker="Crescita 0–5 anni"
        color="#9B72CF"
        title="Curva di Crescita OMS"
        subtitle="Inserisci le misurazioni del tuo bimbo (anche quelle del libretto) e guarda la sua curva crescere."
      />
      <p className="who-badge">
        <span aria-hidden="true">✅</span> <strong>Curve ufficiali OMS (WHO)</strong> · Child Growth Standards 2006, percentili P3–P97
      </p>

      {/* Profilo bimbo */}
      <div className="card">
        <Segmented<Sex>
          label="Sesso del bambino"
          value={sex ?? ('' as Sex)}
          onChange={store.setSex}
          options={[
            { value: 'F', label: <>👧 Femmina</>, color: '#FF6B6B' },
            { value: 'M', label: <>👦 Maschio</>, color: '#00B8D4' },
          ]}
        />
        <label className="text-field">
          <span>Data di nascita</span>
          <input type="date" value={birthDate} max={today} onChange={(e) => store.setBirthDate(e.target.value)} />
        </label>
        {birthDate && (
          <p className="age-badge">
            <IconCalendar size={18} /> Oggi ha <strong>{ageLabel(birthDate, today)}</strong>
          </p>
        )}
      </div>

      {!ready && (
        <div className="empty-card">
          <p>
            <strong>Per iniziare</strong> scegli sesso e data di nascita, poi aggiungi le misurazioni. Vuoi prima vedere come funziona?
          </p>
          <button type="button" className="btn btn--teal" onClick={onDemo}>
            ✨ Carica esempio
          </button>
        </div>
      )}

      {ready && (
        <>
          {/* Scelta curva */}
          <div className="curve-chips" role="tablist" aria-label="Tipo di curva">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={chip === c.id}
                className={`curve-chip ${chip === c.id ? 'is-active' : ''}`}
                style={{ '--c': c.color } as CSSProperties}
                onClick={() => setChip(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          {chip === 'third' && (
            <p className="chip-note">
              <IconInfo size={16} />
              {thirdKind === 'wfl'
                ? 'Sotto i 2 anni si usa il peso in rapporto alla lunghezza.'
                : 'Dai 2 anni si usa il BMI, calcolato qui da peso e altezza.'}
            </p>
          )}

          <div className="card card--chart" role="tabpanel">
            <div className="chart-head">
              <h3 className="chart-title">
                {def.title} · {sex === 'M' ? 'maschi' : 'femmine'}
              </h3>
              {canZoom && (
                <div className="span-toggle" role="group" aria-label="Intervallo del grafico">
                  {(['short', 'full'] as Span[]).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      aria-pressed={span === sp}
                      className={span === sp ? 'is-active' : ''}
                      onClick={() => setSpanChoice(sp)}
                    >
                      {sp === 'short' ? (kind === 'wfl' ? '45–95 cm' : '0–2 anni') : kind === 'wfl' ? '45–110 cm' : '0–5 anni'}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="chart-wrap">
              <GrowthChart
                def={def}
                points={points}
                accent={accent}
                ariaLabel={`Grafico OMS ${def.title}. ${points.length} misurazioni nel grafico.${band ? ` Ultimo punto ${band.text}.` : ''}`}
              />
              {points.length === 0 && (
                <div className="chart-empty">
                  <p>
                    {kind === 'wfl'
                      ? 'Servono peso e lunghezza nella stessa misurazione (sotto i 2 anni).'
                      : kind === 'bmi'
                        ? 'Servono peso e altezza nella stessa misurazione (dai 2 anni).'
                        : 'Nessuna misurazione per questa curva: aggiungine una qui sotto.'}
                  </p>
                </div>
              )}
            </div>
            {hiddenPoints > 0 && (
              <p className="chart-hint-more">
                {hiddenPoints} {hiddenPoints === 1 ? 'misurazione è' : 'misurazioni sono'} fuori da questa vista:{' '}
                <button type="button" className="link-btn" onClick={() => setSpanChoice('full')}>
                  allarga il grafico
                </button>
              </p>
            )}
            <ul className="legend" aria-label="Legenda">
              {BAND_LEGEND.map((l) => (
                <li key={l.label}>
                  <span style={{ background: l.color }} aria-hidden="true" />
                  {l.label}
                </li>
              ))}
              <li>
                <span className="legend__p50" aria-hidden="true" />
                50°
              </li>
              <li>
                <span className="legend__kid" style={{ background: accent }} aria-hidden="true" />
                il tuo bimbo
              </li>
            </ul>
          </div>

          {band && last && (
            <div className="result-card" style={{ '--c': RESULT_COLORS[band.index] } as CSSProperties} aria-live="polite">
              <span className="result-card__kicker">Ultima misurazione · {lastLabel}</span>
              <p className="result-card__big">
                {kind === 'bmi' ? (
                  <>
                    BMI calcolato <strong className="nowrap">{nf1.format(last.y)} kg/m²</strong>: si trova{' '}
                  </>
                ) : (
                  <>
                    {nf1.format(last.y)} {def.unit}: si trova{' '}
                  </>
                )}
                <strong>{band.text}</strong>
              </p>
              <p className="result-card__explain">{band.explain}</p>
              <p className="result-card__note">
                Un singolo punto dice poco: conta soprattutto come la linea prosegue nel tempo, che la pediatra valuta ai bilanci di salute.
              </p>
            </div>
          )}

          <MeasurementForm birthDate={birthDate} today={today} onAdd={store.addMeasurement} />

          {/* Tabella misurazioni */}
          <section className="card meas" aria-labelledby="meas-title">
            <div className="meas__head">
              <h3 id="meas-title">Misurazioni ({measurements.length})</h3>
              <button type="button" className="btn btn--ghost btn--sm" onClick={onDemo}>
                ✨ Carica esempio
              </button>
            </div>
            {measurements.length === 0 ? (
              <p className="muted">Ancora nessuna misurazione. Aggiungine una o carica l’esempio.</p>
            ) : (
              <div className="meas__scroll">
                <table className="meas__table">
                  <thead>
                    <tr>
                      <th scope="col">Data</th>
                      <th scope="col">Età</th>
                      <th scope="col">kg</th>
                      <th scope="col">cm</th>
                      <th scope="col">Cranio</th>
                      <th scope="col">
                        <span className="sr-only">Elimina</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...measurements].reverse().map((m) => {
                      const age = ageInMonths(birthDate, m.date);
                      const showBmi = age >= 24 && m.weightKg != null && m.lengthCm != null;
                      return (
                        <tr key={m.id} className={m.id === lastM?.id ? 'is-last' : ''}>
                          <td>{fmtDateShort(m.date)}</td>
                          <td>{ageShort(birthDate, m.date)}</td>
                          <td>{m.weightKg != null ? nf1.format(m.weightKg) : '–'}</td>
                          <td>
                            {m.lengthCm != null ? nf1.format(m.lengthCm) : '–'}
                            {showBmi && <small className="bmi">BMI {nf1.format(bmi(m.weightKg!, m.lengthCm!))}</small>}
                          </td>
                          <td>{m.headCm != null ? nf1.format(m.headCm) : '–'}</td>
                          <td>
                            <button
                              type="button"
                              className="meas__del"
                              aria-label={`Elimina misurazione del ${fmtDate(m.date)}`}
                              onClick={() => store.removeMeasurement(m.id)}
                            >
                              <IconClose size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      <div className="local-data">
        <p className="privacy">
          <IconLock size={18} /> Calcolo fatto solo sul tuo telefono, nessun dato inviato.
        </p>
        <p className="local-data__note">
          I dati restano solo su questo dispositivo (memoria locale del browser). Nessun account, nessun server.
        </p>
        <button type="button" className="btn btn--danger-ghost btn--block" onClick={onClear}>
          🗑️ Cancella tutti i dati locali
        </button>
      </div>

      <p className="source">
        {WHO_SOURCE_LABEL}{' '}
        <a href={WHO_SOURCE_URL} target="_blank" rel="noopener noreferrer">
          WHO Child Growth Standards
        </a>
        . Lunghezza misurata sdraiato fino a 24 mesi, altezza in piedi dopo. Le curve sono uno strumento orientativo e non sostituiscono la
        valutazione della pediatra.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form nuova misurazione                                              */
/* ------------------------------------------------------------------ */
const LIMITS = {
  weight: [0.5, 40],
  length: [35, 130],
  head: [25, 60],
} as const;

function MeasurementForm({
  birthDate,
  today,
  onAdd,
}: {
  birthDate: string;
  today: string;
  onAdd: (m: { date: string; weightKg?: number; lengthCm?: number; headCm?: number }) => void;
}) {
  const [date, setDate] = useState(today);
  const [w, setW] = useState('');
  const [l, setL] = useState('');
  const [h, setH] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);

  const age = date && birthDate ? ageInMonths(birthDate, date) : 0;
  const lengthLabel = age < 24 ? 'Lunghezza (sdraiato)' : 'Altezza (in piedi)';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOk(false);
    if (!date) return setError('Inserisci la data della misurazione.');
    if (date < birthDate) return setError('La data è precedente alla nascita.');
    if (date > today) return setError('La data non può essere nel futuro.');
    const parse = (t: string, [min, max]: readonly [number, number], name: string): number | undefined | string => {
      if (!t.trim()) return undefined;
      const n = parseDecimal(t);
      if (Number.isNaN(n)) return `${name}: scrivi un numero (es. 7,5).`;
      if (n < min || n > max) return `${name}: valore fuori dall’intervallo ${min}–${max}.`;
      return Math.round(n * 100) / 100;
    };
    const weightKg = parse(w, LIMITS.weight, 'Peso');
    const lengthCm = parse(l, LIMITS.length, 'Lunghezza/altezza');
    const headCm = parse(h, LIMITS.head, 'Circonferenza cranica');
    const err = [weightKg, lengthCm, headCm].find((v) => typeof v === 'string');
    if (err) return setError(err as string);
    if (weightKg == null && lengthCm == null && headCm == null) return setError('Inserisci almeno un valore: peso, lunghezza o cranio.');
    onAdd({ date, weightKg: weightKg as number | undefined, lengthCm: lengthCm as number | undefined, headCm: headCm as number | undefined });
    setW('');
    setL('');
    setH('');
    setError('');
    setOk(true);
  };

  return (
    <form className="card add-meas" onSubmit={submit} noValidate>
      <h3>Aggiungi misurazione</h3>
      <label className="text-field">
        <span>Data</span>
        <input type="date" value={date} min={birthDate} max={today} onChange={(e) => setDate(e.target.value)} required />
        {birthDate && date && date >= birthDate && <small className="hint">Età: {ageLabel(birthDate, date)}</small>}
      </label>
      <div className="add-meas__grid">
        <label className="text-field">
          <span>Peso</span>
          <span className="unit-input">
            <input inputMode="decimal" autoComplete="off" placeholder="7,5" value={w} onChange={(e) => setW(e.target.value)} />
            <em>kg</em>
          </span>
        </label>
        <label className="text-field">
          <span>{lengthLabel}</span>
          <span className="unit-input">
            <input inputMode="decimal" autoComplete="off" placeholder="68" value={l} onChange={(e) => setL(e.target.value)} />
            <em>cm</em>
          </span>
        </label>
        <label className="text-field">
          <span>Circonferenza cranica</span>
          <span className="unit-input">
            <input inputMode="decimal" autoComplete="off" placeholder="43" value={h} onChange={(e) => setH(e.target.value)} />
            <em>cm</em>
          </span>
        </label>
      </div>
      <p className="muted">Tutti i valori sono facoltativi: basta la data e almeno una misura.</p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {ok && !error && (
        <p className="form-ok" role="status">
          Misurazione aggiunta! 🎉
        </p>
      )}
      <button type="submit" className="btn btn--teal btn--block">
        <IconPlus size={20} /> Aggiungi misurazione
      </button>
    </form>
  );
}
