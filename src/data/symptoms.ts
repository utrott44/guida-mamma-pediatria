/**
 * Schede informative STATICHE sui sintomi più comuni (0–3 anni).
 * ⚠️ Testi originali in BOZZA, da validare clinicamente prima dell'uso reale.
 *
 * Linguaggio: pensato per mamme, senza termini medici. Ogni blocco ha
 *  - `punti`: 2–4 frasi cortissime, leggibili in 5 secondi (prima vista);
 *  - `approfondisci`: dettagli extra, cause comuni, consigli aggiuntivi (chiuso di default).
 *
 * Nota regolatoria: le schede sono indipendenti tra loro. Nessun algoritmo
 * incrocia i sintomi né produce raccomandazioni personalizzate; nessuna dose di farmaci.
 */
export type SymptomId = 'febbre' | 'testa' | 'respiro' | 'pancia' | 'pelle' | 'pianto';

export interface Approfondimento {
  titolo: string;
  testo?: string;
  lista?: string[];
}

export interface Blocco {
  /** 2–4 punti cortissimi in prima vista */
  punti: string[];
  /** Livello "Vuoi approfondire?" */
  approfondisci: Approfondimento[];
}

export interface Luce {
  /** 2–4 segnali principali, in parole semplici */
  punti: string[];
  /** Altri segnali dello stesso colore (nell'approfondimento) */
  altri: string[];
}

export interface SymptomSheet {
  id: SymptomId;
  title: string;
  /** Sottotitolo breve per chip e hero */
  short: string;
  color: string;
  shadow: string;
  /** Tinta chiara per sfondi */
  tint: string;
  /** Parole "da mamma" e sinonimi per la ricerca */
  keywords: string[];
  cosE: Blocco;
  segnali: { rosso: Luce; arancione: Luce; verde: Luce };
  aCasa: Blocco;
  richiamare: Blocco;
}

/** Semaforo descrittivo: identico per tutte le schede */
export const SEMAFORO = {
  rosso: { label: 'Rosso', action: 'Chiama il 112 o vai al Pronto Soccorso subito' },
  arancione: { label: 'Arancione', action: 'Chiama la pediatra oggi' },
  verde: { label: 'Verde', action: 'Di solito puoi stare a casa e osservare' },
} as const;

/** Cosa tenere a portata di mano quando chiami: uguale per tutte le schede */
const PRONTA_PER_LA_TELEFONATA: Approfondimento = {
  titolo: 'Cosa tenere pronto quando chiami',
  lista: [
    'Da quanto tempo va avanti',
    'Quanto beve e quanti pannolini bagna',
    'La temperatura, se l’hai misurata, e l’ora',
    'Eventuali medicine già date, con l’orario',
    'Una foto o un breve video, se può aiutare',
  ],
};

export const SYMPTOMS: SymptomSheet[] = [
  /* ------------------------------------------------------------ FEBBRE */
  {
    id: 'febbre',
    title: 'Febbre',
    short: 'Scotta, è caldo, ha i brividi',
    color: '#00B8D4',
    shadow: '#0093AA',
    tint: '#E3F8FB',
    keywords: [
      'febbre', 'febbre alta', 'febbricola', 'scotta', 'caldo', 'bollente', 'temperatura',
      'termometro', 'brividi', 'sudato', 'fronte calda', 'gradi', '38', '39', '40',
    ],
    cosE: {
      punti: [
        'È il corpo che si difende, di solito da un virus.',
        'Si parla di febbre da 38 °C in su.',
        'Conta più come sta il bimbo del numero sul termometro.',
      ],
      approfondisci: [
        {
          titolo: 'Perché viene',
          testo:
            'Quando il corpo combatte un’infezione alza un po’ la temperatura: è un modo naturale per difendersi. Nella maggior parte dei casi si tratta di virus comuni, che passano da soli in pochi giorni.',
        },
        {
          titolo: 'Cause comuni',
          lista: ['Raffreddore e influenza', 'Mal di gola o d’orecchio', 'Virus della pancia', 'A volte dopo un vaccino, per 1–2 giorni'],
        },
        {
          titolo: 'Un segnale che rassicura',
          testo:
            'Se quando la febbre scende il bimbo torna a giocare, sorride e beve, di solito è un buon segno.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ha meno di 3 mesi e 38 °C o più',
          'Fa fatica a respirare',
          'È molto debole o non si sveglia bene',
          'Ha scosse o si irrigidisce',
          'Puntini rosso-viola che non spariscono sotto un bicchiere',
          'Labbra o viso bluastri',
          'Collo rigido o pianto lamentoso che non passa',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Ha tra 3 e 6 mesi e ha la febbre', 'La febbre dura da più di 2–3 giorni', 'Beve poco o fa poca pipì'],
        altri: [
          'Vomita più volte o ha tanta diarrea',
          'Sembra stare male anche quando la febbre scende',
          'Hai un dubbio che non passa: chiamare va sempre bene',
        ],
      },
      verde: {
        punti: ['Quando la febbre scende gioca e sorride', 'Beve e bagna i pannolini come sempre'],
        altri: ['Si calma in braccio e riposa tranquillo'],
      },
    },
    aCasa: {
      punti: ['Offri spesso da bere', 'Vestilo leggero, senza coprirlo troppo', 'Lascialo riposare'],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Latte materno, latte in formula o acqua, se già la beve: poco e spesso.',
            'Tieni la stanza aerata e non troppo calda.',
            'È normale che mangi meno: non forzarlo.',
            'Misura la febbre sempre nello stesso modo e annota ora e valore.',
          ],
        },
        {
          titolo: 'Medicine',
          testo: 'Dai medicine per la febbre solo come ti ha spiegato la pediatra. Se hai dubbi, chiamala prima.',
        },
        {
          titolo: 'Cosa evitare',
          lista: ['Spugnature con acqua fredda o alcol', 'Coperte pesanti per “farla sudare”'],
        },
      ],
    },
    richiamare: {
      punti: ['Se dopo 2–3 giorni non migliora', 'Se compare qualcosa di nuovo', 'Se ti senti insicura'],
      approfondisci: [
        {
          titolo: 'Altre situazioni',
          lista: [
            'La febbre torna dopo qualche giorno di benessere',
            'Compaiono mal d’orecchio, tosse forte, macchie o vomito',
          ],
        },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
  },

  /* ------------------------------------------------------------ TESTA & ORECCHIE */
  {
    id: 'testa',
    title: 'Testa & Orecchie',
    short: 'Botte in testa, mal d’orecchio',
    color: '#FF6B6B',
    shadow: '#D94F4F',
    tint: '#FFECEC',
    keywords: [
      'testa', 'botta', 'botta in testa', 'ha battuto', 'sbattuto', 'caduto', 'caduta', 'cade', 'bernoccolo',
      'trauma', 'orecchio', 'orecchie', 'mal d orecchio', 'mal di orecchio', 'otite', 'si tocca l orecchio',
      'tira l orecchio', 'mal di testa', 'fontanella',
    ],
    cosE: {
      punti: [
        'Le botte in testa sono comunissime quando i bimbi si muovono.',
        'Quasi sempre lasciano solo un bernoccolo e un po’ di spavento.',
        'Il mal d’orecchio arriva spesso insieme al raffreddore.',
      ],
      approfondisci: [
        {
          titolo: 'Botte in testa',
          testo:
            'Succede quando iniziano a rotolare, gattonare e camminare. Se piange subito e poi torna a giocare come prima, di solito va tutto bene. Nelle ore dopo osservalo con calma.',
        },
        {
          titolo: 'Mal d’orecchio: come te ne accorgi',
          lista: [
            'Si tocca o si tira l’orecchio',
            'È più nervoso e dorme male',
            'Piange di più quando è sdraiato',
            'A volte ha anche la febbre',
          ],
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Dopo la botta è svenuto, anche per poco',
          'Vomita più volte dopo la botta',
          'È molto assonnato o confuso',
          'Ha scosse o non muove bene braccia o gambe',
          'Sangue o liquido chiaro da naso o orecchio dopo la botta',
          'La parte morbida in cima alla testa è gonfia e tesa',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Ha meno di 1 anno e ha preso una botta in testa', 'Il bernoccolo è grande o cresce', 'Esce liquido dall’orecchio'],
        altri: ['Dopo la botta è più nervoso o mangia meno', 'Mal d’orecchio con febbre o che non si calma'],
      },
      verde: {
        punti: ['Ha pianto subito e poi è tornato a giocare', 'Piccolo bernoccolo che non cresce'],
        altri: ['Lieve fastidio all’orecchio durante il raffreddore, ma è vivace'],
      },
    },
    aCasa: {
      punti: ['Sul bernoccolo: freddo avvolto in un panno', 'Osservalo bene per 24 ore', 'Per l’orecchio: testa un po’ sollevata'],
      approfondisci: [
        {
          titolo: 'Dopo una botta',
          lista: [
            'Tieni il freddo solo per pochi minuti, mai ghiaccio diretto sulla pelle.',
            'Guarda come mangia, gioca e dorme.',
            'Se si addormenta, controlla ogni tanto che respiri tranquillo e che, se lo tocchi, reagisca come sempre.',
          ],
        },
        {
          titolo: 'Per il mal d’orecchio',
          lista: [
            'Lava spesso il nasino con soluzione fisiologica.',
            'Non mettere bastoncini nell’orecchio.',
            'Non usare gocce senza averne parlato con la pediatra.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Se il mal d’orecchio dura più di 1–2 giorni', 'Se nei giorni dopo la botta lo vedi “diverso”'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Compare la febbre', 'Esce liquido dall’orecchio', 'Non riesce a dormire per il dolore'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
  },

  /* ------------------------------------------------------------ RESPIRO & TOSSE */
  {
    id: 'respiro',
    title: 'Respiro & Tosse',
    short: 'Tosse, catarro, naso chiuso',
    color: '#FFB703',
    shadow: '#D99A00',
    tint: '#FFF5DA',
    keywords: [
      'tosse', 'tossisce', 'catarro', 'muco', 'moccio', 'raffreddore', 'raffreddato', 'naso chiuso',
      'naso che cola', 'respira male', 'respiro', 'respira', 'fiato', 'affanno', 'fischio', 'sibilo',
      'tosse abbaiante', 'starnuti', 'bronchiolite', 'soffoca', 'rantolo', 'gola',
    ],
    cosE: {
      punti: [
        'La tosse aiuta a buttare fuori il catarro.',
        'Spesso accompagna il raffreddore.',
        'Può durare anche 2–3 settimane.',
      ],
      approfondisci: [
        {
          titolo: 'Perché il naso chiuso dà tanto fastidio',
          testo:
            'I bimbi piccoli respirano soprattutto dal naso: quando è chiuso fanno fatica a mangiare e a dormire. Per questo lavare il nasino aiuta molto.',
        },
        {
          titolo: 'Cause comuni',
          lista: ['Raffreddore', 'Virus di stagione', 'Aria secca o fumo in casa'],
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Respira veloce e con tanta fatica',
          'Labbra o viso bluastri',
          'Si ferma col respiro',
          'Tossisce e soffoca dopo aver messo in bocca qualcosa',
          'La pelle tra le costole o sotto il collo si infossa a ogni respiro',
          'È così stanco che non riesce a piangere, mangiare o stare sveglio',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Ha meno di 3 mesi e tossisce', 'Fischia quando respira', 'Fa fatica a finire la poppata'],
        altri: ['Tosse con febbre da più di 2–3 giorni', 'Tosse “da cane che abbaia” o voce rauca, soprattutto di notte'],
      },
      verde: {
        punti: ['Tossisce, ma respira tranquillo e mangia', 'Naso che cola, ma è sereno e vivace'],
        altri: ['Tossisce di più la notte, ma di giorno gioca'],
      },
    },
    aCasa: {
      punti: ['Lava spesso il nasino', 'Offri da bere poco e spesso', 'Niente fumo in casa né in auto'],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Lava il naso soprattutto prima della poppata e della nanna.',
            'Tieni la stanza aerata e non troppo calda.',
            'Per la nanna: sempre a pancia in su, nel suo lettino.',
          ],
        },
        {
          titolo: 'Sciroppi e rimedi',
          testo: 'Non dare sciroppi o rimedi per la tosse senza averne parlato con la pediatra.',
        },
      ],
    },
    richiamare: {
      punti: ['Se la tosse peggiora invece di migliorare', 'Se dura più di 3 settimane'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Compare febbre alta', 'Rifiuta di mangiare', 'Ti sembra che respiri “strano”'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
  },

  /* ------------------------------------------------------------ PANCIA */
  {
    id: 'pancia',
    title: 'Pancia',
    short: 'Vomito, rigurgito, diarrea',
    color: '#9B72CF',
    shadow: '#7B53AF',
    tint: '#F1EAFA',
    keywords: [
      'pancia', 'pancino', 'vomito', 'vomita', 'rigurgito', 'rigurgita', 'rigurgiti', 'diarrea', 'scariche',
      'cacca', 'feci', 'stitichezza', 'stitico', 'non fa la cacca', 'mal di pancia', 'nausea', 'aria nella pancia',
      'pancia gonfia', 'disidratato', 'gastroenterite', 'reflusso',
    ],
    cosE: {
      punti: [
        'Piccoli rigurgiti dopo la poppata sono normali.',
        'Vomito e diarrea di solito sono un virus che passa.',
        'La cosa importante è che beva abbastanza.',
      ],
      approfondisci: [
        {
          titolo: 'Rigurgito o vomito?',
          testo:
            'Il rigurgito è un po’ di latte che torna su senza sforzo, spesso dopo la poppata. Il vomito è più abbondante e con sforzo. Il rigurgito di solito diminuisce crescendo.',
        },
        {
          titolo: 'Perché bisogna bere',
          testo:
            'Con vomito e diarrea il corpo perde acqua. Un bimbo che beve e fa pipì regolarmente, di solito, sta affrontando bene il virus.',
        },
        {
          titolo: 'Cause comuni',
          lista: ['Virus della pancia (spesso girano all’asilo)', 'Troppo latte in una volta', 'Cambi di alimentazione'],
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Vomito verde o con sangue',
          'Pancia gonfia, dura e che fa molto male',
          'È molto debole o non si sveglia bene',
          'Niente pipì da molte ore e bocca secca',
          'Occhi infossati o pianto senza lacrime',
          'Tanto sangue nella cacca',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Ha meno di 6 mesi e vomita o ha diarrea', 'Vomita tutto quello che beve', 'Bagna meno pannolini'],
        altri: [
          'Diarrea molto frequente o da più di qualche giorno',
          'Un po’ di sangue nella cacca, o cacca molto chiara, quasi bianca',
          'Rigurgiti abbondanti con pianto durante la poppata o crescita lenta',
        ],
      },
      verde: {
        punti: ['Piccoli rigurgiti, ma è sereno e cresce', 'Qualche scarica morbida, ma beve e gioca'],
        altri: ['Ha vomitato una volta sola e poi sta bene'],
      },
    },
    aCasa: {
      punti: ['Dai da bere poco e spesso', 'Continua ad allattare', 'Lava bene le mani dopo ogni cambio'],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Un sorso o un cucchiaino ogni pochi minuti, con pazienza.',
            'Se allatti, poppate più brevi e più frequenti.',
            'Dopo la poppata tienilo in braccio dritto per qualche minuto.',
          ],
        },
        {
          titolo: 'Bustine per reidratare',
          testo: 'Esistono soluzioni da bere che aiutano a recuperare i liquidi: chiedi alla pediatra se e come usarle.',
        },
      ],
    },
    richiamare: {
      punti: ['Se non migliora in 1–2 giorni', 'Se fa meno pipì o è molto stanco'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Il rigurgito sembra fargli male', 'Ti sembra che cresca poco', 'Ha la bocca asciutta'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
  },

  /* ------------------------------------------------------------ PELLE & MACCHIE */
  {
    id: 'pelle',
    title: 'Pelle & Macchie',
    short: 'Puntini, macchie, arrossamenti',
    color: '#B388EB',
    shadow: '#9068C9',
    tint: '#F5EEFD',
    keywords: [
      'pelle', 'macchie', 'macchia', 'macchioline', 'puntini', 'puntini rossi', 'bolle', 'bollicine', 'brufoli',
      'eruzione', 'esantema', 'rossore', 'arrossato', 'arrossamento', 'prurito', 'si gratta', 'gratta', 'sfogo',
      'dermatite', 'pannolino', 'crosta lattea', 'orticaria', 'pelle secca', 'giallo', 'ittero', 'puntura',
      'morso', 'gonfiore',
    ],
    cosE: {
      punti: [
        'La pelle dei bimbi è delicata e si arrossa facilmente.',
        'Tante macchie e puntini sono innocui.',
        'Alcuni virus fanno comparire macchie, spesso con febbre.',
      ],
      approfondisci: [
        {
          titolo: 'Cause comuni',
          lista: [
            'Sudore e caldo (puntini nelle pieghe)',
            'Pannolino che sfrega',
            'Saliva intorno alla bocca',
            'Pelle secca',
            'Virus tipici dei bambini',
            'Punture di insetto',
          ],
        },
        {
          titolo: 'Il trucco del bicchiere',
          testo:
            'Premi un bicchiere trasparente sulle macchie: se si vedono ancora attraverso il vetro e non sbiadiscono, chiama subito il 112.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Puntini rosso-viola che non spariscono sotto un bicchiere',
          'Labbra, viso o lingua si gonfiano all’improvviso',
          'Macchie e fa fatica a respirare',
          'Pelle molto pallida, grigia o “a chiazze” e bimbo poco reattivo',
          'Grandi bolle o pelle che si stacca',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Macchie insieme alla febbre', 'Zona rossa, calda e gonfia che si allarga', 'Pelle o occhi giallini'],
        altri: [
          'Prurito così forte che non lo fa dormire',
          'Arrossamento da pannolino che non migliora in 2–3 giorni',
        ],
      },
      verde: {
        punti: ['Puntini da caldo nelle pieghe', 'Lieve rossore da pannolino che migliora'],
        altri: ['Qualche zona di pelle secca, con bimbo sereno'],
      },
    },
    aCasa: {
      punti: ['Cambia spesso il pannolino', 'Vestiti di cotone, non troppo coperto', 'Fai una foto alle macchie'],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Lascia la pelle all’aria per qualche minuto a ogni cambio.',
            'Lava con acqua tiepida e un detergente delicato.',
            'Asciuga tamponando, senza strofinare.',
            'Tieni le unghie corte, così non si graffia.',
          ],
        },
        {
          titolo: 'Perché la foto è utile',
          testo: 'Le macchie cambiano in fretta: una foto aiuta la pediatra a capire come erano all’inizio.',
        },
      ],
    },
    richiamare: {
      punti: ['Se le macchie si allargano o cambiano', 'Se compare la febbre'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Dopo qualche giorno di cure semplici non vedi miglioramenti', 'Il bimbo è più giù del solito'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
  },

  /* ------------------------------------------------------------ PIANTO & COLICHE */
  {
    id: 'pianto',
    title: 'Pianto & Coliche',
    short: 'Piange tanto, coliche',
    color: '#2EC4B6',
    shadow: '#20A094',
    tint: '#E2F7F5',
    keywords: [
      'pianto', 'piange', 'piange sempre', 'piange tanto', 'coliche', 'colica', 'non dorme', 'nervoso',
      'irritabile', 'inconsolabile', 'urla', 'strilla', 'agitato', 'nanna', 'sonno', 'dentini', 'denti',
      'si inarca', 'capricci',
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
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Pianto strano, lamentoso, con bimbo molto giù',
          'Ha meno di 3 mesi, piange e ha la febbre',
          'Ti senti al limite: metti il bimbo nella culla e chiedi aiuto subito',
          'Pianto con vomito verde o pancia gonfia e dura',
          'Pianto dopo una caduta e non si muove come al solito',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Non si calma da più di 2–3 ore', 'Il pianto è cambiato all’improvviso', 'Mangia poco o vomita spesso'],
        altri: ['Pianto insieme a febbre, diarrea o altri disturbi'],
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
  },
];

export const SYMPTOMS_BY_ID: Record<SymptomId, SymptomSheet> = Object.fromEntries(
  SYMPTOMS.map((s) => [s.id, s]),
) as Record<SymptomId, SymptomSheet>;

export const isSymptomId = (v: string): v is SymptomId => v in SYMPTOMS_BY_ID;

/* ------------------------------------------------------------------ */
/* Ricerca testuale con sinonimi (solo filtro, nessuna valutazione)    */
/* ------------------------------------------------------------------ */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’'`]/g, ' ')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export interface SearchHit {
  id: SymptomId;
  /** Parola chiave che ha fatto scattare la corrispondenza */
  matched: string;
}

export function searchSymptoms(query: string): SearchHit[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  const hits: SearchHit[] = [];
  for (const s of SYMPTOMS) {
    const candidates = [s.title, ...s.keywords];
    let best: string | null = null;
    let bestScore = 0;
    for (const k of candidates) {
      const nk = normalize(k);
      let score = 0;
      if (nk === q) score = 4;
      else if (nk.startsWith(q)) score = 3;
      else if (nk.includes(q)) score = 2;
      else if (nk.length >= 3 && q.includes(nk)) score = 1.5;
      if (score > bestScore) {
        bestScore = score;
        best = k;
      }
    }
    if (best) hits.push({ id: s.id, matched: best });
  }
  return hits;
}
