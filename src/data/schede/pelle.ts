/** Area "Pelle e allergie" */
import type { SymptomSheet } from '../symptoms';
import { COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

export const SCHEDE_PELLE: SymptomSheet[] = [
  /* ------------------------------------------------------------ PELLE & SFOGHI */
  {
    id: 'pelle',
    title: 'Pelle & Sfoghi',
    short: 'Puntini, arrossamenti, prurito',
    area: 'pelle',
    ...COLORI.pelle,
    keywords: [
      'pelle', 'macchie', 'macchia', 'puntini', 'puntini rossi', 'bolle', 'bollicine', 'vescicole', 'brufoli', 'eruzione',
      'esantema', 'rossore', 'arrossato', 'arrossamento', 'prurito', 'si gratta', 'gratta', 'sfogo', 'dermatite',
      'pannolino', 'arrossamento da pannolino', 'sederino rosso', 'crosta lattea', 'sudamina', 'pelle secca', 'giallo',
      'ittero', 'puntura', 'punture', 'zanzara', 'morso', 'zecca', 'pidocchi', 'scabbia', 'funghi', 'impetigine',
      'crosticine', 'unghia infiammata', 'pus unghia', 'mani piedi bocca', 'varicella', 'capello attorcigliato',
      'filo attorcigliato', 'vipera', 'morso di serpente', 'gonfiore',
    ],
    cosE: {
      punti: [
        'La pelle dei bimbi è delicata e si arrossa facilmente.',
        'Tanti puntini e sfoghi sono innocui.',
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
            'Premi il lato di un bicchiere trasparente sulle macchie: se si vedono ancora attraverso il vetro e non sbiadiscono, chiama subito il 112 o vai in Pronto Soccorso. Trovi tutto nella scheda “Macchie che non spariscono”.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Puntini o macchie rosso-viola che non spariscono premendoci sopra un bicchiere trasparente',
          'Labbra, lingua, viso o collo si gonfiano all’improvviso',
          'Sfogo sulla pelle e fa fatica a respirare',
          'Pelle molto pallida, grigia o “a chiazze” e bimbo poco reattivo',
          'Bolle o pelle che si stacca, e il bimbo sta male o è molto abbattuto',
          'Un capello o un filo stretto attorno a un dito, al pisellino o a un piede, con la parte gonfia o scura',
          'Punto da ape o vespa in bocca o in gola, o è già allergico alle punture',
          'Morso di vipera',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Macchie o sfogo insieme alla febbre',
          'Zona rossa, calda e gonfia che si allarga, o sfogo esteso',
          'Bolle grandi o pelle che si spella a lembi',
          'Pomfi che prudono tanto (orticaria) su gran parte del corpo',
        ],
        altri: [
          'Pelle o occhi giallini',
          'Crosticine color miele in un lattante (impetigine, un’infezione della pelle)',
          'Pus intorno a un’unghia delle mani o dei piedi',
          'Pidocchi, scabbia (prurito forte, di più la notte), funghi della pelle o una zecca attaccata',
          'Vescicole su mani, piedi e bocca (malattia mani-piedi-bocca)',
          'Prurito così forte che non lo fa dormire',
          'Arrossamento da pannolino che non migliora in 2–3 giorni',
        ],
      },
      verde: {
        punti: ['Puntini da caldo nelle pieghe', 'Lieve rossore da pannolino che migliora'],
        altri: [
          'Qualche zona di pelle secca, con bimbo sereno',
          'Vescicole da sfregamento (es. scarpe nuove) o graffi da grattamento',
          'Puntura di zanzara che prude',
        ],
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
        {
          titolo: 'Se trovi una zecca',
          lista: [
            'Il morso di zecca non fa male e non prude: per questo spesso la trovi per caso.',
            'Toglila con delicatezza con una pinzetta, afferrandola il più vicino possibile alla pelle e ruotando mentre tiri.',
            'Non usare etere, olio o vaselina: la zecca potrebbe spezzarsi o rilasciare germi.',
            'Avvisa la pediatra e controlla che le vaccinazioni siano in regola.',
          ],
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
    fonte: {
      protocolli: [
        triage('Problemi dermatologici'),
        triage('Ferite – Morsi'),
        triage('Reazione allergica'),
        FONTI.sepsi,
      ],
      nota: 'I consigli di igiene della pelle derivano dalla versione precedente dell’app.',
    },
  },

  /* ------------------------------------------------------------ MACCHIE CHE NON SPARISCONO */
  {
    id: 'macchie',
    title: 'Macchie che non spariscono',
    short: 'Puntini viola, prova del bicchiere',
    area: 'pelle',
    ...COLORI.pelle,
    keywords: [
      'macchie', 'macchioline', 'puntini viola', 'puntini rossi', 'puntini che non spariscono', 'macchie che non spariscono',
      'petecchie', 'porpora', 'bicchiere', 'prova del bicchiere', 'macchie viola', 'lividi', 'meningite', 'sepsi',
      'setticemia', 'meningococco', 'collo rigido', 'fontanella', 'schonlein', 'henoch', 'porpora di schonlein henoch',
      'macchie sulle gambe', 'macchie e febbre',
    ],
    cosE: {
      punti: [
        'Sono puntini o macchie rosso-viola che restano visibili anche se ci premi sopra.',
        'Possono essere il segno di un’infezione grave: vanno viste subito.',
        'Per controllarle si usa la prova del bicchiere.',
      ],
      approfondisci: [
        {
          titolo: 'La prova del bicchiere',
          testo:
            'Premi con decisione il lato di un bicchiere di vetro trasparente sulle macchie e guarda attraverso il vetro. Se sbiadiscono fino quasi a sparire è un segno rassicurante, ma guarda sempre anche come sta il bimbo. Se restano ben visibili, sono macchie che “non spariscono”: chiama il 112 o vai in Pronto Soccorso.',
        },
        {
          titolo: 'Sulla pelle scura',
          testo:
            'Le macchie si vedono meno: controlla le zone più chiare, come pianta dei piedi, palmo delle mani e pancia.',
        },
        {
          titolo: 'Nel primo anno di vita',
          testo:
            'Nei bimbi piccoli i segni classici della meningite (come il collo rigido) spesso mancano: contano di più il comportamento, il pianto, il colorito e la fontanella.',
        },
        {
          titolo: 'La porpora di Schönlein-Henoch',
          testo:
            'È un’infiammazione dei piccoli vasi del sangue: macchie viola in rilievo soprattutto su gambe e sedere, spesso con dolori alle articolazioni o alla pancia. Va sempre fatta vedere. Dopo la diagnosi la pediatra chiede esami delle urine regolari per alcuni mesi, anche se il bimbo sta bene, perché i reni possono essere coinvolti più avanti.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Compaiono puntini o macchie rosso-viola che non spariscono premendoci sopra un bicchiere trasparente',
          'È molto abbattuto, difficile da svegliare o ha un pianto debole, acuto o continuo',
          'Pelle pallida, grigia o “a chiazze”, o labbra bluastre',
          'Collo rigido (fa fatica a piegare la testa in avanti) o, nel lattante, fontanella gonfia e tesa',
          'Ha una convulsione',
          'Mal di pancia fortissimo, vomito verde o sangue nella cacca',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Macchie rosse che spariscono con il bicchiere, ma ha la febbre',
          'Ha già una diagnosi di porpora di Schönlein-Henoch e ha mal di pancia o dolore alle articolazioni',
          'Pipì rossa o scura nelle settimane dopo la porpora',
        ],
        altri: ['Le macchie cambiano o si allargano nei giorni successivi'],
      },
      verde: {
        punti: ['Macchie rosse che spariscono con il bicchiere, senza febbre, e il bimbo gioca'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Fai la prova del bicchiere e ripetila se compaiono macchie nuove',
        'Fai una foto alle macchie',
        'Guarda anche come sta: colorito, risveglio, pianto',
      ],
      approfondisci: [
        {
          titolo: 'Perché la foto è utile',
          testo: 'Le macchie cambiano in fretta: una foto aiuta i medici a capire come erano all’inizio.',
        },
      ],
    },
    richiamare: {
      punti: ['Se compaiono macchie con la febbre, anche se spariscono con il bicchiere', 'Per i controlli delle urine dopo una porpora'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.sepsi, FONTI.meningite, FONTI.porpora, triage('Problemi dermatologici'), triage('Alterazione della temperatura corporea')],
      nota: 'Il consiglio sulla pelle scura non è nei protocolli ospedalieri: da validare.',
    },
  },

  /* ------------------------------------------------------------ REAZIONE ALLERGICA */
  {
    id: 'allergia',
    title: 'Reazione allergica',
    short: 'Orticaria, gonfiore, anafilassi',
    area: 'pelle',
    ...COLORI.pelle,
    keywords: [
      'allergia', 'allergico', 'allergica', 'reazione allergica', 'orticaria', 'pomfi', 'bolle che prudono', 'gonfiore',
      'labbra gonfie', 'occhi gonfi', 'palpebre gonfie', 'lingua gonfia', 'gola chiusa', 'shock anafilattico',
      'anafilassi', 'adrenalina', 'autoiniettore', 'penna di adrenalina', 'puntura di ape', 'puntura di vespa', 'ape',
      'vespa', 'calabrone', 'arachidi', 'frutta secca', 'uovo', 'latte', 'allergia alimentare', 'lattice',
      'antistaminico', 'prurito',
    ],
    subito: {
      titolo: 'Reazione grave: cosa fare subito',
      passi: [
        'Se il medico ha prescritto l’autoiniettore di adrenalina, usalo subito, come ti è stato spiegato.',
        'Chiama il 112: sempre, anche dopo l’autoiniettore e anche se sembra migliorare.',
        'Mettilo sdraiato a pancia in su con le gambe sollevate. Se fa fatica a respirare o vomita, lascialo nella posizione in cui sta meglio.',
        'Non farlo alzare in piedi né sedere di colpo, anche se sembra stare meglio.',
        'Annota cosa ha mangiato, toccato o cosa lo ha punto, e a che ora.',
      ],
    },
    cosE: {
      punti: [
        'Il corpo reagisce in modo esagerato a un cibo, a una puntura d’insetto o a un farmaco.',
        'Spesso compaiono solo pomfi rossi che prudono (orticaria).',
        'A volte diventa grave in pochi minuti (anafilassi): coinvolge respiro, pancia e circolazione.',
      ],
      approfondisci: [
        {
          titolo: 'Le cause più comuni',
          lista: [
            'Cibi, anche mai assaggiati prima',
            'Punture di api, vespe e calabroni',
            'Farmaci',
            'Lattice (guanti, palloncini)',
            'Più raramente, lo sforzo fisico',
          ],
        },
        {
          titolo: 'Orticaria e gonfiore',
          testo:
            'L’orticaria sono chiazze rosa o rosse in rilievo, simili a punture di zanzara, che prudono e cambiano posto. Il gonfiore (angioedema) colpisce soprattutto palpebre, labbra, bocca e gola. Possono essere l’unico segno di allergia oppure il primo segno di una reazione più grave: per questo nelle ore successive va osservato con attenzione.',
        },
        {
          titolo: 'La reazione può tornare',
          testo:
            'Dopo una reazione grave i sintomi possono ripresentarsi a distanza di ore (di solito entro 8–10), anche senza un nuovo contatto. Per questo, dopo un’anafilassi, il bimbo resta in osservazione in ospedale.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Fa fatica a respirare, ha il fischio o non riesce a finire una frase',
          'Voce rauca, respiro rumoroso o fatica a deglutire',
          'Lingua, labbra, viso o collo si gonfiano',
          'Pallore intenso o labbra blu',
          'È molto abbattuto, confuso, si accascia o sviene',
          'Vomito ripetuto o forte mal di pancia dopo il contatto con la causa',
          'Punto da ape o vespa in bocca o in gola, o è già allergico alle punture',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Pomfi che prudono (orticaria) su gran parte del corpo, ma respira bene',
          'Prurito forte e diffuso',
          'Ha già avuto una reazione grave e ha appena avuto contatto con la stessa causa, anche se ora sta bene',
        ],
        altri: ['Punto da ape, vespa o calabrone, o morso da un ragno'],
      },
      verde: {
        punti: ['Qualche pomfo da zanzara che prude, e sta bene', 'Piccolo rossore dove ha toccato una pianta o una sostanza, che passa'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Allontana la causa, se puoi',
        'Resta con lui e osserva respiro, voce e colorito',
        'Antistaminico solo se indicato dal medico',
        'Prendi nota di cosa è successo e a che ora',
      ],
      approfondisci: [
        {
          titolo: 'L’antistaminico',
          testo:
            'Calma prurito e orticaria, ma non impedisce una reazione grave: non sostituisce l’adrenalina né la chiamata al 112. Usalo solo se e come te lo ha indicato il medico.',
        },
        {
          titolo: 'L’autoiniettore di adrenalina',
          testo:
            'Se il medico lo ha prescritto, tienilo sempre a portata di mano, anche all’asilo e in viaggio, insieme al piano scritto. Ai primi segni di reazione grave usalo subito, poi chiama il 112 anche se il bimbo migliora.',
        },
        {
          titolo: 'Dopo una reazione',
          lista: [
            'Nelle ore successive tienilo d’occhio: i sintomi possono tornare.',
            'Chiedi alla pediatra se serve una visita allergologica per capire la causa.',
            'Avvisa chi si prende cura di lui (nonni, asilo, scuola).',
          ],
        },
      ],
    },
    richiamare: {
      punti: ['Dopo ogni reazione, anche lieve, per capire la causa', 'Se l’orticaria torna spesso'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.anafilassi, triage('Reazione allergica'), triage('Ferite – Morsi'), triage('Problemi dermatologici')],
    },
  },
];
