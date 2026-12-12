import { useMemo, useState, type CSSProperties } from 'react';
import { config } from '../config';
import { Mascot } from '../components/Mascot';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMapPin,
  IconMoon,
  IconPhone,
  IconSun,
  IconSunrise,
  IconWhatsApp,
} from '../components/icons';
import { waToDoctor } from '../lib/links';
import { openPediatraModal } from '../lib/feedback';
import { CallPediatraButton } from '../components/PediatraModal';

const VISIT_TYPES = [
  { id: 'controllo', label: 'Controllo / bilancio', emoji: '📏', color: '#00B8D4', shadow: '#0093AA' },
  { id: 'malattia', label: 'Visita per malattia', emoji: '🤒', color: '#FF6B6B', shadow: '#D94F4F' },
  { id: 'vaccini', label: 'Vaccini / consulenza', emoji: '💉', color: '#9B72CF', shadow: '#7B53AF' },
  { id: 'video', label: 'Videoconsulto', emoji: '📱', color: '#2EC4B6', shadow: '#20A094' },
] as const;

const SLOTS = [
  { id: 'mattina', label: 'Mattina', hint: '9:00 – 12:30', Icon: IconSunrise, color: '#FFB703', shadow: '#D99A00' },
  { id: 'pomeriggio', label: 'Pomeriggio', hint: '15:30 – 18:00', Icon: IconSun, color: '#FF6B6B', shadow: '#D94F4F' },
  { id: 'sera', label: 'Sera', hint: '18:00 – 19:30', Icon: IconMoon, color: '#9B72CF', shadow: '#7B53AF' },
] as const;

const STEPS = ['Tipo', 'Giorno', 'Orario', 'Riepilogo'];

function nextDays(n: number) {
  const out: { key: string; weekday: string; day: string; month: string; long: string; isToday: boolean }[] = [];
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push({
      key: d.toISOString().slice(0, 10),
      weekday: i === 0 ? 'Oggi' : i === 1 ? 'Domani' : d.toLocaleDateString('it-IT', { weekday: 'short' }).replace('.', ''),
      day: String(d.getDate()),
      month: d.toLocaleDateString('it-IT', { month: 'short' }).replace('.', ''),
      long: d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }),
      isToday: i === 0,
    });
  }
  return out;
}

export function PediatraScreen({ onInfo }: { onInfo: () => void }) {
  return (
    <div className="screen">
      <section className="profile" aria-label="La tua pediatra">
        <span className="tile__dots" aria-hidden="true" />
        <div className="profile__avatar">
          <Mascot size={92} label="Dottor Orsetto, la mascotte dello studio" />
        </div>
        <div className="profile__info">
          <span className="profile__kicker">La tua pediatra</span>
          <h2>{config.doctorFullName}</h2>
          <p>{config.doctorRole}</p>
        </div>
        <ul className="profile__meta">
          <li>
            <IconMapPin size={18} /> {config.studioAddress}
          </li>
          <li>
            <IconClock size={18} /> {config.studioHours}
          </li>
        </ul>
      </section>

      <div className="btn-stack">
        <CallPediatraButton className="btn btn--coral btn--block btn--lg">
          <IconPhone /> Chiama la pediatra
          <small>{config.phoneDisplay}</small>
        </CallPediatraButton>
        <a
          className="btn btn--wa btn--block btn--lg"
          href={waToDoctor(`Buongiorno ${config.doctorName}, `)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconWhatsApp /> Scrivi su WhatsApp
        </a>
      </div>

      <button type="button" className="faq-link" onClick={onInfo}>
        <span className="faq-link__emoji" aria-hidden="true">💡</span>
        <span>
          <strong>FAQ &amp; Consigli sull’app</strong>
          <small>Come salvarla sul telefono, da dove arrivano le informazioni, i tuoi suggerimenti</small>
        </span>
        <IconArrowRight size={20} />
      </button>

      <Booking />

      <section className="useful" aria-labelledby="useful-title">
        <h3 id="useful-title">Numeri utili</h3>
        <a className="useful__row useful__row--red" href="tel:112">
          <span className="useful__num">112</span>
          <span className="useful__txt">
            <strong>Emergenza</strong>
            <small>Numero unico europeo, sempre attivo</small>
          </span>
          <IconPhone />
        </a>
        <a className="useful__row useful__row--lav" href="tel:116117">
          <span className="useful__num">116117</span>
          <span className="useful__txt">
            <strong>Guardia medica</strong>
            <small>Continuità assistenziale: notti, weekend e festivi (dove attivo)</small>
          </span>
          <IconPhone />
        </a>
        <button type="button" className="useful__row useful__row--teal useful__row--btn" onClick={() => openPediatraModal('chiama')}>
          <span className="useful__num useful__num--sm">Studio</span>
          <span className="useful__txt">
            <strong>{config.doctorName}</strong>
            <small>{config.phoneDisplay}</small>
          </span>
          <IconPhone />
        </button>
      </section>
    </div>
  );
}

function Booking() {
  const days = useMemo(() => nextDays(7), []);
  const [step, setStep] = useState(0);
  const [type, setType] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [childName, setChildName] = useState('');
  const [note, setNote] = useState('');

  const typeObj = VISIT_TYPES.find((t) => t.id === type);
  const dayObj = days.find((d) => d.key === day);
  const slotObj = SLOTS.find((s) => s.id === slot);

  const canNext = (step === 0 && type) || (step === 1 && day) || (step === 2 && slot);

  const message = [
    `Buongiorno ${config.doctorName},`,
    `vorrei richiedere una visita tramite ${config.appName}:`,
    `• Tipo: ${typeObj?.label ?? '-'}`,
    `• Giorno preferito: ${dayObj?.long ?? '-'}`,
    `• Fascia oraria: ${slotObj ? `${slotObj.label} (${slotObj.hint})` : '-'}`,
    childName.trim() ? `• Bimbo/a: ${childName.trim()}` : '',
    note.trim() ? `• Nota: ${note.trim()}` : '',
    '',
    'Resto in attesa di conferma. Grazie!',
  ]
    .filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== ''))
    .join('\n');

  const reset = () => {
    setStep(0);
    setType(null);
    setDay(null);
    setSlot(null);
    setChildName('');
    setNote('');
  };

  return (
    <section className="booking card" aria-labelledby="booking-title">
      <div className="booking__head">
        <IconCalendar size={26} />
        <div>
          <h3 id="booking-title">Prenota una visita</h3>
          <p>La richiesta parte su WhatsApp: la pediatra ti confermerà l’orario.</p>
        </div>
      </div>

      <ol className="steps" aria-label="Avanzamento prenotazione">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? 'is-done' : i === step ? 'is-current' : ''} aria-current={i === step ? 'step' : undefined}>
            <span className="steps__dot">{i < step ? <IconCheck size={14} /> : i + 1}</span>
            <span className="steps__label">{s}</span>
          </li>
        ))}
      </ol>

      <div className="booking__body" key={step}>
        {step === 0 && (
          <fieldset>
            <legend>Che tipo di visita?</legend>
            <div className="choice-grid">
              {VISIT_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`choice ${type === t.id ? 'is-selected' : ''}`}
                  style={{ '--c': t.color, '--s': t.shadow } as CSSProperties}
                  aria-pressed={type === t.id}
                  onClick={() => {
                    setType(t.id);
                    setStep(1);
                  }}
                >
                  <span className="choice__emoji" aria-hidden="true">
                    {t.emoji}
                  </span>
                  {t.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend>Quale giorno preferisci?</legend>
            <div className="day-chips">
              {days.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  className={`day-chip ${day === d.key ? 'is-selected' : ''}`}
                  aria-pressed={day === d.key}
                  aria-label={d.long}
                  onClick={() => {
                    setDay(d.key);
                    setStep(2);
                  }}
                >
                  <span className="day-chip__wd">{d.weekday}</span>
                  <span className="day-chip__d">{d.day}</span>
                  <span className="day-chip__m">{d.month}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>In che fascia oraria?</legend>
            <div className="slot-list">
              {SLOTS.map(({ id, label, hint, Icon, color, shadow }) => (
                <button
                  key={id}
                  type="button"
                  className={`slot ${slot === id ? 'is-selected' : ''}`}
                  style={{ '--c': color, '--s': shadow } as CSSProperties}
                  aria-pressed={slot === id}
                  onClick={() => {
                    setSlot(id);
                    setStep(3);
                  }}
                >
                  <span className="slot__icon">
                    <Icon size={26} />
                  </span>
                  <span className="slot__txt">
                    <strong>{label}</strong>
                    <small>{hint}</small>
                  </span>
                  {slot === id && <IconCheck size={20} />}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <div className="summary">
            <ul className="summary__list">
              <li>
                <span>Tipo</span>
                <strong>
                  {typeObj?.emoji} {typeObj?.label}
                </strong>
                <button type="button" className="link-btn" onClick={() => setStep(0)}>
                  Modifica
                </button>
              </li>
              <li>
                <span>Giorno</span>
                <strong>{dayObj?.long}</strong>
                <button type="button" className="link-btn" onClick={() => setStep(1)}>
                  Modifica
                </button>
              </li>
              <li>
                <span>Fascia</span>
                <strong>
                  {slotObj?.label} · {slotObj?.hint}
                </strong>
                <button type="button" className="link-btn" onClick={() => setStep(2)}>
                  Modifica
                </button>
              </li>
            </ul>
            <label className="text-field">
              <span>Nome del bimbo/a (facoltativo)</span>
              <input value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={40} autoComplete="off" placeholder="es. Sofia" />
            </label>
            <label className="text-field">
              <span>Una nota breve (facoltativa)</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} rows={2} placeholder="es. bilancio dei 6 mesi" />
            </label>
            <details className="preview">
              <summary>Anteprima del messaggio</summary>
              <pre>{message}</pre>
            </details>
            <a className="btn btn--wa btn--block btn--lg" href={waToDoctor(message)} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp /> Invia richiesta su WhatsApp
            </a>
            <p className="muted center">Nessun dato viene salvato: il messaggio parte solo dal tuo WhatsApp.</p>
          </div>
        )}
      </div>

      <div className="booking__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>
            <IconArrowLeft size={18} /> Indietro
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button type="button" className="btn btn--teal" disabled={!canNext} onClick={() => setStep(step + 1)}>
            Avanti <IconArrowRight size={18} />
          </button>
        ) : (
          <button type="button" className="btn btn--ghost" onClick={reset}>
            Ricomincia
          </button>
        )}
      </div>
    </section>
  );
}
