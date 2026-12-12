import { openPediatraModal } from '../lib/feedback';

/** Card "Hai ancora dubbi?" con i due tasti Chiama / Scrivi al pediatra (aprono il modale di interesse) */
export function PediatraCta() {
  return (
    <section className="ped-cta" aria-labelledby="ped-cta-title">
      <h3 id="ped-cta-title">
        <span aria-hidden="true">🩺</span> Hai ancora dubbi?
      </h3>
      <p>Ti piacerebbe contattare il tuo pediatra direttamente da Bimbio?</p>
      <div className="ped-cta__btns">
        <button type="button" className="btn btn--coral ped-cta__btn" onClick={() => openPediatraModal('chiama')}>
          <span aria-hidden="true">📞</span> Chiama il pediatra
        </button>
        <button type="button" className="btn btn--teal ped-cta__btn" onClick={() => openPediatraModal('scrivi')}>
          <span aria-hidden="true">💬</span> Scrivi al pediatra
        </button>
      </div>
    </section>
  );
}
