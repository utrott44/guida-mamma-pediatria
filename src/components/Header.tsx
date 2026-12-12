import { config } from '../config';
import { Mascot } from './Mascot';
import { IconPhone } from './icons';

export function Header({ onHome, onInfo }: { onHome: () => void; onInfo: () => void }) {
  return (
    <header className="app-header">
      <button type="button" className="brand" onClick={onHome} aria-label={`${config.appName}: torna alla home`}>
        <span className="brand__mascot">
          <Mascot size={58} />
        </span>
        <span className="brand__text">
          <span className="brand__title">{config.appName}</span>
          <span className="brand__sub">
            {config.tagline}
          </span>
        </span>
      </button>
      <button type="button" className="info-btn" onClick={onInfo} aria-label="FAQ e consigli sull’app">
        <span aria-hidden="true">?</span>
        <span className="info-btn__txt">FAQ</span>
      </button>
      <a className="sos" href="tel:112" aria-label="Emergenza: chiama il 112">
        <IconPhone size={18} />
        <span>112</span>
      </a>
    </header>
  );
}
