import { useState } from 'react';
import { config } from '../config';
import { TRUST_TEXT } from '../data/symptoms';
import { Accordion, ScreenTitle } from '../components/ui';
import { IconArrowLeft } from '../components/icons';
import { ShareCard } from '../components/ShareCard';
import { copyText, feedbackMailto, sendFeedback } from '../lib/feedback';

const FAQ: { q: string; emoji: string; a: React.ReactNode }[] = [
  {
    q: 'Come la salvo come app sul telefono?',
    emoji: '📲',
    a: (
      <>
        <p>
          <strong>iPhone (Safari):</strong> tocca il pulsante <em>Condividi</em> (il quadrato con la freccia), poi <em>Aggiungi a Home</em>.
        </p>
        <p>
          <strong>Android (Chrome):</strong> tocca il menu ⋮ in alto a destra, poi <em>Installa app</em> oppure <em>Aggiungi a schermata Home</em>.
        </p>
        <p>Da quel momento la trovi tra le tue app, a schermo intero, anche con poca connessione.</p>
      </>
    ),
  },
  {
    q: 'Da dove arrivano le informazioni?',
    emoji: '🏥',
    a: (
      <>
        <p>{TRUST_TEXT}</p>
        <p>
          Le schede si basano sui protocolli pediatrici dei migliori ospedali italiani e sui relativi moduli informativi per i genitori,
          adattati in linguaggio semplice. Le curve di crescita usano le tabelle ufficiali OMS/WHO (Child Growth
          Standards).
        </p>
      </>
    ),
  },
  {
    q: 'Dove vengono salvati i dati del mio bambino?',
    emoji: '🔒',
    a: (
      <p>
        Solo sul tuo telefono (nel browser, in <em>localStorage</em>), mai su un server. Se cancelli i dati del browser o disinstalli l’app,
        i dati vanno persi.
      </p>
    ),
  },
  {
    q: 'Cosa faccio in caso di emergenza?',
    emoji: '🚨',
    a: (
      <p>
        Chiama subito il <a href="tel:112">112</a>. Per la guardia medica (notti, weekend e festivi, dove attiva) il{' '}
        <a href="tel:116117">116117</a>. L’app non è pensata per le emergenze.
      </p>
    ),
  },
  { q: 'È gratis? Serve un account?', emoji: '🎁', a: <p>È gratis e non serve nessun account né registrazione.</p> },
  {
    q: 'Sostituisce il pediatra?',
    emoji: '👩‍⚕️',
    a: <p>No. È una guida educativa: non fa diagnosi e non sostituisce la visita né il parere del pediatra. Nel dubbio, chiama sempre il pediatra o il 112.</p>,
  },
];

const KINDS = ['Nuovo argomento da aggiungere', 'Suggerimento sull’app', 'Segnala un errore'] as const;

export function InfoScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="screen">
      <button type="button" className="back" onClick={onBack}>
        <IconArrowLeft size={20} /> Torna all’app
      </button>
      <ScreenTitle kicker="FAQ & Consigli" color="#2EC4B6" title={`Domande su ${config.appName}`} subtitle="Risposte rapide e uno spazio per aiutarci a migliorare." />
      <div className="acc-list">
        {FAQ.map((f, i) => (
          <Accordion key={f.q} title={f.q} emoji={f.emoji} defaultOpen={i === 0} accent="#2EC4B6">
            <div className="faq-body">{f.a}</div>
          </Accordion>
        ))}
      </div>
      <FeedbackBox />
      <ShareCard />
      <p className="muted center info-foot">{TRUST_TEXT}</p>
    </div>
  );
}

type Status = 'idle' | 'sending' | 'sent' | 'failed';

function FeedbackBox() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>(KINDS[0]);
  const [text, setText] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const body = text.trim();
  const submit = async () => {
    if (!body) return;
    setStatus('sending');
    const ok = await sendFeedback(kind, body);
    setStatus(ok ? 'sent' : 'failed');
    if (ok) setText('');
  };
  const copy = async () => {
    const ok = await copyText(`[${config.appName}] ${kind}\n\n${body}`);
    setCopied(ok);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="feedback card" aria-labelledby="fb-title">
      <h3 id="fb-title">💡 Consigli per migliorare l’app</h3>
      <p className="gdpr" role="note">
        <strong>Spazio dedicato solo a consigli per migliorare l’app.</strong> Non scrivere dati personali o domande mediche sul bambino: per dubbi di
        salute chiama sempre il pediatra o il 112.
      </p>
      <div className="seg seg--wrap" role="radiogroup" aria-label="Tipo di consiglio">
        {KINDS.map((k) => (
          <button key={k} type="button" role="radio" aria-checked={kind === k} className={`seg__opt ${kind === k ? 'is-active' : ''}`} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>
      <label className="text-field">
        <span>Il tuo messaggio</span>
        <textarea value={text} onChange={(e) => { setText(e.target.value); if (status !== 'sending') setStatus('idle'); }} rows={4} maxLength={1000} placeholder="Scrivi qui il tuo consiglio…" />
      </label>
      <div className="btn-stack">
        <button type="button" className="btn btn--teal btn--block" disabled={!body || status === 'sending'} onClick={submit}>
          {status === 'sending' ? 'Invio in corso...' : 'Invia'}
        </button>
        <button type="button" className="btn btn--ghost btn--block" disabled={!body} onClick={copy}>
          {copied ? 'Messaggio copiato!' : 'Copia messaggio'}
        </button>
      </div>
      <div aria-live="polite">
        {status === 'sent' && <p className="fb-ok">Grazie! Consiglio inviato 💛</p>}
        {status === 'failed' && (
          <p className="fb-err">
            Non siamo riusciti a inviarlo (sei offline?). Puoi{' '}
            <a href={feedbackMailto(kind, body)}>inviarlo con la tua email</a> oppure copiare il messaggio qui sopra.
          </p>
        )}
      </div>
    </section>
  );
}
