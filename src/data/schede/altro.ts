/** Area "Altro" */
import type { SymptomSheet } from '../symptoms';
import { COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

export const SCHEDE_ALTRO: SymptomSheet[] = [
  /* ------------------------------------------------------------ PIANTO & COLICHE */
  {
    id: 'pianto',
    title: 'Pianto & Coliche',
    short: 'Piange tanto, coliche',
    area: 'altro',
    ...COLORI.altro,
    keywords: [
      'pianto', 'piange', 'piange sempre', 'piange tanto', 'coliche', 'colica', 'non dorme', 'nervoso', 'irritabile',
      'inconsolabile', 'non si calma', 'urla', 'strilla', 'agitato', 'nanna', 'sonno', 'dentini', 'denti', 'si inarca',
      'capricci', 'pianto lamentoso', 'pianto debole', 'pianto acuto', 'sono esausta', 'non ce la faccio',
    ],
    cosE: {
      punti: [
        'Piangere è il suo modo di parlarti.',
        'Le coliche sono pianti forti, spesso la sera.',
        'Di solito passano entro i 3–4 mesi.',
      ],
      approfondisci: [
        {
          titolo: 'Cosa può voler dire il pianto',
          lista: ['Fame', 'Sonno', 'Pannolino da cambiare', 'Voglia di coccole', 'Caldo o freddo', 'Dentini in arrivo'],
        },
        {
          titolo: 'Le coliche',
          testo:
            'Sono crisi di pianto difficili da calmare in un bimbo che per il resto sta bene, mangia e cresce. Iniziano nelle prime settimane e migliorano da sole. Sono faticose, ma non sono colpa tua.',
        },
        {
          titolo: 'Un pianto che si calma è un buon segno',
          testo:
            'Se in braccio, con la poppata o con le coccole si calma, di solito non c’è nulla di urgente. Preoccupa di più un pianto debole, lamentoso, molto acuto o che non si ferma mai.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Pianto debole, lamentoso, molto acuto o continuo, con bimbo molto giù',
          'Ha 3 mesi o meno e la febbre (38 °C o più)',
          'Pelle pallida, grigia o “a chiazze”, o labbra blu',
          'Pianto con vomito verde, pancia gonfia e dura, o cacca con sangue e muco (“gelatina di ribes”)',
          'Gonfiore duro e doloroso all’inguine o ai testicoli, o scroto rosso-viola',
          'Un capello o un filo stretto attorno a un dito o al pisellino, con la parte gonfia',
          'Pianto dopo una caduta e non si muove come al solito',
          'Ti senti al limite: metti il bimbo nella culla e chiedi aiuto subito',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Non si calma in nessun modo da più di 2–3 ore',
          'Il pianto è cambiato all’improvviso',
          'Mangia poco o vomita spesso',
        ],
        altri: ['Pianto insieme a febbre, diarrea o altri disturbi', 'Cacca molto chiara, quasi bianca, o pelle gialla'],
      },
      verde: {
        punti: ['Piange la sera, ma mangia e cresce', 'Si calma in braccio o col dondolio'],
        altri: ['Si rasserena dopo la poppata o il cambio'],
      },
    },
    aCasa: {
      punti: ['Controlla: fame, pannolino, caldo, sonno', 'Coccole pelle a pelle e dondolio', 'Se sei esausta, fai cambio con qualcuno'],
      approfondisci: [
        {
          titolo: 'Altre idee per calmarlo',
          lista: [
            'Una passeggiata in fascia o in carrozzina.',
            'Un rumore leggero e continuo, come un “shhh”.',
            'Quando è tranquillo, un massaggio dolce della pancia in senso orario.',
          ],
        },
        {
          titolo: 'Anche tu conti',
          testo:
            'Se ti senti al limite, metti il bimbo al sicuro nella culla, esci dalla stanza per qualche minuto e chiama qualcuno. Non scuoterlo mai.',
        },
      ],
    },
    richiamare: {
      punti: ['Se il pianto ti sembra diverso dal solito', 'Se ti senti molto stanca o giù'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Le crisi aumentano invece di diminuire dopo i 3–4 mesi', 'Ti sembra che cresca poco'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: {
      protocolli: [
        FONTI.sepsi,
        triage('Dolore addominale'),
        triage('Problemi genitourinari'),
        triage('Problemi dermatologici'),
        triage('Alterazione della temperatura corporea'),
      ],
      nota: 'I consigli per calmare il pianto e sulle coliche derivano dalla versione precedente dell’app.',
    },
  },

  /* ------------------------------------------------------------ SVENIMENTO */
  {
    id: 'svenimento',
    title: 'Svenimento',
    short: 'Sincope e spasmo affettivo',
    area: 'altro',
    ...COLORI.altro,
    keywords: [
      'svenimento', 'svenuto', 'sviene', 'perde i sensi', 'ha perso i sensi', 'sincope', 'collasso', 'si accascia',
      'capogiro', 'giramento di testa', 'vertigini', 'vede nero', 'mancamento', 'spasmo affettivo',
      'trattiene il respiro', 'diventa blu quando piange', 'diventa viola quando piange', 'pallido e sudato',
      'prelievo', 'vista del sangue',
    ],
    subito: {
      titolo: 'Se sviene o sta per svenire',
      passi: [
        'Mettilo sdraiato a pancia in su, con le gambe sollevate. Se sente che sta per svenire, fallo sedere o sdraiare subito.',
        'Se non si riprende da solo in pochi secondi, ha scosse, diventa blu o respira male: chiama il 112.',
        'Quando si riprende non farlo alzare di colpo: aspetta che si senta bene, poi fallo alzare piano.',
        'Osserva cosa succede e quanto dura: ai medici servirà la tua descrizione.',
      ],
    },
    cosE: {
      punti: [
        'È una breve perdita dei sensi: cade, ma si riprende da solo in poco tempo.',
        'Di solito è “riflessa” (per caldo, stanchezza, emozione, dolore o vista del sangue) ed è benigna.',
        'Nei bimbi piccoli può succedere durante una crisi di pianto (spasmo affettivo).',
      ],
      approfondisci: [
        {
          titolo: 'I segnali che arriva',
          testo:
            'Prima di svenire spesso è pallido, sudato e freddo, ha capogiri, vede offuscato, ha nausea o mal di pancia, sente caldo o freddo. Dopo può restare stanco, con un po’ di mal di testa o nausea, per 5–30 minuti.',
        },
        {
          titolo: 'Lo spasmo affettivo',
          testo:
            'Succede soprattutto tra 1 e 2 anni. Per rabbia, frustrazione o dolore piange forte, poi “trattiene” il respiro, diventa blu o molto pallido e può perdere i sensi per pochi secondi, a volte con qualche scossa. Fa tanta paura ma di solito è benigno. Va fatto vedere dalla pediatra: di solito si controlla il cuore (elettrocardiogramma) e a volte il ferro nel sangue.',
        },
        {
          titolo: 'Può ripetersi',
          testo:
            'Circa un bambino su tre ha un altro svenimento nei 3 anni successivi: per questo è utile riconoscere e prevenire le situazioni a rischio.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Non si riprende da solo, o resta senza sensi per più di 30 secondi',
          'È svenuto all’improvviso, senza nessun segnale prima',
          'È svenuto durante uno sforzo, nuotando o mentre era sdraiato',
          'Prima di svenire aveva batticuore, dolore al petto o mal di pancia',
          'È svenuto dopo un rumore forte e improvviso (es. una sveglia)',
          'Ha avuto scosse in tutto il corpo, il corpo rigido o i denti serrati',
          'Labbra blu o pelle grigia che non tornano subito normali',
          'Per riprendersi ha avuto bisogno di essere stimolato con forza o rianimato',
          'Dopo resta confuso o assonnato, ha mal di testa forte, vomita più volte o muove male un braccio o una gamba',
          'Ha battuto forte la testa cadendo',
          'Ha una malattia del cuore, o in famiglia qualcuno è morto all’improvviso prima dei 40 anni',
          'Può aver preso farmaci, alcol o altre sostanze, o era in una stanza chiusa con stufa o caldaia accese',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Primo svenimento, anche se ora sta bene',
          'Crisi di pianto con respiro trattenuto e perdita dei sensi (spasmo affettivo), anche se breve',
          'Svenimenti che si ripetono',
        ],
        altri: ['Si sente spesso “mancare” quando si alza in piedi'],
      },
      verde: {
        punti: [
          'Svenimento “tipico” già valutato dalla pediatra: c’erano i segnali prima e si è ripreso in pochi secondi',
          'Capogiro passato sedendosi o sdraiandosi',
        ],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Bere a sufficienza durante la giornata',
        'Evitare caldo, folla e lunghe attese in piedi',
        'Ai primi segnali: sedersi o sdraiarsi subito',
        'Alzarsi piano da sdraiato o seduto',
      ],
      approfondisci: [
        {
          titolo: 'Le manovre che aiutano (per i più grandi)',
          lista: [
            'Incrociare le gambe e premere forte una gamba contro l’altra.',
            'Stringere forte una pallina di gomma in una mano, o aprire e chiudere forte le mani.',
            'Agganciare le mani davanti a sé e tirare verso l’esterno.',
            'Continuare finché i segnali passano; poi riprendere le attività poco alla volta.',
          ],
        },
        {
          titolo: 'Situazioni che possono scatenarlo',
          lista: [
            'Forti emozioni o grande spavento',
            'Vista del sangue, prelievi',
            'Bere poco',
            'Stare a lungo in piedi, soprattutto al caldo o nella folla',
            'Sport intenso al caldo',
            'Alzarsi di colpo',
            'Dolore forte, tosse insistente o risate molto intense',
          ],
        },
        {
          titolo: 'Altri consigli',
          lista: [
            'Se sviene per il dolore, calmalo subito; se per la tosse, cura la tosse.',
            'Se succede facendo pipì o cacca, meglio farle da seduto.',
            'Quando deve stare a lungo in piedi: gambe un po’ divaricate.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Dopo il primo svenimento, anche se sta bene', 'Se gli svenimenti si ripetono'],
      approfondisci: [
        {
          titolo: 'Cosa raccontare',
          lista: [
            'Cosa stava facendo e in che posizione era',
            'Se prima era pallido, sudato o diceva di sentirsi male',
            'Quanto è durato, anche solo una stima',
            'Colore della pelle e delle labbra, eventuali scosse',
            'Come e in quanto tempo si è ripreso',
          ],
        },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: {
      protocolli: [FONTI.sincopeGenitori, FONTI.sincope, triage('Alterazione dello stato di coscienza – Sincope')],
    },
  },

  /* ------------------------------------------------------------ FAVISMO (DEFICIT DI G6PD) */
  {
    id: 'favismo',
    title: 'Favismo (G6PD)',
    short: 'Cosa evitare, segnali di crisi',
    area: 'altro',
    ...COLORI.altro,
    keywords: [
      'favismo', 'g6pd', 'deficit di g6pd', 'carenza di g6pd', 'fava', 'fave', 'legumi', 'piselli', 'pipi scura', 'urine scure',
      'pipi color coca cola', 'occhi gialli', 'ittero', 'anemia', 'globuli rossi', 'farmaci da evitare', 'naftalina',
      'paracetamolo favismo',
    ],
    cosE: {
      punti: [
        'È un difetto ereditario dei globuli rossi, più frequente nei maschi.',
        'Fave, legumi, alcuni farmaci e le infezioni possono distruggere i globuli rossi (crisi emolitica).',
        'L’unica cura è la prevenzione.',
      ],
      approfondisci: [
        {
          titolo: 'Come si manifesta',
          lista: [
            'Molti bambini non hanno nessun disturbo.',
            'Pelle e occhi gialli (ittero) e pipì molto scura.',
            'Anemia che dura nel tempo.',
            'Crisi improvvisa: tanti globuli rossi si rompono e il sangue porta meno ossigeno.',
          ],
        },
        {
          titolo: 'Cosa può scatenare una crisi',
          lista: [
            'Fave e altri legumi',
            'Alcuni farmaci, anche omeopatici, e alcuni integratori',
            'Le infezioni',
            'Uno sforzo fisico estremo',
            'La naftalina (antitarme)',
          ],
        },
        {
          titolo: 'L’elenco dei farmaci da evitare',
          testo:
            'Esiste un elenco ufficiale (AIFA e Istituto Superiore di Sanità) dei principi attivi da evitare: chiedilo alla pediatra e mostralo sempre a medici e farmacisti. Comprende anche prodotti comuni, come l’aspirina, la vitamina C (acido ascorbico) e il paracetamolo.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Pipì molto scura, color tè o coca-cola',
          'Pelle o occhi gialli che compaiono all’improvviso',
          'Molto pallido e stanco, con respiro affannoso',
          'È abbattuto, confuso o difficile da svegliare',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha mangiato fave o legumi, o preso un farmaco dell’elenco, anche se sta bene',
          'Ha la febbre o un’infezione: chiedi quale medicina usare',
          'È più pallido o stanco del solito',
        ],
        altri: [],
      },
      verde: {
        punti: ['Sta bene e segue le indicazioni su cibi e farmaci'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Niente fave e niente legumi',
        'Nessun farmaco, integratore o prodotto omeopatico senza chiedere',
        'Avvisa sempre medici, farmacisti, asilo e scuola',
        'Niente naftalina in casa',
      ],
      approfondisci: [
        {
          titolo: 'Febbre e dolore',
          testo:
            'Il paracetamolo è nell’elenco dei principi attivi da evitare: per febbre e dolore chiedi sempre alla pediatra quale medicina usare, e tieni scritta la sua indicazione.',
        },
      ],
    },
    richiamare: {
      punti: ['Prima di dare qualsiasi medicina nuova', 'Se compare la febbre'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.favismoGenitori, FONTI.favismo, FONTI.dolore],
      nota: 'I protocolli non dicono quanto sia urgente la pipì scura: per prudenza è nel semaforo rosso. Da validare.',
    },
  },
];
