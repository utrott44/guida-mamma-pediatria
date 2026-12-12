import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { config } from '../config';
import {
  SEMAFORO,
  SYMPTOMS_BY_ID,
  type Approfondimento,
  type SymptomId,
  type SymptomSheet,
} from '../data/symptoms';
import { SymptomArt } from '../components/SymptomArt';
import { Accordion, Disclaimer } from '../components/ui';
import { IconArrowLeft, IconChevronDown, IconPhone, IconWhatsApp } from '../components/icons';
import { appLink, waShare } from '../lib/links';
import { CallPediatraButton } from '../components/PediatraModal';
import { PediatraCta } from '../components/PediatraCta';
import { MediaGallery } from '../components/MediaGallery';
import { MEDIA_SCHEDE } from '../data/media';

interface Props {
  id: SymptomId;
  onBack: () => void;
}

export function SheetsScreen({ id, onBack }: Props) {
  const sheet = SYMPTOMS_BY_ID[id];

  return (
    <div className="screen">
      <button type="button" className="back" onClick={onBack}>
        <IconArrowLeft size={20} /> Torna ai sintomi
      </button>

      <article className="sheet" aria-labelledby="sheet-title">
        {/* key: cambiando scheda tutte le tendine ripartono chiuse */}
        <SheetBody key={sheet.id} sheet={sheet} />
      </article>
    </div>
  );
}

function SheetBody({ sheet }: { sheet: SymptomSheet }) {
  const fonteId = useId();
  const shareText =
    `📋 ${sheet.title} — scheda informativa di ${config.appName}.\n` +
    `Informazioni generali, non sostituiscono la visita.\n${appLink(`/schede/${sheet.id}`)}`;

  const { rosso, arancione, verde } = sheet.segnali;
  // ROSSO: tutti i segnali dentro la tendina rossa (punti + eventuali altri), mai dentro "Vuoi approfondire?"
  const rossoTutti = [...rosso.punti, ...rosso.altri];
  const contattoArancione = arancione.usaContatto ? sheet.contatto : undefined;
  const azioneArancione = arancione.azione ?? SEMAFORO.arancione.action;

  if (sheet.sosOnly) return <SosBody sheet={sheet} fonteId={fonteId} />;

  const altriApprofondimenti: Approfondimento[] = [
    { titolo: 'Altri segnali verdi · di solito si resta a casa', lista: verde.altri },
    {
      titolo: 'Come leggere il semaforo',
      testo:
        'Il semaforo descrive i segnali, non fa diagnosi: serve solo a orientarti e non sostituisce il parere della pediatra. Basta un solo segnale rosso per chiamare il 112 o andare in Pronto Soccorso. Nel dubbio, chiama.',
    },
  ];

  return (
    <>
      <header className="sheet-hero" style={{ '--c': sheet.color, '--s': sheet.shadow } as CSSProperties}>
        <span className="tile__dots" aria-hidden="true" />
        <div>
          <span className="sheet-hero__kicker">Scheda informativa</span>
          <h2 id="sheet-title">{sheet.title}</h2>
          <p>{sheet.short}</p>
        </div>
        <SymptomArt id={sheet.id} size={104} className="sheet-hero__art" />
      </header>

      <Disclaimer />

      <p className="acc-hint">Tocca una voce per aprirla.</p>

      {/* Tutte le tendine partono chiuse: si vede subito l'indice compatto della scheda */}
      <div className="acc-list">
        {/* Primi passi in emergenza (alcune schede): contenuto nella tendina, pulsante 112 sempre visibile sotto */}
        {sheet.subito && (
          <Accordion title={sheet.subito.titolo} emoji="🆘" accent="#E5383B" tone="rosso">
            <ol className="subito-steps">
              {sheet.subito.passi.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
            <div className="subito__cta">
              <a className="btn btn--red btn--block" href="tel:112">
                <IconPhone /> Chiama 112
              </a>
              {sheet.contatto && (
                <a className="btn btn--teal btn--block" href={`tel:${sheet.contatto.tel}`}>
                  <IconPhone /> {sheet.contatto.label} {sheet.contatto.numero}
                </a>
              )}
            </div>
          </Accordion>
        )}

        <Accordion title="Cos’è" emoji="💡" accent={sheet.color}>
          <QuickPoints items={sheet.cosE.punti} />
          <Approfondisci items={sheet.cosE.approfondisci} />
        </Accordion>

        <Accordion
          title="Rosso"
          subtitle={SEMAFORO.rosso.action}
          emoji={<span className="sem__light" />}
          accent="#E5383B"
          tone="rosso"
        >
          <SemaforoBlock tone="rosso" items={rossoTutti}>
            <a className="btn btn--red btn--sm" href="tel:112">
              <IconPhone size={18} /> Chiama 112
            </a>
          </SemaforoBlock>
        </Accordion>

        <Accordion
          title="Arancione"
          subtitle={azioneArancione}
          emoji={<span className="sem__light" />}
          accent="#F48C06"
          tone="arancione"
        >
          <SemaforoBlock tone="arancione" items={arancione.punti} action={arancione.azione}>
            {contattoArancione ? (
              <a className="btn btn--orange btn--sm" href={`tel:${contattoArancione.tel}`}>
                <IconPhone size={18} /> {contattoArancione.label} {contattoArancione.numero}
              </a>
            ) : (
              <CallPediatraButton className="btn btn--orange btn--sm">
                <IconPhone size={18} /> Chiama la pediatra
              </CallPediatraButton>
            )}
          </SemaforoBlock>
          <Approfondisci
            items={[{ titolo: `Altri segnali arancioni · ${azioneArancione.toLowerCase()}`, lista: arancione.altri }]}
          />
        </Accordion>

        {(verde.punti.length > 0 || verde.altri.length > 0) && (
        <Accordion
          title="Verde"
          subtitle={SEMAFORO.verde.action}
          emoji={<span className="sem__light" />}
          accent="#2BB673"
          tone="verde"
        >
          <SemaforoBlock tone="verde" items={verde.punti} />
          {verde.punti.length === 0 && verde.altri.length > 0 && (
            <ul className="quick">
              {verde.altri.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          )}
        </Accordion>
        )}

        {/* Media educativi (video/foto), solo nelle schede che li prevedono */}
        {MEDIA_SCHEDE[sheet.id] && <MediaGallery sezione={MEDIA_SCHEDE[sheet.id]!} accent={sheet.color} />}

        <Accordion title="Cosa puoi fare a casa" emoji="🏡" accent={sheet.color}>
          <QuickPoints items={sheet.aCasa.punti} check />
          <Approfondisci items={sheet.aCasa.approfondisci} />
        </Accordion>

        <Accordion title="Quando richiamare" emoji="📞" accent={sheet.color}>
          <QuickPoints items={sheet.richiamare.punti} />
          <div className="btn-stack">
            {contattoArancione && (
              <a className="btn btn--teal btn--block" href={`tel:${contattoArancione.tel}`}>
                <IconPhone /> {contattoArancione.label} {contattoArancione.numero}
              </a>
            )}
            <a className="btn btn--wa btn--block" href={waShare(shareText)} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp /> Condividi su WhatsApp
            </a>
          </div>
          <Approfondisci items={sheet.richiamare.approfondisci} />
        </Accordion>

        <Accordion title="Altri segnali e come leggere il semaforo" emoji="🚦" accent={sheet.color}>
          <ApprofondisciInline items={altriApprofondimenti} />
        </Accordion>
      </div>

      {sheet.fonte && (
        <details className="fonte fonte--compact" id={fonteId}>
          <summary>
            <span aria-hidden="true">📚</span> Fonti di questa scheda
          </summary>
          <ul>
            {sheet.fonte.protocolli.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {sheet.fonte.nota && <p className="fonte__nota">{sheet.fonte.nota}</p>}
        </details>
      )}

      {/* Pulsante 112 sempre raggiungibile a 1 tap, anche con le tendine chiuse */}
      <a className="btn btn--red btn--block btn--lg sheet-112" href="tel:112">
        <IconPhone /> Chiama 112
      </a>

      <PediatraCta />
    </>
  );
}

/** Schede SOS (soffocamento, intossicazione): "Cos’è" e "Cosa fare subito" a tendina chiusa, blocco finale 112 sempre visibile */
function SosBody({ sheet, fonteId }: { sheet: SymptomSheet; fonteId: string }) {
  return (
    <>
      <header className="sheet-hero" style={{ '--c': sheet.color, '--s': sheet.shadow } as CSSProperties}>
        <span className="tile__dots" aria-hidden="true" />
        <div>
          <span className="sheet-hero__kicker">Scheda SOS</span>
          <h2 id="sheet-title">{sheet.title}</h2>
          <p>{sheet.short}</p>
        </div>
        <SymptomArt id={sheet.id} size={104} className="sheet-hero__art" />
      </header>

      <Disclaimer />

      <p className="acc-hint">Tocca una voce per aprirla.</p>

      <div className="acc-list">
        <Accordion title="Cos’è" emoji="💡" accent={sheet.color}>
          <QuickPoints items={sheet.cosE.punti} />
          <Approfondisci items={sheet.cosE.approfondisci} />
        </Accordion>

        {sheet.subito && (
          <Accordion title="Cosa fare subito" emoji="🆘" accent="#E5383B" tone="rosso">
            {sheet.subito.titolo !== 'Cosa fare subito' && <p className="subito__sub">{sheet.subito.titolo}</p>}
            <ol className="subito-steps">
              {sheet.subito.passi.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
          </Accordion>
        )}
      </div>

      <section className="sos-final" aria-labelledby={fonteId + '-sos'}>
        <h3 id={fonteId + '-sos'}>
          <span aria-hidden="true">🚨</span> Chiama il 112 / Vai in Pronto Soccorso
        </h3>
        <p>{sheet.sosFinale}</p>
        <a className="btn btn--red btn--block btn--lg" href="tel:112">
          <IconPhone /> Chiama 112
        </a>
      </section>

      {sheet.fonte && (
        <details className="fonte fonte--compact" id={fonteId}>
          <summary>
            <span aria-hidden="true">📚</span> Fonti di questa scheda
          </summary>
          <ul>
            {sheet.fonte.protocolli.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {sheet.fonte.nota && <p className="fonte__nota">{sheet.fonte.nota}</p>}
        </details>
      )}
    </>
  );
}

/** Prima vista: 2–4 punti cortissimi, grandi e leggibili */
function QuickPoints({ items, check = false }: { items: string[]; check?: boolean }) {
  return (
    <ul className={`quick ${check ? 'quick--check' : ''}`}>
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

/** Contenuto "altri segnali" mostrato direttamente dentro la sua tendina */
function ApprofondisciInline({ items }: { items: Approfondimento[] }) {
  const visible = items.filter((it) => it.testo || (it.lista && it.lista.length));
  return (
    <>
      {visible.map((it, i) => (
        <div key={i} className="deep__item">
          <h4>{it.titolo}</h4>
          {it.testo && <p>{it.testo}</p>}
          {it.lista && (
            <ul>
              {it.lista.map((t, j) => (
                <li key={j}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

/** Secondo livello, chiuso di default */
function Approfondisci({ items }: { items: Approfondimento[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const visible = items.filter((it) => it.testo || (it.lista && it.lista.length));
  if (!visible.length) return null;
  return (
    <div className={`deep ${open ? 'is-open' : ''}`}>
      <button type="button" className="deep__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true">🔎</span> Vuoi approfondire?
        <IconChevronDown size={20} className="deep__chev" />
      </button>
      {open && (
        <div className="deep__panel" id={id}>
          {visible.map((it, i) => (
            <div key={i} className="deep__item">
              <h4>{it.titolo}</h4>
              {it.testo && <p>{it.testo}</p>}
              {it.lista && (
                <ul>
                  {it.lista.map((t, j) => (
                    <li key={j}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SemaforoBlock({
  tone,
  items,
  action,
  children,
}: {
  tone: keyof typeof SEMAFORO;
  items: string[];
  /** Azione specifica della scheda (es. Centro Antiveleni); altrimenti quella standard del semaforo */
  action?: string;
  children?: ReactNode;
}) {
  const s = SEMAFORO[tone];
  if (!items.length) return null;
  const azione = action ?? s.action;
  return (
    <section className={`sem sem--${tone}`} aria-label={`${s.label}: ${azione}`}>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
      {children && <div className="sem__cta">{children}</div>}
    </section>
  );
}
