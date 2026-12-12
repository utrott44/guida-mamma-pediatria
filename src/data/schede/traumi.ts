/** Area "Traumi e incidenti" */
import type { SymptomSheet } from '../symptoms';
import { CAV_MILANO, COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

export const SCHEDE_TRAUMI: SymptomSheet[] = [
  /* ------------------------------------------------------------ TRAUMA CRANICO (id storico 'testa') */
  {
    id: 'testa',
    title: 'Trauma cranico',
    short: 'Cadute e colpi alla testa',
    area: 'traumi',
    ...COLORI.traumi,
    keywords: [
      'testa', 'botta', 'botta in testa', 'ha battuto', 'ha battuto la testa', 'sbattuto', 'caduto', 'caduta', 'cade',
      'caduto dal letto', 'caduto dal fasciatoio', 'caduto dal seggiolone', 'bernoccolo', 'bozzo', 'ematoma',
      'trauma', 'trauma cranico', 'commozione', 'mal di testa', 'vomito dopo botta', 'sonnolenza dopo botta',
      'fontanella', 'svenuto dopo botta',
    ],
    cosE: {
      punti: [
        'Le botte in testa sono comunissime quando i bimbi si muovono.',
        'Quasi sempre lasciano solo un bernoccolo e un po’ di spavento.',
        'Nelle 24 ore dopo, osservalo con attenzione.',
      ],
      approfondisci: [
        {
          titolo: 'Botte in testa',
          testo:
            'Succede quando iniziano a rotolare, gattonare e camminare. Se piange subito e poi torna a giocare come prima, di solito va tutto bene.',
        },
        {
          titolo: 'Quando la caduta è “importante”',
          lista: [
            'Sotto i 2 anni: caduta da più di 90 cm (più o meno l’altezza di un fasciatoio).',
            'Sopra i 2 anni: caduta da più di 1,5 metri.',
            'Colpo forte da un oggetto pesante o lanciato veloce.',
            'Incidente in auto, o in bici o a piedi contro un veicolo.',
          ],
        },
        {
          titolo: 'I “sintomi da commozione”',
          testo:
            'Nei giorni dopo la botta può avere mal di testa che passa con il paracetamolo, stanchezza, nervosismo o sbalzi d’umore, nausea o poco appetito, sonno disturbato, capogiri. Di solito spariscono in due settimane: parlane con la pediatra.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ha meno di 3 mesi',
          'È svenuto, anche per poco',
          'Vomita, soprattutto se più volte o se ha un aspetto sofferente',
          'È insolitamente assonnato, fatica a tenere gli occhi aperti o è difficile da svegliare',
          'È confuso o agitato, non si comporta come al solito, non ricorda cosa è successo, o parla e capisce male',
          'Cammina male, perde l’equilibrio o muove meno un braccio o una gamba',
          'Vede male o doppio, o ha le pupille di grandezza diversa',
          'Mal di testa forte, o che non passa con il paracetamolo',
          'Ha una convulsione',
          'Liquido chiaro dal naso o dalle orecchie, sangue dalle orecchie, o un livido dietro l’orecchio o intorno a entrambi gli occhi',
          'Bernoccolo sui lati o dietro la testa (non sulla fronte), bernoccolo grande e molle, o un avvallamento che senti al tatto',
          'Nel lattante: la fontanella (la parte morbida in cima alla testa) è gonfia e tesa',
          'Caduta dall’alto (sotto i 2 anni da più di 90 cm, sopra i 2 anni da più di 1,5 m), incidente stradale, colpo molto violento, o è stato scosso con forza',
          'Ha una malattia della coagulazione o è stato operato alla testa',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha meno di 1 anno, anche se sembra stare bene',
          'Il bernoccolo sulla fronte è grande o cresce',
          'Nei giorni dopo: mal di testa che passa col paracetamolo, stanchezza, nervosismo o sonno disturbato',
        ],
        altri: ['Dopo la botta è più nervoso o mangia meno'],
      },
      verde: {
        punti: ['Ha pianto subito e poi è tornato a giocare', 'Piccolo bernoccolo sulla fronte che non cresce'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Freddo sul bernoccolo, avvolto in un panno',
        'Osservalo per almeno 24 ore, in un ambiente tranquillo',
        'Di notte controlla almeno 3 volte che si svegli come al solito',
        'Pasti semplici; aspetta 48 ore prima di asilo o scuola',
      ],
      approfondisci: [
        {
          titolo: 'Dopo una botta',
          lista: [
            'Tieni il freddo solo per pochi minuti, mai ghiaccio diretto sulla pelle.',
            'Nelle 24 ore dopo evita di metterti in viaggio.',
            'Per il dolore si può usare il paracetamolo, in base al peso, come indicato dalla pediatra.',
            'Guarda come mangia, gioca e dorme.',
            'Nei giorni dopo fai ancora più attenzione a evitare nuove cadute.',
          ],
        },
        {
          titolo: 'Se ha sintomi da commozione',
          lista: [
            'Evita le attività che richiedono tanta concentrazione: videogiochi, TV, lettura lunga, compiti.',
            'Fai riprendere la scuola poco alla volta; se possibile chiedi agli insegnanti qualche pausa.',
            'Lo sport solo quando regge la normale attività scolastica senza disturbi.',
          ],
        },
        {
          titolo: 'Se sei già stato in Pronto Soccorso',
          testo:
            'Nelle 24 ore dopo la visita, se compare uno dei segnali rossi, fallo rivedere subito in un ospedale con Neurochirurgia (a Milano, ad esempio, Policlinico, Niguarda o San Raffaele) oppure chiama il 112.',
        },
      ],
    },
    richiamare: {
      punti: ['Se nei giorni dopo la botta lo vedi “diverso”', 'Se i sintomi da commozione non migliorano'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.traumaCranico, FONTI.traumaGenitori, triage('Trauma cranico')],
      nota: 'La parte sul mal d’orecchio, prima in questa scheda, ora è nella scheda “Mal d’orecchio”.',
    },
  },

  /* ------------------------------------------------------------ SOFFOCAMENTO & CORPO ESTRANEO */
  {
    id: 'soffocamento',
    title: 'Soffocamento',
    sosOnly: true,
    sosFinale: 'In ogni episodio di soffocamento o di inalazione di un corpo estraneo, anche se il bambino ora sembra stare bene, chiama il 112 o fallo valutare in Pronto Soccorso: non aspettare il pediatra.',
    short: 'Ha ingoiato o inalato qualcosa',
    area: 'traumi',
    ...COLORI.traumi,
    keywords: [
      'soffoca', 'soffocamento', 'soffocato', 'ha ingoiato', 'ingoiato', 'inghiottito', 'mandato giu', 'andato di traverso',
      'boccone di traverso', 'corpo estraneo', 'inalato', 'tosse improvvisa', 'nocciolina', 'noccioline', 'arachidi',
      'frutta secca', 'uva', 'acino', 'wurstel', 'carota', 'pila', 'pila a bottone', 'batteria', 'calamita', 'calamite',
      'magnete', 'moneta', 'monetina', 'lisca', 'pezzo di gioco', 'oggetto nel naso', 'manovra di heimlich',
      'disostruzione', 'pacche sulla schiena', 'svezzamento sicuro', 'come tagliare l uva', 'non respira',
      'non riesce a respirare',
    ],
    subito: {
      titolo: 'Se gli va di traverso qualcosa',
      passi: [
        'Se tossisce, piange o riesce a parlare: lascialo tossire, non mettergli le dita in bocca alla cieca e non fare manovre. Tienilo nella posizione in cui respira meglio e chiama il 112.',
        'Se non riesce a tossire, piangere né respirare, o diventa blu: chiama subito il 112 (in vivavoce) e fai le manovre di disostruzione, se le hai imparate. Le manovre sono diverse nel lattante sotto 1 anno e nel bambino sopra 1 anno.',
        'Non dargli da mangiare né da bere.',
        'Pila a bottone, più di una calamita (o una calamita e un oggetto di metallo) o un oggetto appuntito ingoiati, anche solo forse: vai subito in Pronto Soccorso o chiama il 112.',
      ],
    },
    cosE: {
      punti: [
        'Un pezzetto di cibo o un piccolo oggetto finisce nelle vie del respiro.',
        'Da 1 a 4 anni i più pericolosi sono i cibi: frutta secca, uva, wurstel, carote crude.',
        'Anche se dopo sembra stare bene, va sempre fatto vedere.',
      ],
      approfondisci: [
        {
          titolo: 'Tosse sì, tosse no',
          testo:
            'Se tossisce, piange o parla, l’aria passa ancora: le manovre potrebbero spostare il pezzetto e bloccare del tutto il respiro. Se invece non riesce a tossire, piangere né parlare e diventa blu, il blocco è completo e servono subito le manovre di disostruzione.',
        },
        {
          titolo: 'Perché farlo vedere anche se sta bene',
          testo:
            'Fino a metà dei bambini che hanno inalato qualcosa, dopo il primo momento, non ha sintomi. Frutta secca e semi nei bronchi si gonfiano e irritano: tosse, fischi e fatica a respirare possono comparire anche ore o giorni dopo.',
        },
        {
          titolo: 'Pile a bottone e calamite',
          testo:
            'Una pila a bottone ingoiata, anche solo sospetta, è un’emergenza: può danneggiare l’esofago in poco tempo. Due o più calamite (o una calamita insieme a un oggetto di metallo) possono attaccarsi tra loro attraverso l’intestino e bucarlo.',
        },
        {
          titolo: 'Impara le manovre',
          testo:
            'Le manovre di disostruzione si imparano con un corso di primo soccorso pediatrico: chiedi alla pediatra dove farlo. In emergenza, l’operatore del 112 può guidarti.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Non riesce a respirare, tossire, piangere o parlare',
          'Labbra o viso blu',
          'Respiro rumoroso o fischiante, voce o pianto senza suono',
          'Sbava tanto, non riesce a deglutire o vomita',
          'Tosse forte che non si ferma, o fa fatica a respirare',
          'Hai il dubbio che abbia inalato un pezzetto di cibo o un oggetto (crisi di tosse improvvisa mentre mangiava o giocava), anche se ora sta bene',
          'Ha ingoiato (anche solo forse) una pila a bottone, più di una calamita (o una calamita e un oggetto di metallo), un oggetto appuntito o qualcosa di tossico',
          'Si è infilato un oggetto nel naso',
          'Forte dolore al petto o alla pancia, o sangue nel vomito o nella cacca',
          'Dopo il Pronto Soccorso: fatica a respirare, respiro rumoroso o tosse insistente',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha ingoiato un oggetto liscio e non tossico (es. una moneta) e sta bene',
          'Sente una lisca in gola o fa fatica a mangiare',
          'Nei giorni dopo un episodio di soffocamento compaiono tosse, fischi o febbre',
        ],
        altri: ['Polmoniti che tornano sempre nello stesso punto'],
      },
      verde: { punti: [], altri: [] },
    },
    aCasa: {
      punti: [
        'Uva, ciliegie e pomodorini tagliati in pezzetti di circa 5 mm',
        'Wurstel e carote a listarelle per lungo, mai a rondelle',
        'Niente frutta secca intera, caramelle, gomme e popcorn fino a 4–5 anni',
        'Mangia seduto, con un adulto: mai mentre gioca, corre o guarda la TV',
      ],
      approfondisci: [
        {
          titolo: 'Come preparare i cibi',
          lista: [
            'Cibi tondi (uva, ciliegie, olive, mozzarelline, pomodorini, polpettine): pezzetti di circa 5 mm, senza semi e noccioli.',
            'Cibi lunghi (wurstel, salsicce, carote): prima a listarelle per lungo, poi a pezzetti; mai a rondelle; togli pelle e budello.',
            'Arachidi, semi e frutta secca: da evitare fino a 4–5 anni; se li dai, tritati finissimi o in farina.',
            'Cereali in chicchi (orzo, mais, grano) e muesli: tritati finemente.',
            'Uvetta e frutta disidratata: ammollata e tagliata finemente.',
            'Cracker e biscotti molto duri: sbriciolati.',
            'Burro di arachidi e creme simili: uno strato sottile sul pane.',
            'Frutta e verdura crude dure o filamentose (mela, sedano, ananas): cotte morbide o grattugiate finemente.',
            'Verdura a foglia: cotta morbida e tritata.',
            'Carne e pesce: cotti morbidi, a pezzetti, senza nervi, ossicini e lische.',
            'Salumi e prosciutto: pezzetti più piccoli di 1 cm, dati uno alla volta.',
            'Legumi: cotti finché si schiacciano con la forchetta.',
            'Formaggi filanti: tagliati finemente.',
            'Caramelle dure e gommose, gelatine, marshmallow, gomme da masticare, popcorn, patatine: da evitare fino a 4–5 anni.',
          ],
        },
        {
          titolo: 'Regole a tavola',
          lista: [
            'A tavola, seduto con la schiena dritta; mai mentre gioca, corre, guarda TV o tablet, o in auto.',
            'Ambiente tranquillo: niente cibo mentre piange o ride.',
            'Sempre con un adulto vicino: mai da solo mentre mangia.',
            'Bocconi piccoli, masticati con calma; non forzarlo a mangiare.',
            'Cibi adatti alla sua età e a come sa masticare.',
          ],
        },
        {
          titolo: 'In casa',
          testo: 'Tieni pile a bottone, calamite, monete e pezzi piccoli di giochi fuori dalla portata dei più piccoli (controlla anche telecomandi e giocattoli).',
        },
        {
          titolo: 'Dopo il Pronto Soccorso',
          lista: [
            'Osservalo a casa per 48 ore.',
            'Fallo visitare dalla pediatra il giorno dopo (o appena possibile, se è sabato).',
            'Se compaiono fatica a respirare, respiro rumoroso o tosse insistente: chiama il 112 e torna in Pronto Soccorso.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Il giorno dopo il Pronto Soccorso, per la visita di controllo', 'Se nei giorni dopo compaiono tosse, fischi o febbre'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [
        FONTI.corpoEstraneo,
        FONTI.soffocamentoGenitori,
        FONTI.aspirazioneGenitori,
        triage('Corpo estraneo: inalazione o ingestione'),
      ],
      nota: 'Le manovre di disostruzione non sono descritte nell’app: si imparano con un corso di primo soccorso pediatrico.',
    },
  },

  /* ------------------------------------------------------------ INTOSSICAZIONI */
  {
    id: 'intossicazione',
    title: 'Intossicazioni',
    sosOnly: true,
    sosFinale: 'In caso di ingestione o sospetta intossicazione è sempre opportuno far valutare il bambino in Pronto Soccorso. Se sta male, chiama il 112.',
    short: 'Farmaci, detersivi, prodotti di casa',
    area: 'traumi',
    ...COLORI.traumi,
    keywords: [
      'intossicazione', 'intossicato', 'avvelenamento', 'avvelenato', 'veleno', 'ha bevuto', 'ha ingerito', 'ha mangiato',
      'detersivo', 'candeggina', 'varechina', 'anticalcare', 'sgorgatubi', 'capsula lavatrice', 'pastiglia lavastoviglie',
      'medicine', 'farmaci', 'pastiglie', 'ha preso le medicine', 'dose sbagliata', 'doppia dose', 'troppo paracetamolo',
      'pianta', 'bacche', 'funghi', 'fumi', 'vapori', 'monossido', 'stufa', 'pila', 'pila a bottone', 'prodotto negli occhi', 'ha ingoiato un detersivo', 'ha ingoiato una medicina',
      'ha bevuto un detersivo',
    ],
    subito: {
      titolo: 'Cosa fare subito',
      passi: [
        'Mantieni la calma e allontana il prodotto.',
        'Se respira male, è molto assonnato, ha una convulsione o ha bevuto un prodotto corrosivo (es. candeggina, anticalcare, sgorgatubi): chiama subito il 112.',
        'In caso di ingestione o sospetta intossicazione vai sempre in Pronto Soccorso o chiama il 112, anche se il bambino sembra stare bene.',
        'Porta con te la confezione, il flacone o l’etichetta del prodotto o del farmaco.',
        'Non farlo vomitare e non dargli da bere, latte o rimedi casalinghi.',
        'Pelle o occhi: togli i vestiti sporchi di prodotto e sciacqua solo con tanta acqua.',
      ],
    },
    cosE: {
      punti: [
        'Succede quando ingoia, respira o tocca una sostanza che può fare male.',
        'Farmaci e detersivi sono le cause più comuni; per un bimbo di 1–3 anni può bastare un sorso.',
        'Va sempre fatto valutare in Pronto Soccorso, anche se sembra stare bene.',
      ],
      approfondisci: [
        {
          titolo: 'Come può succedere',
          lista: [
            'Ingestione: ha mandato giù qualcosa.',
            'Inalazione: ha respirato fumi o vapori.',
            'Contatto con la pelle.',
            'Contatto con gli occhi.',
          ],
        },
        {
          titolo: 'I segni a cui fare attenzione',
          lista: [
            'Macchie o piccole ferite intorno alla bocca',
            'Tanta saliva, bava',
            'Odori strani dalla bocca o dai vestiti',
            'Dolore o bruciore a bocca, naso o gola',
            'Nausea, vomito, diarrea, mal di pancia',
            'Sudorazione',
            'Arrossamenti o ferite sulla pelle',
            'Occhi rossi, che bruciano o lacrimano',
            'Sonnolenza o comportamento strano',
          ],
        },
        {
          titolo: 'Fumi in casa (monossido di carbonio)',
          testo:
            'Se più persone in casa hanno insieme mal di testa, nausea o sonnolenza, soprattutto con stufe, caldaie o camini accesi, potrebbe essere monossido di carbonio: apri le finestre, uscite all’aperto e chiama il 112.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ha bevuto o ingoiato un prodotto corrosivo (es. candeggina, anticalcare, sgorgatubi, detersivo per lavastoviglie)',
          'Fa fatica a respirare',
          'È molto assonnato, confuso o difficile da svegliare',
          'Ha una convulsione o è svenuto',
          'Ha dolore al petto o vede male',
          'Vomita, ha tanta bava o forte dolore alla bocca, alla gola o alla pancia',
          'Gli è finito negli occhi un prodotto chimico',
          'Ha ingoiato una pila a bottone',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha ingoiato, respirato o toccato un prodotto o un farmaco, anche se ora sta bene',
          'Ha preso una dose sbagliata o doppia di una sua medicina',
          'Ha macchie intorno alla bocca o un odore strano, e non sai cosa ha preso',
        ],
        altri: ['Nausea, sudorazione o diarrea dopo un possibile contatto'],
      },
      verde: {
        punti: [],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Mai detersivi o medicine in bottiglie di acqua o bibite',
        'Prodotti per la casa in alto o chiusi a chiave',
        'Farmaci nella scatola originale, fuori dalla sua portata',
        'Prima di dare una medicina controlla sempre dose e orario',
      ],
      approfondisci: [
        {
          titolo: 'Cosa NON fare',
          lista: [
            'Non farlo vomitare.',
            'Non dargli da bere (neanche latte).',
            'Non lavare pelle e occhi con prodotti diversi dall’acqua.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Se nelle ore dopo compare un sintomo nuovo: torna in Pronto Soccorso o chiama il 112'],
      approfondisci: [
        {
          titolo: 'Cosa dire in Pronto Soccorso',
          lista: [
            'Età e peso del bambino',
            'Quando e come è successo (bevuto, respirato, toccato)',
            'Il nome del prodotto: tieni in mano la confezione',
            'Quanto ne ha preso, anche solo una stima',
            'I sintomi che vedi',
          ],
        },
      ],
    },
    fonte: {
      protocolli: [
        FONTI.intossicazioni,
        triage('Avvelenamento / Intossicazione'),
        triage('Problemi oculistici e traumi dell’occhio'),
        FONTI.febbreGenitori,
      ],
      nota: 'Il consiglio sul monossido di carbonio non è nei protocolli ospedalieri: da validare.',
    },
  },

  /* ------------------------------------------------------------ USTIONI & SCOTTATURE */
  {
    id: 'ustioni',
    title: 'Ustioni & Scottature',
    short: 'Liquidi caldi, fuoco, sole, corrente',
    area: 'traumi',
    ...COLORI.traumi,
    keywords: [
      'ustione', 'ustioni', 'ustionato', 'scottatura', 'scottato', 'si e scottato', 'bruciatura', 'bruciato', 'brucia',
      'acqua bollente', 'latte caldo', 'te caldo', 'pentola', 'forno', 'ferro da stiro', 'stufa', 'fuoco', 'fiamma',
      'vesciche', 'bolle', 'bolla', 'sole', 'scottatura solare', 'eritema solare', 'presa elettrica', 'scossa',
      'folgorazione', 'ustione chimica', 'fumo', 'incendio',
    ],
    contatto: CAV_MILANO,
    subito: {
      titolo: 'Subito dopo la scottatura',
      passi: [
        'Allontanalo da ciò che scotta. Se è la corrente, stacca prima la corrente e poi toccalo.',
        'Raffredda subito la zona con acqua fresca, non gelata, per 20 minuti: il calore continua a fare danni anche dopo.',
        'Prodotto chimico: togli i vestiti sporchi, sciacqua con tanta acqua per almeno 30 minuti e chiama il Centro Antiveleni. Se è negli occhi, chiama anche il 112.',
        'Copri con una garza pulita, senza stringere, e tienilo al caldo: i bimbi si raffreddano in fretta.',
        'Niente ghiaccio, burro, olio, dentifricio o pomate fai-da-te. Togli anelli e braccialetti vicini alla zona.',
      ],
    },
    cosE: {
      punti: [
        'La pelle si brucia con liquidi caldi, oggetti roventi, fiamme, sole, corrente o prodotti chimici.',
        'Più il bimbo è piccolo, più anche una scottatura piccola può essere seria.',
        'Il primo gesto è sempre l’acqua fresca, subito.',
      ],
      approfondisci: [
        {
          titolo: 'Quanto è profonda',
          lista: [
            'Solo rossa, calda e dolente, senza bolle: è superficiale (primo grado) e guarisce in 3–7 giorni.',
            'Con bolle di liquido chiaro e molto dolore (secondo grado): va fatta vedere.',
            'Bianca, grigia o scura, a volte poco dolente: è profonda e va vista subito.',
          ],
        },
        {
          titolo: 'Quanto è grande',
          testo: 'Per farti un’idea: il palmo della mano del bambino, dita comprese, è circa l’1% della superficie del suo corpo.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ustione su viso, labbra o collo',
          'Ha respirato fumo in un incendio: fuliggine su naso o bocca, tosse, voce rauca o fatica a respirare',
          'Dopo un incendio è confuso o ha mal di testa',
          'Ustione da corrente elettrica, o scossa forte',
          'Ustione da prodotto chimico, o prodotto chimico negli occhi',
          'Ustione ai genitali o al sederino',
          'Ustione con bolle su mani, piedi o articolazioni, o che gira tutto intorno a un braccio, una gamba o al torace',
          'Ustione estesa: con bolle e più grande di 5 palmi della sua mano, o arrossata su una parte grande del corpo',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Bolle, anche piccole, o pelle che si stacca',
          'Zone bianche, grigie o scure, anche piccole',
          'Scottatura da sole in un bimbo di 3 mesi o meno',
        ],
        altri: [
          'Nei giorni dopo la zona diventa più rossa, gonfia, con pus, o compare la febbre',
          'Non sai se la vaccinazione contro il tetano è in regola',
        ],
        azione: 'Fallo vedere oggi stesso: pediatra o Pronto Soccorso',
      },
      verde: {
        punti: ['Piccola zona solo arrossata, senza bolle (anche da sole), in un bimbo sopra i 3 mesi', 'Il dolore passa con l’acqua fresca'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Piccole scottature: acqua fresca per 20 minuti, poi copri',
        'Non bucare e non staccare le bolle',
        'Per il dolore: paracetamolo in base al peso, come indicato dalla pediatra',
        'Dopo la guarigione: niente sole sulla zona per 12 mesi',
      ],
      approfondisci: [
        {
          titolo: 'Le bolle',
          testo:
            'Proteggono la pelle che sta sotto: non bucarle e non staccarle. Se ci sono bolle l’ustione va fatta vedere: sarà il medico a decidere come medicarla.',
        },
        {
          titolo: 'Nei giorni successivi',
          lista: [
            'Segui le medicazioni indicate dal medico (di solito ogni 2–3 giorni) fino a guarigione.',
            'Se dopo qualche giorno compare la febbre, o la zona si arrossa, si gonfia o ha pus, fallo rivedere.',
            'Controlla con la pediatra che la vaccinazione contro il tetano sia in regola.',
            'Dopo la guarigione proteggi completamente la zona dal sole per 12 mesi.',
          ],
        },
        {
          titolo: 'Prevenire',
          lista: [
            'Manici delle pentole verso l’interno; bimbo lontano da fornelli, forno e ferro da stiro.',
            'Non tenerlo in braccio mentre bevi o porti liquidi caldi.',
            'Prova la temperatura dell’acqua prima del bagnetto.',
            'Copri le prese elettriche.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Se compare la febbre o la zona sembra infettata', 'Se il dolore aumenta invece di diminuire'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.ustioni, triage('Ustioni (calore, chimico, elettrica)'), FONTI.intossicazioni],
      nota: 'Alcuni consigli di primo soccorso (niente ghiaccio o rimedi casalinghi, togliere anelli, staccare la corrente, regola del palmo) e la prevenzione non sono nei protocolli ospedalieri: da validare.',
    },
  },
];
