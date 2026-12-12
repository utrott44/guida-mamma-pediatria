import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { clamp, parseDecimal } from '../lib/calc';
import { IconChevronDown, IconInfo, IconMinus, IconPlus } from './icons';

/* ---------------- Disclaimer ---------------- */
export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <p className="disclaimer" role="note">
      <IconInfo size={18} />
      <span>{children ?? 'Informazioni generali, non sostituiscono la visita. Testi in attesa di validazione clinica.'}</span>
    </p>
  );
}

/* ---------------- Accordion ---------------- */
interface AccordionProps {
  title: string;
  emoji?: ReactNode;
  defaultOpen?: boolean;
  accent?: string;
  /** Sottotitolo sotto il titolo (es. azione del semaforo) */
  subtitle?: ReactNode;
  /** Colore del semaforo: bordo e sfondo riconoscibili anche da chiusa */
  tone?: 'rosso' | 'arancione' | 'verde';
  children: ReactNode;
}
export function Accordion({ title, emoji, defaultOpen = false, accent, subtitle, tone, children }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <section
      className={`acc ${open ? 'is-open' : ''}${tone ? ` acc--${tone}` : ''}`}
      style={accent ? ({ '--acc': accent } as CSSProperties) : undefined}>
      <h3 className="acc__h">
        <button
          type="button"
          className="acc__btn"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
        >
          {emoji && <span className="acc__emoji" aria-hidden="true">{emoji}</span>}
          <span className="acc__title">
            {title}
            {subtitle && <span className="acc__sub">{subtitle}</span>}
          </span>
          <IconChevronDown className="acc__chev" />
        </button>
      </h3>
      <div className="acc__panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
        <div className="acc__inner">
          <div className="acc__content">{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sezione sempre aperta (non comprimibile) ---------------- */
/** Stessa grafica di un Accordion aperto, ma senza pulsante: il contenuto è sempre visibile. */
export function StaticSection({ title, emoji, accent, children }: Omit<AccordionProps, 'defaultOpen'>) {
  const id = useId();
  return (
    <section
      className="acc is-open acc--static"
      aria-labelledby={`${id}-h`}
      style={accent ? ({ '--acc': accent } as CSSProperties) : undefined}
    >
      <h3 className="acc__h acc__h--static" id={`${id}-h`}>
        {emoji && <span className="acc__emoji" aria-hidden="true">{emoji}</span>}
        <span className="acc__title">{title}</span>
      </h3>
      <div className="acc__content">{children}</div>
    </section>
  );
}

/* ---------------- Segmented toggle ---------------- */
interface SegOption<T extends string> {
  value: T;
  label: ReactNode;
  color?: string;
}
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: SegOption<T>[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={`seg__opt ${active ? 'is-active' : ''}`}
            style={active && o.color ? ({ '--seg': o.color } as CSSProperties) : undefined}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Stepper ---------------- */
export function Stepper({
  value,
  min,
  max,
  onChange,
  label,
  unit,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  unit?: string;
}) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Diminuisci ${label}`}
        disabled={value <= min}
        onClick={() => onChange(clamp(value - 1, min, max))}
      >
        <IconMinus />
      </button>
      <output className="stepper__val" aria-live="polite">
        <strong>{value}</strong>
        {unit && <span>{unit}</span>}
      </output>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Aumenta ${label}`}
        disabled={value >= max}
        onClick={() => onChange(clamp(value + 1, min, max))}
      >
        <IconPlus />
      </button>
    </div>
  );
}

/* ---------------- Slider + input numerico ---------------- */
interface RangeFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  decimals?: number;
  color?: string;
  onChange: (v: number) => void;
  hint?: ReactNode;
}
export function RangeField({ label, value, min, max, step, unit, decimals = 0, color, onChange, hint }: RangeFieldProps) {
  const id = useId();
  const fmt = (v: number) => v.toFixed(decimals).replace('.', ',');
  const [text, setText] = useState(fmt(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setText(fmt(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, focused]);

  const commit = (t: string) => {
    const n = parseDecimal(t);
    if (!Number.isNaN(n)) {
      const factor = 1 / step;
      onChange(clamp(Math.round(n * factor) / factor, min, max));
    }
  };

  const pct = ((value - min) / (max - min)) * 100;
  const bump = (dir: 1 | -1) => onChange(clamp(Math.round((value + dir * step) / step) * step, min, max));

  return (
    <div className="field" style={color ? ({ '--field': color } as CSSProperties) : undefined}>
      <div className="field__top">
        <label htmlFor={`${id}-num`} className="field__label">
          {label}
        </label>
        <div className="field__num">
          <button type="button" className="mini-btn" aria-label={`Diminuisci ${label}`} onClick={() => bump(-1)} disabled={value <= min}>
            <IconMinus size={18} />
          </button>
          <input
            id={`${id}-num`}
            className="field__input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={text}
            onFocus={(e) => {
              setFocused(true);
              e.currentTarget.select();
            }}
            onChange={(e) => {
              setText(e.target.value);
              commit(e.target.value);
            }}
            onBlur={() => {
              setFocused(false);
              setText(fmt(value));
            }}
            aria-describedby={hint ? `${id}-hint` : undefined}
          />
          <span className="field__unit">{unit}</span>
          <button type="button" className="mini-btn" aria-label={`Aumenta ${label}`} onClick={() => bump(1)} disabled={value >= max}>
            <IconPlus size={18} />
          </button>
        </div>
      </div>
      <input
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={`${label} (cursore)`}
        aria-valuetext={`${fmt(value)} ${unit}`}
        style={{ '--pct': `${pct}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="range__ends" aria-hidden="true">
        <span>
          {fmt(min)} {unit}
        </span>
        <span>
          {fmt(max)} {unit}
        </span>
      </div>
      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

/* ---------------- Titolo schermata ---------------- */
export function ScreenTitle({ kicker, title, subtitle, color }: { kicker?: string; title: string; subtitle?: string; color?: string }) {
  return (
    <div className="screen-title">
      {kicker && (
        <span className="kicker" style={color ? { background: color } : undefined}>
          {kicker}
        </span>
      )}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
