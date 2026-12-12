import { useState } from 'react';
import { copyText, shareApp, shareUrl } from '../lib/feedback';

export function ShareCard() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const ok = await copyText(shareUrl());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      window.prompt('Copia il link:', shareUrl());
    }
  };
  return (
    <section className="share-card" aria-labelledby="share-title">
      <span className="share-card__emoji" aria-hidden="true">💌</span>
      <h3 id="share-title">Ti è tornata utile? Salva un altro genitore alle 2 di notte!</h3>
      <p>Mandala ad altri genitori pieni di dubbi come te: gratis e senza registrazione.</p>
      <div className="btn-stack">
        <button type="button" className="btn btn--wa btn--block" onClick={() => void shareApp()}>
          Condividi con altri genitori
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={copy} aria-live="polite">
          {copied ? 'Link copiato!' : 'Copia link'}
        </button>
      </div>
    </section>
  );
}
