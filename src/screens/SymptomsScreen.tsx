import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { CATEGORIE, NOTA_FONTI, SYMPTOMS_BY_ID, TRUST_TEXT, searchSymptoms, type CategoriaId, type SymptomId, type Voce } from '../data/symptoms';
import { GUIDE_BY_ID } from '../data/guide';
import { ShareCard } from '../components/ShareCard';
import { PediatraCta } from '../components/PediatraCta';
import { SymptomArt } from '../components/SymptomArt';
import { Disclaimer } from '../components/ui';
import { IconArrowRight, IconCheck, IconClose, IconNavLatte, IconSearch } from '../components/icons';

const EXAMPLES = ['scotta', 'tosse', 'puntini', 'vomito', 'botta in testa', 'distanziatore'];

interface Props {
  selected: SymptomId[];
  onToggle: (id: SymptomId) => void;
  onClear: () => void;
  onOpen: () => void;
  onGo: (hash: string) => void;
  cat: CategoriaId;
  onCat: (c: CategoriaId) => void;
}

export function SymptomsScreen({ selected, onToggle, onClear, onOpen, onGo, cat, onCat }: Props) {
  const [query, setQuery] = useState('');
  const catRef = useRef<HTMLDivElement>(null);
  // Al ritorno da una scheda, porta in vista la pill della categoria ancora selezionata
  useEffect(() => {
    catRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, []);
  const categoria = CATEGORIE.find((c) => c.id === cat) ?? CATEGORIE[0];
  const hits = useMemo(() => searchSymptoms(query), [query]);
  const searching = query.trim().length >= 2;
  
  return (
    <div className={`screen ${selected.length ? 'has-bar' : ''}`}>
      <div className="hero-hello">
        <h2>
          Ciao! <span aria-hidden="true">👋</span>
        </h2>
        <p>Cosa succede al tuo bimbo? Cerca con parole tue, o scegli una categoria e tocca uno o più riquadri per leggere le schede.</p>
      </div>

      {/* Ricerca */}
      <div className="search" role="search">
        <label htmlFor="search-input" className="sr-only">
          Cerca un sintomo con parole tue
        </label>
        <IconSearch className="search__icon" />
        <input
          id="search-input"
          type="search"
          enterKeyHint="search"
          placeholder="Scrivi come diresti tu… es. “scotta”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          aria-describedby="search-help"
        />
        {query && (
          <button type="button" className="search__clear" aria-label="Cancella ricerca" onClick={() => setQuery('')}>
            <IconClose size={20} />
          </button>
        )}
      </div>

      <div id="search-help" className="search-results" aria-live="polite">
        {!searching && (
          <div className="examples">
            <span className="examples__label">Prova:</span>
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" className="chip chip--ghost" onClick={() => setQuery(ex)}>
                {ex}
              </button>
            ))}
          </div>
        )}
        {searching && hits.length === 0 && (
          <p className="no-hits">
            Nessuna scheda trovata per “{query}”. Prova con un’altra parola, oppure scegli dall’elenco qui sotto.
          </p>
        )}
        {searching && hits.length > 0 && (
          <ul className="hits">
            {hits.map((h) => {
              if (h.kind === 'guida') {
                const g = GUIDE_BY_ID[h.id as keyof typeof GUIDE_BY_ID];
                return (
                  <li key={`g-${h.id}`}>
                    <a className="hit" href={`#/guida/${g.id}`} style={{ '--c': g.color, '--t': g.tint } as CSSProperties}>
                      <span className="hit__art" aria-hidden="true">
                        <span className="emoji-art">{g.emoji}</span>
                      </span>
                      <span className="hit__text">
                        <strong>{g.title}</strong>
                        <small>Guida pratica · per “{h.matched}”</small>
                      </span>
                      <span className="hit__check" aria-hidden="true">
                        <IconArrowRight size={18} />
                      </span>
                    </a>
                  </li>
                );
              }
              const sid = h.id as SymptomId;
              const s = SYMPTOMS_BY_ID[sid];
              const isSel = selected.includes(sid);
              return (
                <li key={sid}>
                  <button
                    type="button"
                    className={`hit ${isSel ? 'is-selected' : ''}`}
                    style={{ '--c': s.color, '--t': s.tint } as CSSProperties}
                    aria-pressed={isSel}
                    onClick={() => onToggle(sid)}
                  >
                    <span className="hit__art">
                      <SymptomArt id={sid} size={40} />
                    </span>
                    <span className="hit__text">
                      <strong>{s.title}</strong>
                      <small>per “{h.matched}”</small>
                    </span>
                    <span className="hit__check" aria-hidden="true">
                      {isSel ? <IconCheck size={18} /> : '+'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Categorie scorrevoli: la ricerca le ignora (cerca ovunque) */}
      <div className="cat-tabs" role="tablist" aria-label="Categorie di schede" ref={catRef}>
        {CATEGORIE.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`cat-${c.id}`}
            aria-selected={cat === c.id}
            aria-controls="cat-panel"
            className={`cat-tab ${cat === c.id ? 'is-active' : ''}`}
            onClick={(e) => {
              onCat(c.id);
              e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
            }}
          >
            <span aria-hidden="true">{c.emoji}</span> {c.label}
          </button>
        ))}
      </div>

      <h3 className="section-label" id="grid-label">
        {categoria.label}
      </h3>
      <ul className="tiles" id="cat-panel" role="tabpanel" aria-labelledby={`cat-${cat}`}>
        {categoria.voci.map((v, i) => (
          <li key={`${v.kind}-${v.id}`} style={{ '--i': i } as CSSProperties}>
            <VoceTile v={v} selected={selected} onToggle={onToggle} featured={v.kind === 'scheda' && v.id === 'pancia'} />
          </li>
        ))}
      </ul>

      <p className="fonti-note" role="note">
        <span className="fonti-note__icon" aria-hidden="true">
          🏥
        </span>
        <span>
          <strong>Fonti.</strong> {TRUST_TEXT}
          <br />
          {NOTA_FONTI}
        </span>
      </p>

      <Disclaimer />

      {/* Widget rapidi */}
      <div className="widgets">
        <button type="button" className="widget widget--growth" onClick={() => onGo('#/crescita')}>
          <span className="widget__title">Curva di Crescita OMS 0–5 anni</span>
          <span className="widget__sub">Peso, altezza, cranio, BMI</span>
          <MiniChart />
          <span className="widget__cta" style={{ background: '#0089A0', boxShadow: '0 4px 0 #006779' }}>
            Vedi curva <IconArrowRight size={18} />
          </span>
        </button>
        <button type="button" className="widget widget--milk" onClick={() => onGo('#/latte')}>
          <span className="widget__title">Calcolo Latte / Pasto</span>
          <span className="widget__sub">Quanti ml per ogni pasto?</span>
          <span className="widget__milk">
            <span className="widget__bottle" aria-hidden="true">
              <IconNavLatte size={34} />
            </span>
            <span className="widget__pills">
              <span className="pill pill--lav">~150 ml/kg</span>
              <span className="pill pill--mint">5–10 pasti</span>
            </span>
          </span>
          <span className="widget__cta" style={{ background: '#D93D3D', boxShadow: '0 4px 0 #A82A2A' }}>
            Calcola <IconArrowRight size={18} />
          </span>
        </button>
      </div>

      <PediatraCta />

      <ShareCard />

      {createPortal(
      <div className={`select-bar ${selected.length ? 'is-visible' : ''}`} aria-hidden={!selected.length}>
        <button type="button" className="select-bar__clear" onClick={onClear} tabIndex={selected.length ? 0 : -1} aria-label="Deseleziona tutti i sintomi">
          <IconClose size={20} />
        </button>
        <button type="button" className="btn btn--teal btn--block" onClick={onOpen} tabIndex={selected.length ? 0 : -1}>
          Apri le schede ({selected.length}) <IconArrowRight size={20} />
        </button>
      </div>,
        document.body,
      )}
    </div>
  );
}

function VoceTile({ v, selected, onToggle, featured }: { v: Voce; selected: SymptomId[]; onToggle: (id: SymptomId) => void; featured?: boolean }) {
  if (v.kind === 'guida') {
    const g = GUIDE_BY_ID[v.id];
    return (
      <a className="tile tile--guide" href={`#/guida/${g.id}`} style={{ '--c': g.color, '--s': g.shadow } as CSSProperties} aria-label={`Guida: ${g.title}. ${g.short}`}>
        <span className="tile__dots" aria-hidden="true" />
        <span className="tile__emoji" aria-hidden="true">
          {g.emoji}
        </span>
        <span className="tile__label">{g.title}</span>
      </a>
    );
  }
  const s = SYMPTOMS_BY_ID[v.id];
  const isSel = selected.includes(s.id);
  return (
    <button
      type="button"
      className={`tile ${isSel ? 'is-selected' : ''} ${featured ? 'tile--featured' : ''}`}
      style={{ '--c': s.color, '--s': s.shadow } as CSSProperties}
      aria-pressed={isSel}
      aria-label={`${s.title}: ${s.short}${isSel ? ' (selezionato)' : ''}`}
      onClick={() => onToggle(s.id)}
    >
      <span className="tile__dots" aria-hidden="true" />
      <span className="tile__check" aria-hidden="true">
        <IconCheck size={16} />
      </span>
      <SymptomArt id={s.id} className="tile__art" size={78} />
      <span className="tile__label">{s.title}</span>
    </button>
  );
}

function MiniChart() {
  return (
    <svg className="widget__chart" viewBox="0 0 120 64" aria-hidden="true">
      <path d="M6 58 C30 44 55 30 114 12 L114 24 C60 38 30 50 6 60 Z" fill="#C6EEF6" />
      <path d="M6 60 C30 50 60 38 114 24 L114 34 C60 46 30 56 6 61 Z" fill="#C9F2EC" />
      {[20, 40, 60, 80, 100].map((x) => (
        <line key={x} x1={x} x2={x} y1="4" y2="62" stroke="#E6ECF3" strokeWidth="1" strokeDasharray="2 3" />
      ))}
      <path d="M6 59 C30 47 58 34 114 18" fill="none" stroke="#00A3BD" strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="48" r="3.5" fill="#00A3BD" />
      <circle cx="58" cy="35" r="3.5" fill="#00A3BD" />
      <circle cx="88" cy="25" r="5" fill="#FF6B6B" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}
