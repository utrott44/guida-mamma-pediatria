import type { CSSProperties } from 'react';
import { GUIDE_BY_ID, type GuidaId } from '../data/guide';
import { Disclaimer } from '../components/ui';
import { IconArrowLeft, IconPhone } from '../components/icons';
import { CallPediatraButton } from '../components/PediatraModal';
import { NOTA_BUZZI } from '../data/symptoms';

export function GuideScreen({ id, onBack }: { id: GuidaId; onBack: () => void }) {
  const g = GUIDE_BY_ID[id];
  return (
    <div className="screen">
      <button type="button" className="back" onClick={onBack}>
        <IconArrowLeft size={20} /> Torna ai sintomi
      </button>
      <article className="sheet" style={{ '--c': g.color, '--s': g.shadow } as CSSProperties}>
        <header className="sheet-hero" style={{ '--c': g.color, '--s': g.shadow } as CSSProperties}>
          <span className="tile__dots" aria-hidden="true" />
          <div>
            <span className="sheet-hero__kicker">Guida pratica</span>
            <h2 id="sheet-title">{g.title}</h2>
            <p>{g.short}</p>
          </div>
          <span className="sheet-hero__art emoji-art emoji-art--xl" aria-hidden="true">
            {g.emoji}
          </span>
        </header>

        <p className="guide-intro">{g.intro}</p>

        {g.attenzione && (
          <section className="subito" aria-label={g.attenzione.titolo}>
            <h3 className="subito__head">
              <span className="subito__icon" aria-hidden="true">
                🆘
              </span>
              {g.attenzione.titolo}
            </h3>
            <ul className="guide-list">
              {g.attenzione.punti.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="subito__cta">
              <a className="btn btn--red btn--block" href="tel:112">
                <IconPhone /> Chiama 112
              </a>
            </div>
          </section>
        )}

        <Disclaimer />

        {g.sezioni.map((sez) => (
          <section key={sez.titolo} className="guide-sec">
            <h3>
              {sez.emoji && <span aria-hidden="true">{sez.emoji} </span>}
              {sez.titolo}
            </h3>
            {sez.lista && (
              <ul className="guide-list">
                {sez.lista.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {sez.passi && (
              <ol className="guide-steps">
                {sez.passi.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            )}
            {sez.testo && <p>{sez.testo}</p>}
          </section>
        ))}

        <div className="btn-stack">
          <CallPediatraButton className="btn btn--coral btn--block" />
        </div>

        <section className="fonte" aria-label="Fonti">
          <h3>
            <span aria-hidden="true">📚</span> Fonte
          </h3>
          <p>{NOTA_BUZZI}</p>
          <ul>
            {g.fonti.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
