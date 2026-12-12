/** Area "Febbre e infezioni" */
import type { SymptomSheet } from '../symptoms';
import { COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

export const SCHEDE_FEBBRE: SymptomSheet[] = [
  /* ------------------------------------------------------------ FEBBRE */
  {
    id: 'febbre',
    title: 'Febbre',
    short: 'Scotta, è caldo, ha i brividi',
    area: 'febbre',
    ...COLORI.febbre,
    keywords: [
      'febbre', 'febbre alta', 'febbricola', 'scotta', 'caldo', 'bollente', 'temperatura', 'termometro',
      'brividi', 'sudato', 'fronte calda', 'gradi', '38', '39', '40', 'paracetamolo', 'antifebbrile',
      'antipiretico', 'tachipirina', 'ibuprofene', 'misurare la febbre', 'ascella',
    ],
    cosE: {
      punti: [
        'È il corpo che si difende, di solito da un virus.',
        'Si parla di febbre da 38 °C in su, misurata sotto l’ascella.',
        'Conta più come sta il bimbo del numero sul termometro.',
      ],
      approfondisci: [
        {
          titolo: 'Come misurarla',
          testo:
            'Usa un termometro elettronico sotto l’ascella, a qualsiasi età (va bene anche quello per l’orecchio). Non misurarla nel sederino: non è consigliato a nessuna età. Sotto l’ascella il valore è circa mezzo grado più basso di quello interno: è normale.',
        },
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
          titolo: 'Un segnale che rassicura (ma non basta da solo)',
          testo:
            'Se quando la febbre scende il bimbo torna a giocare, sorride e beve, di solito è un buon segno. Però la febbre che scende con la medicina non basta a dire che non è niente di serio: guarda sempre anche come respira, come beve e come reagisce.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ha 3 mesi o meno e 38 °C o più',
          'Fa fatica a respirare, respira molto veloce o “geme” a ogni respiro',
          'È molto debole, non reagisce o non riesci a tenerlo sveglio',
          'Pianto debole, lamentoso o acuto che non si calma',
          'Pelle molto pallida, grigia o a chiazze, oppure labbra bluastre',
          'Macchioline rosso-viola che non spariscono premendo un bicchiere',
          'Collo rigido, oppure fontanella (la parte morbida della testa) gonfia',
          'Ha una convulsione (scosse o si irrigidisce)',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha tra 3 e 6 mesi e 38 °C o più',
          'La febbre dura da 5 giorni o più',
          'Beve poco, fa poca pipì o ha la bocca asciutta',
          'È meno vivace del solito, non sorride o si sveglia a fatica',
        ],
        altri: [
          'Respira più veloce del solito o allarga le narici a ogni respiro',
          'Brividi forti che lo scuotono',
          'Un braccio o una gamba gonfi, oppure non li vuole muovere',
          'Vomita più volte o ha tanta diarrea',
          'Febbre senza una causa evidente (niente raffreddore, tosse o mal d’orecchio): a volte è un’infezione della pipì',
          'Ti senti in ansia o insicura nel gestirlo: chiamare va sempre bene',
        ],
      },
      verde: {
        punti: ['Quando la febbre scende gioca e sorride', 'Beve e bagna i pannolini come sempre'],
        altri: ['Pelle e labbra di colore normale', 'Si sveglia facilmente e piange con voce forte'],
      },
    },
    aCasa: {
      punti: [
        'Offri spesso da bere',
        'Vestilo leggero, senza coprirlo troppo',
        'Niente spugnature né bagni freddi',
        'La medicina serve se sta male, non per il numero',
      ],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Latte materno, latte in formula o acqua, se già la beve: poco e spesso.',
            'Tieni la stanza aerata e non troppo calda.',
            'È normale che mangi meno: non forzarlo.',
            'Misura la febbre sempre nello stesso modo e annota ora e valore.',
            'Finché ha la febbre tienilo a casa da nido e scuola.',
          ],
        },
        {
          titolo: 'Il paracetamolo: cosa sapere',
          lista: [
            'La dose giusta dipende dal peso, non dall’età: segui quella indicata dalla pediatra.',
            'Meglio lo sciroppo per bocca. La supposta solo se vomita o rifiuta lo sciroppo; non spezzarla mai.',
            'Si può dare anche a stomaco vuoto e calma anche il dolore.',
            'Fa effetto dopo 30–60 minuti. Va bene anche se la febbre scende solo di mezzo grado: non serve arrivare sotto i 37 °C.',
            'Dare più medicina o anticiparla non fa scendere prima la febbre e può causare gravi intossicazioni: rispetta gli orari indicati.',
            'Non previene le convulsioni da febbre.',
            'Se vomita più di mezz’ora dopo averlo preso, non ridarlo: è già stato assorbito.',
          ],
        },
        {
          titolo: 'Altre medicine',
          lista: [
            'Per la febbre non si usano aspirina né cortisone.',
            'L’ibuprofene solo se lo indica la pediatra: mai sotto i 3 mesi, né se beve poco, vomita, ha diarrea o ha la varicella.',
            'Non alternare paracetamolo e ibuprofene.',
          ],
        },
        {
          titolo: 'Se pensi di aver sbagliato dose',
          testo: 'Chiama subito il Centro Antiveleni: Milano 02 6610 1029 – Pavia 0382 24444.',
        },
        {
          titolo: 'Cosa evitare',
          lista: ['Spugnature, panni bagnati, bagni freddi o alcol: non servono', 'Coperte pesanti per “farla sudare”'],
        },
      ],
    },
    richiamare: {
      punti: ['Se non migliora o compare qualcosa di nuovo', 'Se la febbre dura da 5 giorni o più', 'Se ti senti in ansia: chiamare va sempre bene'],
      approfondisci: [
        {
          titolo: 'Altre situazioni',
          lista: [
            'La febbre torna dopo qualche giorno di benessere',
            'Compaiono mal d’orecchio, tosse forte, macchie o vomito',
            'Ha avuto una convulsione con la febbre, anche se ora sta bene',
          ],
        },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: {
      protocolli: [FONTI.febbreGenitori, triage('Alterazione della temperatura corporea'), FONTI.sepsi, FONTI.dolore],
    },
  },

  /* ------------------------------------------------------------ FEBBRE DA 5 GIORNI */
  {
    id: 'febbre-lunga',
    title: 'Febbre da 5 giorni',
    short: 'Febbre alta che non passa',
    area: 'febbre',
    ...COLORI.febbre,
    keywords: [
      'febbre lunga', 'febbre che non passa', 'febbre da giorni', 'febbre da 5 giorni', 'febbre da una settimana',
      '5 giorni', 'cinque giorni', 'kawasaki', 'malattia di kawasaki', 'occhi rossi', 'labbra screpolate',
      'lingua a fragola', 'mani gonfie', 'piedi gonfi', 'pelle che si spella', 'mis c', 'mis-c', 'covid',
    ],
    cosE: {
      punti: [
        'Quasi sempre è un virus che ci mette un po’ di più a passare.',
        'Se la febbre dura 5 giorni o più, il bimbo va visitato.',
        'Raramente è una malattia da curare presto, come la malattia di Kawasaki.',
      ],
      approfondisci: [
        {
          titolo: 'La malattia di Kawasaki',
          testo:
            'È un’infiammazione dei vasi sanguigni che colpisce soprattutto i bimbi sotto i 5 anni (più spesso intorno ai 2). Si cura in ospedale e la cura funziona meglio se inizia presto, entro 7–10 giorni dall’inizio della febbre: per questo è importante non aspettare.',
        },
        {
          titolo: 'I segni da notare',
          lista: [
            'Febbre alta che scende poco con le medicine',
            'Occhi rossi, senza cispe',
            'Labbra rosse e screpolate, lingua rossa “a fragola”',
            'Macchie rosse sulla pelle',
            'Mani e piedi rossi o gonfi (dopo 2–3 settimane la pelle delle dita può spellarsi)',
            'Una ghiandola gonfia sul collo (linfonodo), di solito da un lato',
          ],
        },
        {
          titolo: 'Nei bimbi più piccoli',
          testo: 'Sotto l’anno i segni possono essere pochi e sfumati: una febbre che dura tanto merita sempre una visita.',
        },
        {
          titolo: 'Dopo il Covid (MIS-C)',
          testo:
            'Raramente, qualche settimana dopo un’infezione da Covid, può comparire un’infiammazione simile (si chiama MIS-C): febbre alta, mal di pancia, vomito o diarrea, occhi rossi, macchie sulla pelle, grande stanchezza. Anche in questo caso serve una visita.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'È molto debole, non reagisce o fatica a stare sveglio',
          'Pelle molto pallida, grigia o a chiazze',
          'Fa fatica a respirare',
          'Macchioline rosso-viola che non spariscono premendo un bicchiere',
          'Dolore al petto, oppure sembra svenire',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'La febbre dura da 5 giorni o più',
          'Febbre con occhi rossi, labbra screpolate o mani e piedi gonfi',
          'Febbre con mal di pancia, vomito o diarrea e tanta stanchezza',
        ],
        altri: [
          'Dopo la febbre la pelle di mani e piedi si spella',
          'Ha avuto il Covid (o un contatto) nelle ultime 4 settimane e ora ha febbre alta',
        ],
      },
      verde: {
        punti: ['Febbre da pochi giorni e, quando scende, gioca e beve', 'Nessuno degli altri segni elencati qui sopra'],
        altri: [],
      },
    },
    aCasa: {
      punti: ['Segna ogni giorno temperatura e orari', 'Fai foto a occhi, labbra, pelle e mani', 'Offri spesso da bere'],
      approfondisci: [
        {
          titolo: 'Perché il diario aiuta',
          testo:
            'Sapere da quanti giorni c’è la febbre e come cambiano i segni aiuta la pediatra a capire se servono esami. Le foto sono utili perché alcuni segni vanno e vengono.',
        },
        {
          titolo: 'Medicine',
          testo: 'Per il malessere segui i consigli della scheda Febbre. Non dare aspirina di tua iniziativa.',
        },
      ],
    },
    richiamare: {
      punti: ['Quando la febbre arriva al 5° giorno', 'Se compare uno dei segni della malattia di Kawasaki'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.kawasaki, FONTI.misc, FONTI.febbreGenitori, triage('Alterazione della temperatura corporea')],
    },
  },

  /* ------------------------------------------------------------ CONVULSIONE CON FEBBRE */
  {
    id: 'convulsione',
    title: 'Convulsione con febbre',
    short: 'Scosse, si irrigidisce, occhi al cielo',
    area: 'febbre',
    ...COLORI.febbre,
    keywords: [
      'convulsione', 'convulsioni', 'convulsione febbrile', 'crisi', 'crisi convulsiva', 'scosse', 'tremori',
      'si irrigidisce', 'rigido', 'occhi al cielo', 'occhi all indietro', 'sguardo fisso', 'perde i sensi',
      'svenuto con febbre', 'epilessia', 'attacco',
    ],
    subito: {
      titolo: 'Durante la crisi',
      passi: [
        'Resta calma e guarda l’orologio: segna quando inizia.',
        'Mettilo sul fianco, su una superficie sicura, lontano da spigoli.',
        'Non mettergli niente in bocca, non dargli da bere né medicine per bocca, non scuoterlo.',
        'Se è la prima volta, se dura più di 2–3 minuti o se si ripete: chiama il 112.',
        'Se il medico ti ha prescritto un farmaco per le crisi, usalo come ti ha spiegato e chiama il 112.',
      ],
    },
    cosE: {
      punti: [
        'Con la febbre alcuni bimbi hanno una crisi: perdono i sensi, si irrigidiscono, hanno scosse.',
        'Capita a 2–5 bimbi su 100 tra i 6 mesi e i 5 anni.',
        'Fa tanta paura, ma di solito è breve e non lascia conseguenze.',
      ],
      approfondisci: [
        {
          titolo: 'Come si presenta',
          testo:
            'Il bimbo perde i sensi, ha lo sguardo fisso o gli occhi rivolti in alto, può diventare pallido o bluastro, si irrigidisce e ha scosse a braccia e gambe. Poi i muscoli si rilassano e di solito si addormenta profondamente.',
        },
        {
          titolo: 'Perché succede',
          testo:
            'Non è una malattia del cervello: in questa età alcuni bimbi sono più sensibili alla febbre. Può ripetersi con altre febbri fino ai 5 anni, poi di solito scompare.',
        },
        {
          titolo: 'Quando si chiama “complessa”',
          testo:
            'Se riguarda solo una parte del corpo, dura più di 15 minuti, si ripete nelle 24 ore o lascia dei segni dopo (ad esempio un braccio debole). In questi casi serve sempre il medico.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'È la prima convulsione della sua vita',
          'Ha meno di 18 mesi',
          'La crisi dura più di 2–3 minuti o non si ferma',
          'Si ripete nelle 24 ore',
          'Scosse solo da un lato del corpo, oppure dopo non muove bene un braccio o una gamba',
          'Dopo la crisi resta confuso o non si risveglia bene',
          'Fa fatica a respirare o ha le labbra blu',
          'Collo rigido, fontanella gonfia o macchie che non spariscono premendo un bicchiere',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha già avuto crisi simili, è durata poco e ora sta bene: avvisa subito la pediatra',
          'Serve capire da dove viene la febbre',
        ],
        altri: ['Dopo la crisi è molto stanco, ma si sveglia e ti riconosce'],
      },
      verde: { punti: [], altri: [] },
    },
    aCasa: {
      punti: ['Dopo la crisi lascialo riposare sul fianco', 'Scoprilo dai vestiti pesanti', 'Annota quanto è durata e com’era'],
      approfondisci: [
        {
          titolo: 'Le medicine per la febbre',
          testo:
            'Nei bimbi che hanno avuto convulsioni, i protocolli pediatrici ospedalieri indicano di dare l’antifebbrile (paracetamolo, nella dose per il suo peso) quando la febbre supera i 38 °C sotto l’ascella. Serve a farlo stare meglio: non previene una nuova crisi.',
        },
        {
          titolo: 'Cosa NON fare',
          lista: [
            'Non aprirgli la bocca a forza e non mettergli niente tra i denti.',
            'Non dargli da bere né medicine per bocca durante la crisi.',
            'Non scuoterlo e non dargli schiaffetti.',
            'Non bagnarlo con acqua fredda.',
          ],
        },
        {
          titolo: 'Se ha già avuto crisi',
          testo:
            'Chiedi alla pediatra un piano scritto: cosa fare, quando usare l’eventuale farmaco prescritto per le crisi e quando chiamare il 112. Tienilo a portata di mano.',
        },
      ],
    },
    richiamare: {
      punti: ['Sempre, dopo ogni convulsione, anche breve', 'Per capire la causa della febbre'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.convGenitori, FONTI.convProtocollo, FONTI.febbreGenitori, triage('Convulsioni')],
    },
  },

  /* ------------------------------------------------------------ MAL D'ORECCHIO */
  {
    id: 'orecchio',
    title: 'Mal d’orecchio',
    short: 'Si tocca l’orecchio, otite',
    area: 'febbre',
    ...COLORI.febbre,
    keywords: [
      'orecchio', 'orecchie', 'mal d orecchio', 'mal di orecchio', 'otite', 'si tocca l orecchio', 'tira l orecchio',
      'esce liquido dall orecchio', 'pus orecchio', 'orecchio che cola', 'otalgia', 'non sente', 'tappo',
      'qualcosa nell orecchio', 'mastoidite',
    ],
    cosE: {
      punti: [
        'Spesso arriva con il raffreddore: è l’otite (infiammazione dell’orecchio).',
        'In più di 8 casi su 10 passa da sola in pochi giorni.',
        'La cosa più importante è calmare il dolore.',
      ],
      approfondisci: [
        {
          titolo: 'Come te ne accorgi',
          lista: ['Si tocca o si tira l’orecchio', 'È più nervoso e dorme male', 'Piange di più quando è sdraiato', 'A volte ha anche la febbre'],
        },
        {
          titolo: 'Antibiotico sì o no?',
          testo:
            'Non sempre serve: dipende dall’età e da come sta il bimbo, e lo decide la pediatra dopo averlo visitato. A volte propone di aspettare 2–3 giorni e ricontrollare (si chiama “vigile attesa”).',
        },
        {
          titolo: 'Per prevenire le otiti',
          lista: [
            'Niente fumo vicino al bimbo.',
            'Il ciuccio solo per addormentarsi.',
            'L’allattamento al seno (solo latte materno almeno nei primi 3 mesi) protegge.',
            'Il vaccino contro lo pneumococco aiuta a prevenire la prima otite.',
          ],
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Esce liquido chiaro dall’orecchio dopo una botta in testa',
          'Dietro l’orecchio è gonfio, rosso o l’orecchio sembra “staccarsi” dalla testa',
          'Non sente più all’improvviso e ha giramenti di testa, vomito o forte mal di testa',
          'È molto abbattuto, ha il collo rigido o vomita più volte',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Il dolore non passa con l’antidolorifico',
          'Esce pus o sangue dall’orecchio e ha la febbre',
          'Ha meno di 6 mesi e sembra avere mal d’orecchio',
          'Il dolore dura da 2 giorni, o la febbre arriva a 39 °C',
        ],
        altri: [
          'Esce liquido dall’orecchio, anche senza febbre',
          'Si è infilato qualcosa nell’orecchio: non provare a toglierlo da sola',
        ],
      },
      verde: {
        punti: ['Lieve fastidio durante il raffreddore, ma gioca', 'Il dolore si calma con l’antidolorifico'],
        altri: [],
      },
    },
    aCasa: {
      punti: ['Calma il dolore come indicato dalla pediatra', 'Lava spesso il nasino', 'Niente bastoncini nell’orecchio'],
      approfondisci: [
        {
          titolo: 'Contro il dolore',
          testo:
            'Paracetamolo o ibuprofene, nella dose giusta per il suo peso, come indicato dalla pediatra. L’ibuprofene non si usa sotto i 3 mesi.',
        },
        {
          titolo: 'Cosa evitare',
          lista: [
            'Gocce nell’orecchio senza il parere della pediatra (soprattutto se esce liquido).',
            'Prodotti “naturali” per il mal d’orecchio: sono sconsigliati.',
            'Bastoncini di cotone nell’orecchio.',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Se il dolore dura da 2 giorni', 'Se compare febbre alta o esce liquido'],
      approfondisci: [
        {
          titolo: 'Altre situazioni',
          lista: ['Non riesce a dormire per il dolore', 'Dopo 2–3 giorni di attesa o di cura ha ancora dolore o febbre'],
        },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: { protocolli: [FONTI.otite, triage('Problemi orecchio / naso / gola')] },
  },

  /* ------------------------------------------------------------ MAL DI GOLA */
  {
    id: 'gola',
    title: 'Mal di gola',
    short: 'Gola rossa, placche, fa male deglutire',
    area: 'febbre',
    ...COLORI.febbre,
    keywords: [
      'gola', 'mal di gola', 'gola rossa', 'placche', 'tonsille', 'tonsillite', 'faringite', 'faringotonsillite',
      'streptococco', 'tampone', 'test rapido', 'deglutire', 'fa male inghiottire', 'ghiandole gonfie',
      'linfonodi collo', 'sbava', 'tonsillectomia', 'scarlattina',
    ],
    cosE: {
      punti: [
        'Quasi sempre è un virus e passa da solo in pochi giorni.',
        'A volte è un batterio (lo streptococco): serve un test rapido.',
        'Solo guardando la gola non si capisce la differenza.',
      ],
      approfondisci: [
        {
          titolo: 'Il test rapido',
          testo:
            'È un tampone in gola che dà la risposta in pochi minuti. Se è positivo per lo streptococco, la pediatra decide la cura. Se ci sono segni tipici di un virus (raffreddore, congiuntivite, afte in bocca, diarrea) di solito il test non serve.',
        },
        {
          titolo: 'Nessuna corsa per l’antibiotico',
          testo:
            'Iniziare la cura qualche giorno dopo i primi sintomi non aumenta i rischi: se non ci sono segnali rossi puoi aspettare con calma la visita dalla pediatra.',
        },
        {
          titolo: 'Portatori sani',
          testo: 'Alcuni bimbi hanno lo streptococco in gola senza essere malati: se stanno bene non va cercato né curato.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Sbava e non riesce a deglutire nemmeno la saliva',
          'Non riesce ad aprire bene la bocca',
          'Fa fatica a respirare o fa un rumore forte quando inspira',
          'Febbre alta improvvisa, sta seduto in avanti per respirare e sembra molto sofferente',
          'Sanguina dalla bocca nelle 2 settimane dopo l’operazione di tonsille o adenoidi',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Febbre e mal di gola, senza tosse né raffreddore',
          'Placche bianche sulle tonsille o ghiandole del collo gonfie e dolenti',
          'Beve poco perché gli fa male',
        ],
        altri: ['Non migliora dopo qualche giorno'],
      },
      verde: {
        punti: ['Gola un po’ rossa con raffreddore e tosse, ma beve e gioca', 'Il dolore si calma con l’antidolorifico'],
        altri: [],
      },
    },
    aCasa: {
      punti: ['Offri spesso da bere, anche fresco', 'Cibi morbidi e tiepidi', 'Contro il dolore: come indicato dalla pediatra'],
      approfondisci: [
        {
          titolo: 'Contro il dolore',
          testo:
            'Paracetamolo o ibuprofene, nella dose per il suo peso, aiutano dolore e febbre. Spray o pastiglie anestetiche per la gola e cortisone non sono consigliati.',
        },
        {
          titolo: 'Cosa non serve',
          testo:
            'Aerosol, mucolitici, antistaminici, sciroppi per la tosse, prodotti per “rinforzare le difese” e rimedi alternativi: non ci sono prove che aiutino.',
        },
      ],
    },
    richiamare: {
      punti: ['Se ha febbre e mal di gola senza raffreddore', 'Se non beve per il dolore'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: { protocolli: [FONTI.faringo, triage('Problemi orecchio / naso / gola'), `${FONTI.croup} – segni di epiglottite`] },
  },
];
