import { config } from '../config';
import { Mascot } from './Mascot';
import { IconPhone } from './icons';

export function Header({ onHome }: { onHome: () => void }) {
  return (
    <header className="app-header">
      <button type="button" className="brand" onClick={onHome} aria-label={`${config.appName}: torna alla home`}>
        <span className="brand__mascot">
          <Mascot size={58} />
        </span>
        <span className="brand__text">
          <span className="brand__title">{config.doctorName}</span>
          <span className="brand__sub">
            <span aria-hidden="true">•</span> {config.tagline}
          </span>
        </span>
      </button>
      <a className="sos" href="tel:112" aria-label="Emergenza: chiama il 112">
        <IconPhone size={18} />
        <span>112</span>
      </a>
    </header>
  );
}
