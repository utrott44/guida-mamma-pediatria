import { useState } from 'react';
import { computeMilk, fmtInt, MAX_ML_DAY, ML_PER_KG, type MilkInput } from '../lib/calc';
import { RangeField, ScreenTitle, Segmented, Stepper } from '../components/ui';
import { IconInfo, IconLock } from '../components/icons';

export function MilkScreen() {
  const [input, setInput] = useState<MilkInput>({
    weightKg: 5,
    meals: 6,
    mode: 'formula',
    mixedBy: 'ml',
    breastMlPerMeal: 0,
    breastPercent: 50,
  });
  const set = <K extends keyof MilkInput>(k: K, v: MilkInput[K]) => setInput((s) => ({ ...s, [k]: v }));
  const r = computeMilk(input);
  const mixed = input.mode === 'misto';

  return (
    <div className="screen">
      <ScreenTitle
        kicker="Latte"
        color="#FF6B6B"
        title="Calcolo Latte / Pasto"
        subtitle="Una stima orientativa di quanto latte offrire in un giorno e a ogni pasto."
      />

      <div className="card">
        <Segmented
          label="Tipo di alimentazione"
          value={input.mode}
          onChange={(v) => set('mode', v)}
          options={[
            { value: 'formula', label: <>🍼 Solo formula</>, color: '#FF6B6B' },
            { value: 'misto', label: <>🤱 Allattamento misto</>, color: '#9B72CF' },
          ]}
        />

        <RangeField
          label="Peso del bimbo"
          value={input.weightKg}
          min={2}
          max={10}
          step={0.1}
          decimals={1}
          unit="kg"
          color="#FF6B6B"
          onChange={(v) => set('weightKg', v)}
        />

        <div className="field">
          <div className="field__top">
            <span className="field__label" id="meals-label">
              Pasti al giorno
            </span>
            <Stepper label="pasti al giorno" value={input.meals} min={5} max={10} onChange={(v) => set('meals', v)} />
          </div>
        </div>

        {mixed && (
          <div className="mixed-box">
            <p className="mixed-box__title">Quanto latte materno prende, più o meno?</p>
            <Segmented
              label="Come vuoi indicare il latte materno"
              value={input.mixedBy}
              onChange={(v) => set('mixedBy', v)}
              options={[
                { value: 'ml', label: 'ml per pasto', color: '#7B53AF' },
                { value: 'percent', label: '% di copertura', color: '#7B53AF' },
              ]}
            />
            {input.mixedBy === 'ml' ? (
              <RangeField
                label="Latte materno per pasto"
                value={input.breastMlPerMeal}
                min={0}
                max={250}
                step={5}
                unit="ml"
                color="#9B72CF"
                onChange={(v) => set('breastMlPerMeal', v)}
                hint="Stima facoltativa (es. dalla doppia pesata consigliata dalla pediatra). Lascia 0 se non la conosci."
              />
            ) : (
              <RangeField
                label="Copertura del seno"
                value={input.breastPercent}
                min={0}
                max={95}
                step={5}
                unit="%"
                color="#9B72CF"
                onChange={(v) => set('breastPercent', v)}
                hint="Quanta parte del fabbisogno pensi sia coperta dal seno."
              />
            )}
          </div>
        )}
      </div>

      {/* Risultati */}
      <div className="results">
        <div className="big-num big-num--coral">
          <span className="big-num__label">Latte al giorno</span>
          <span className="big-num__value">
            {fmtInt(r.dayMid)}
            <small>ml</small>
          </span>
          <span className="big-num__range">
            range {fmtInt(r.dayLow)}–{fmtInt(r.dayHigh)} ml
          </span>
        </div>
        <div className={`big-num ${mixed ? 'big-num--lav' : 'big-num--teal'}`}>
          <span className="big-num__label">{mixed ? 'Aggiunta per pasto' : 'Per ogni pasto'}</span>
          <span className="big-num__value">
            {fmtInt(mixed ? r.addMid : r.mealMid)}
            <small>ml</small>
          </span>
          <span className="big-num__range">
            range {fmtInt(mixed ? r.addLow : r.mealLow)}–{fmtInt(mixed ? r.addHigh : r.mealHigh)} ml · {input.meals} pasti
          </span>
        </div>
      </div>

      {mixed && (
        <p className="mixed-summary">
          Pasto totale stimato ~{fmtInt(r.mealMid)} ml → aggiunta di formula ~<strong>{fmtInt(r.addMid)} ml</strong> per pasto (circa{' '}
          {fmtInt(r.addDay)} ml al giorno).
        </p>
      )}

      {r.capped && (
        <p className="notice">
          <IconInfo size={18} /> Abbiamo applicato un limite prudente di {fmtInt(MAX_ML_DAY)} ml al giorno: oltre questa quantità parlane con la
          pediatra.
        </p>
      )}

      <div className="howto">
        <h3>Come calcoliamo</h3>
        <p>
          Usiamo la regola pratica di circa <strong>{ML_PER_KG.mid} ml per kg al giorno</strong> (range {ML_PER_KG.low}–{ML_PER_KG.high}), divisa per il
          numero di pasti e arrotondata a 5 ml, con un massimo prudente di {fmtInt(MAX_ML_DAY)} ml/giorno.
          {mixed && ' In allattamento misto sottraiamo la quota stimata di latte materno.'}
        </p>
        <p className="muted">
          Ogni bimbo ha il suo appetito: segui i suoi segnali di fame e sazietà. Stima orientativa per lattanti sani, da confermare con la
          pediatra.
        </p>
      </div>

      <p className="privacy">
        <IconLock size={18} /> Calcolo fatto solo sul tuo telefono, nessun dato inviato.
      </p>
    </div>
  );
}
