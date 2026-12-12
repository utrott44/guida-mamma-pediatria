import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { INTEREST_KEY, OPEN_PEDIATRA_EVENT, openPediatraModal, sendPediatraInterest, type PediatraAzione } from '../lib/feedback';
import { IconPhone } from './icons';

/** Pulsante "Chiama il pediatra": NON apre tel: ma il modale di interesse (painted door) */
export function CallPediatraButton({ className, children }: { className: string; children?: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openPediatraModal('chiama')}>
      {children ?? (
        <>
          <IconPhone /> Chiama la pediatra
        </>
      )}
    </button>
  );
}

const readVoted = () => {
  try {
    return localStorage.getItem(INTEREST_KEY) !== null;
  } catch {
    return false;
  }
};

export function PediatraModal() {
  const [open, setOpen] = useState(false);
  const [voted, setVoted] = useState(readVoted);
  const [thanks, setThanks] = useState(false);
  const [note, setNote] = useState('');
  const [azione, setAzione] = useState<PediatraAzione>('chiama');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<PediatraAzione>).detail;
      setAzione(d === 'scrivi' ? 'scrivi' : 'chiama');
      setVoted(readVoted());
      setThanks(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_PEDIATRA_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PEDIATRA_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button, input')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const vote = () => {
    try {
      localStorage.setItem(INTEREST_KEY, new Date().toISOString());
    } catch {
      /* ignora */
    }
    setVoted(true);
    setThanks(true);
    void sendPediatraInterest(note, azione); // errori silenziosi
  };

  return createPortal(
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="pm-title" ref={ref}>
        <div className="modal__emoji" aria-hidden="true">
          {thanks ? '💛' : '🩺'}
        </div>
        {thanks ? (
          <>
            <h3 id="pm-title">Grazie! Il tuo interesse è stato registrato.</h3>
            <p>Ci aiuta a portare il collegamento diretto con il tuo pediatra su Bimbio.</p>
            <button type="button" className="btn btn--teal btn--block" onClick={() => setOpen(false)}>
              Chiudi
            </button>
          </>
        ) : (
          <>
            <h3 id="pm-title">
              Vuoi collegare il tuo pediatra su Bimbio?
            </h3>
            <p>
              Stiamo attivando il collegamento diretto con gli studi pediatrici. Se ti piacerebbe avere questa funzione,
              faccelo sapere con un tap: ci aiuterà a portarla dal tuo pediatra!
            </p>
            {voted ? (
              <p className="modal__done">✅ Hai già votato: grazie! Il tuo interesse è già registrato.</p>
            ) : (
              <label className="text-field">
                <span>Città o nome del pediatra (facoltativo)</span>
                <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={80} autoComplete="off" />
                <small className="modal__hint">Non inserire dati personali o sanitari del bambino.</small>
              </label>
            )}
            <div className="btn-stack">
              {!voted && (
                <button type="button" className="btn btn--coral btn--block" onClick={vote}>
                  Sì, mi interessa!
                </button>
              )}
              <button type="button" className="btn btn--ghost btn--block" onClick={() => setOpen(false)}>
                Chiudi
              </button>
            </div>
            <p className="modal__sos">
              In emergenza chiama il <a href="tel:112">112</a> · Guardia medica <a href="tel:116117">116117</a>
            </p>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
