import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { config } from '../config';
import {
  NOTA_FONTI,
  SEMAFORO,
  SYMPTOMS_BY_ID,
  type Approfondimento,
  type Contatto,
  type SymptomId,
  type SymptomSheet,
} from '../data/symptoms';
import { SymptomArt } from '../components/SymptomArt';
import { Accordion, Disclaimer, StaticSection } from '../components/ui';
import { IconArrowLeft, IconChevronDown, IconPhone, IconWhatsApp } from '../components/icons';
import { appLink, waShare } from '../lib/links';
import { CallPediatraButton } from '../components/PediatraModal';
import { PediatraCta } from '../components/PediatraCta';
import { sheetsHash } from '../hooks/useHashRoute';

interface Props {
  ids: SymptomId[];
  active: SymptomId;
  onNavigate: (hash: string, opts?: { replace?: boolean }) => void;
  onBack: () => void;
}

export function SheetsScreen({ ids, active, onNavigate, onBack }: Props) {
  const sheet = SYMPTOMS_BY_ID[active];
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [active]);

  const go = (id: SymptomId) => onNavigate(sheetsHash(ids, id), { replace: true });

  const onKey = (e: KeyboardEvent) => {
    const i = ids.indexOf(active);
    if (e.key === 'ArrowRight') go(ids[(i + 1) % ids.length]);
    if (e.key === 'ArrowLeft') go(ids[(i - 1 + ids.length) % ids.length]);
  };

  return (
    <div className="screen">
      <button type="button" className="back" onClick={onBack}>
        <IconArrowLeft size={20} /> Torna ai sintomi
      </button>

      {ids.length > 1 && (
        <div className="sheet-tabs" role="tablist" aria-label="Schede aperte" ref={tabsRef} onKeyDown={onKey}>
          {ids.map((id) => {
            const s = SYMPTOMS_BY_ID[id];
            const isActive = id === active;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={isActive}
                aria-controls="sheet-panel"
                tabIndex={isActive ? 0 : -1}
                className={`sheet-tab ${isActive ? 'is-active' : ''}`}
                style={{ '--c': s.color, '--s': s.shadow, '--t': s.tint } as CSSProperties}
                onClick={() => go(id)}
              >
                <SymptomArt id={id} size={26} />
                {s.title}
              </button>
            );
          })}
        </div>
      )}

      <article
        key={active}
        id="sheet-panel"
        className="sheet"
        role={ids.length > 1 ? 'tabpanel' : undefined}
        aria-labelledby={ids.length > 1 ? `tab-${active}` : 'sheet-title'}
      >
        <SheetBody sheet={sheet} />
      </article>

      {ids.length > 1 && (
        <p className="sheet-count">
          Scheda {ids.indexOf(active) + 1} di {ids.length} · ogni scheda è indipendente
        </p>
      )}
    </div>
  );
}

function SheetBody({ sheet }: { sheet: SymptomSheet }) {
  const fonteId = useId();
  const shareText =
    `📋 ${sheet.title} — scheda informativa di ${config.appName}.\n` +
    `Informazioni generali, non sostituiscono la visita.\n${appLink(`/schede/${sheet.id}`)}`;

  const { rosso, arancione, verde } = sheet.segnali;
  // ROSSO: tutti i segnali sempre visibili (punti + eventuali altri), mai dentro "Vuoi approfondire?"
  const rossoTutti = [...rosso.punti, ...rosso.altri];
  const contattoArancione = arancione.usaContatto ? sheet.contatto : undefined;

  if (sheet.sosOnly) return <SosBody sheet={sheet} fonteId={fonteId} />;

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

      {sheet.fonte && (
        <button
          type="button"
          className="fonte-badge"
          onClick={() => document.getElementById(fonteId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          <span aria-hidden="true">🏥</span>
          <span>
            Fonte: <b>Protocolli pediatrici dei migliori ospedali italiani</b>
          </span>
        </button>
      )}

      {sheet.subito && <Subito titolo={sheet.subito.titolo} passi={sheet.subito.passi} contatto={sheet.contatto} />}

      <Disclaimer />

      <div className="acc-list">
        <Accordion title="Cos’è" emoji="💡" defaultOpen accent={sheet.color}>
          <QuickPoints items={sheet.cosE.punti} />
          <Approfondisci items={sheet.cosE.approfondisci} />
        </Accordion>

        {/* Sezione NON comprimibile: il semaforo (e soprattutto il rosso) resta sempre visibile */}
        <StaticSection title="Segnali da non ignorare" emoji="🚦" accent={sheet.color}>
          <div className="semaforo">
            <SemaforoBlock tone="rosso" items={rossoTutti}>
              <a className="btn btn--red btn--sm" href="tel:112">
                <IconPhone size={18} /> Chiama 112
              </a>
            </SemaforoBlock>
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
            <SemaforoBlock tone="verde" items={verde.punti} />
          </div>
          <Approfondisci
            items={[
              {
                titolo: `Altri segnali arancioni · ${(arancione.azione ?? SEMAFORO.arancione.action).toLowerCase()}`,
                lista: arancione.altri,
              },
              { titolo: 'Altri segnali verdi · di solito si resta a casa', lista: verde.altri },
              {
                titolo: 'Come leggere il semaforo',
                testo:
                  'Il semaforo descrive i segnali, non fa diagnosi: serve solo a orientarti e non sostituisce il parere della pediatra. Basta un solo segnale rosso per chiamare il 112 o andare in Pronto Soccorso. Nel dubbio, chiama.',
              },
            ]}
          />
        </StaticSection>

        <Accordion title="Cosa puoi fare a casa" emoji="🏡" defaultOpen accent={sheet.color}>
          <QuickPoints items={sheet.aCasa.punti} check />
          <Approfondisci items={sheet.aCasa.approfondisci} />
        </Accordion>

        <Accordion title="Quando richiamare" emoji="📞" defaultOpen accent={sheet.color}>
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
      </div>

      {sheet.fonte && (
        <section className="fonte" id={fonteId} aria-labelledby={`${fonteId}-t`}>
          <h3 id={`${fonteId}-t`}>
            <span aria-hidden="true">📚</span> Fonti di questa scheda
          </h3>
          <p>{NOTA_FONTI}</p>
          <ul>
            {sheet.fonte.protocolli.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {sheet.fonte.nota && <p className="fonte__nota">{sheet.fonte.nota}</p>}
        </section>
      )}

      <PediatraCta />
    </>
  );
}


/** Schede SOS (soffocamento, intossicazione): solo "Cos’è", "Cosa fare subito" e blocco finale 112 / Pronto Soccorso */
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

      {sheet.fonte && (
        <button
          type="button"
          className="fonte-badge"
          onClick={() => document.getElementById(fonteId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          <span aria-hidden="true">🏥</span>
          <span>
            Fonte: <b>Protocolli pediatrici dei migliori ospedali italiani</b>
          </span>
        </button>
      )}

      <Disclaimer />

      <div className="acc-list">
        <Accordion title="Cos’è" emoji="💡" defaultOpen accent={sheet.color}>
          <QuickPoints items={sheet.cosE.punti} />
          <Approfondisci items={sheet.cosE.approfondisci} />
        </Accordion>
      </div>

      {sheet.subito && (
        <section className="subito" aria-label="Cosa fare subito">
          <h3 className="subito__head">
            <span className="subito__icon" aria-hidden="true">
              🆘
            </span>
            Cosa fare subito
          </h3>
          {sheet.subito.titolo !== 'Cosa fare subito' && <p className="subito__sub">{sheet.subito.titolo}</p>}
          <ol>
            {sheet.subito.passi.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </section>
      )}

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
        <section className="fonte" id={fonteId} aria-labelledby={fonteId + '-t'}>
          <h3 id={fonteId + '-t'}>
            <span aria-hidden="true">📚</span> Fonti di questa scheda
          </h3>
          <p>{NOTA_FONTI}</p>
          <ul>
            {sheet.fonte.protocolli.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {sheet.fonte.nota && <p className="fonte__nota">{sheet.fonte.nota}</p>}
        </section>
      )}
    </>
  );
}

/** Primi passi in emergenza: blocco statico, sempre visibile in cima alla scheda */
function Subito({ titolo, passi, contatto }: { titolo: string; passi: string[]; contatto?: Contatto }) {
  return (
    <section className="subito" aria-label={titolo}>
      <h3 className="subito__head">
        <span className="subito__icon" aria-hidden="true">
          🆘
        </span>
        {titolo}
      </h3>
      <ol>
        {passi.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
      <div className="subito__cta">
        <a className="btn btn--red btn--block" href="tel:112">
          <IconPhone /> Chiama 112
        </a>
        {contatto && (
          <a className="btn btn--teal btn--block" href={`tel:${contatto.tel}`}>
            <IconPhone /> {contatto.label} {contatto.numero}
          </a>
        )}
      </div>
    </section>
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
      <header className="sem__head">
        <span className="sem__light" aria-hidden="true" />
        <div>
          <strong>{s.label}</strong>
          <span>{azione}</span>
        </div>
      </header>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
      {children && <div className="sem__cta">{children}</div>}
    </section>
  );
}
