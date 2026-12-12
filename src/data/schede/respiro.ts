/** Area "Respiro" */
import type { Approfondimento, SymptomSheet } from '../symptoms';
import { COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

/** Valori di riferimento del protocollo Bronchiolite (2023) */
const CONTARE_IL_RESPIRO: Approfondimento = {
  titolo: 'Come contare il respiro',
  testo:
    'Conta i respiri per un minuto intero mentre è tranquillo o dorme, guardando la pancia che si alza. Sono troppi se superano: 60 al minuto sotto i 2 mesi, 50 tra 2 e 12 mesi, 40 tra 1 e 5 anni.',
};

export const SCHEDE_RESPIRO: SymptomSheet[] = [
  /* ------------------------------------------------------------ TOSSE & RAFFREDDORE */
  {
    id: 'respiro',
    title: 'Tosse & Raffreddore',
    short: 'Tosse, catarro, naso chiuso',
    area: 'respiro',
    ...COLORI.respiro,
    keywords: [
      'tosse', 'tossisce', 'catarro', 'muco', 'moccio', 'raffreddore', 'raffreddato', 'naso chiuso', 'naso che cola',
      'respira male', 'respiro', 'respira', 'fiato', 'affanno', 'starnuti', 'tosse secca', 'tosse grassa',
      'tosse notturna', 'pertosse', 'polmonite', 'sciroppo', 'mucolitico', 'miele', 'lavaggi nasali', 'fisiologica',
      'rantolo', 'fatica a respirare', 'respira con fatica', 'respiro affannoso',
      'bronchiolite', 'lattante', 'fischio', 'fischi', 'rientramenti', 'apnea', 'neonato raffreddore',
      'laringite', 'croup', 'crup', 'tosse abbaiante', 'tosse da cane', 'tosse da foca', 'stridore', 'voce rauca', 'raucedine',
    ],
    cosE: {
      punti: [
        'La tosse è una difesa: aiuta a liberare le vie del respiro.',
        'Non è una malattia: quasi sempre viene con il raffreddore.',
        'Può durare anche fino a 3 settimane.',
      ],
      approfondisci: [
        {
          titolo: 'Perché il naso chiuso dà tanto fastidio',
          testo:
            'I bimbi piccoli respirano soprattutto dal naso: quando è chiuso fanno fatica a mangiare e a dormire. Per questo lavare il nasino aiuta molto.',
        },
        {
          titolo: 'Che tosse è?',
          lista: [
            'Secca: spesso all’inizio del raffreddore.',
            'Grassa: con catarro.',
            'Abbaiante, “da cane”, con voce rauca: è tipica della laringite: vedi i segnali qui sotto.',
            'A colpi in serie seguiti da un “urlo” quando prende aria: può essere pertosse.',
            'Improvvisa durante il pasto o il gioco, con colpi ripetuti e vomito: potrebbe aver inalato qualcosa (vedi la scheda Soffocamento).',
            'Peggiora con la corsa o il gioco: può far pensare all’asma.',
          ],
        },
        {
          titolo: 'Quanto dura',
          testo:
            'Acuta: pochi giorni, di solito per un virus. Persistente: più di 3 settimane. Cronica: più di 8 settimane, va valutata dalla pediatra.',
        },
        CONTARE_IL_RESPIRO,
        {
          titolo: 'Per non contagiare',
          testo:
            'Tossire o starnutire in un fazzoletto di carta (o nell’incavo del gomito), buttare subito il fazzoletto e lavare spesso le mani con acqua e sapone per almeno 20 secondi.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Respira molto veloce e con tanta fatica',
          'La pelle tra le costole o sotto il collo si infossa a ogni respiro (rientramenti)',
          'Le narici si allargano a ogni respiro, oppure “geme” respirando',
          'Labbra o viso bluastri',
          'Smette di respirare per più di 10 secondi',
          'Fa un rumore acuto quando prende aria (stridore) anche quando è tranquillo, a riposo',
          'Fa fatica a respirare, sbava o non riesce a deglutire',
          'Bimbo piccolo che mangia meno di 3/4 del solito o ha il pannolino asciutto da più di 12 ore',
          'È così stanco che non riesce a piangere, mangiare o stare sveglio',
          'Tosse improvvisa e soffoca dopo aver messo in bocca qualcosa',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha meno di 6 mesi e tossisce',
          'Ha meno di 3 mesi e fa fatica a poppare o a respirare',
          'Tosse “abbaiante” (come un cane o una foca) o voce molto rauca, spesso di notte, anche se da calmo respira bene',
          'Respira veloce con affanno, o senti fischi nel petto',
          'Ha dolore al petto',
          'La tosse peggiora nonostante le cure',
        ],
        altri: [
          'Tosse da più di 24 ore che gli impedisce di giocare, mangiare o dormire',
          'Tracce di sangue nel catarro',
          'Dimagrisce all’improvviso',
          'È stato a stretto contatto con qualcuno con una malattia infettiva (ad esempio la pertosse)',
          'Ha una malattia cronica, come asma o fibrosi cistica',
        ],
      },
      verde: {
        punti: ['Tossisce, ma respira tranquillo e mangia', 'Naso che cola, ma è sereno e vivace'],
        altri: ['Tossisce di più la notte, ma di giorno gioca'],
      },
    },
    aCasa: {
      punti: ['Lava spesso il nasino con soluzione fisiologica', 'Offri spesso da bere', 'Niente fumo, nemmeno sui vestiti', 'Tosse abbaiante: tienilo calmo in braccio, piangere peggiora il respiro'],
      approfondisci: [
        {
          titolo: 'Altri consigli',
          lista: [
            'Lava il naso soprattutto prima della poppata e della nanna.',
            'Dopo l’anno di età un po’ di latte caldo con miele può calmare la tosse. Mai miele sotto l’anno.',
            'Il fumo “di terza mano” (quello che resta su vestiti, divano, auto) fa male anche se non si fuma davanti al bimbo.',
            'Tieni la stanza aerata e non troppo calda.',
          ],
        },
        {
          titolo: 'Per la nanna',
          testo:
            'Nei bimbi più grandi, dormire un po’ sollevati (ad esempio con un cuscino in più) può aiutare. Sotto l’anno invece: sempre a pancia in su, nel suo lettino, senza cuscini.',
        },
        {
          titolo: 'Sciroppi e medicine',
          testo:
            'Gli sciroppi “per sciogliere il catarro” (mucolitici) di solito non funzionano e sono sconsigliati nei bimbi piccoli. Sciroppi per calmare la tosse o altri farmaci da banco: solo dopo averne parlato con la pediatra.',
        },
      ],
    },
    richiamare: {
      punti: ['Se la tosse peggiora invece di migliorare', 'Se dura più di 3 settimane'],
      approfondisci: [
        {
          titolo: 'Altre situazioni',
          lista: [
            'Compare febbre alta',
            'Rifiuta di mangiare',
            'Ti sembra che respiri “strano”',
            'La pediatra ha trovato una polmonite e dopo 48 ore di cura ha ancora febbre o fatica a respirare',
          ],
        },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: { protocolli: [FONTI.tosse, FONTI.bronchiolite, FONTI.polmoniti, triage('Dispnea')] },
  },

  /* ------------------------------------------------------------ BRONCHIOLITE */
  {
    id: 'bronchiolite',
    title: 'Bronchiolite',
    short: 'Raffreddore e fiatone nei più piccoli',
    area: 'respiro',
    ...COLORI.respiro,
    keywords: [
      'bronchiolite', 'rsv', 'virus respiratorio sinciziale', 'sinciziale', 'fiatone', 'respira veloce', 'affanno neonato',
      'neonato tosse', 'lattante tosse', 'catarro neonato', 'rientramenti', 'narici', 'apnea', 'non mangia tosse',
      'beve poco raffreddore', 'fatica a respirare', 'respira con fatica',
    ],
    cosE: {
      punti: [
        'È un’infezione da virus dei piccoli bronchi, nei bimbi sotto i 2 anni.',
        'Inizia come un raffreddore con tosse, poi può peggiorare per 3–5 giorni.',
        'Guarisce piano piano in 2–3 settimane.',
      ],
      approfondisci: [
        {
          titolo: 'Perché i più piccoli fanno fatica',
          testo:
            'I bronchi più piccoli si infiammano e si riempiono di muco: il bimbo respira più veloce e fa più fatica, anche a mangiare. Spesso il virus è l’RSV (virus respiratorio sinciziale).',
        },
        {
          titolo: 'Chi rischia di più',
          testo:
            'I nati prima del tempo (prima delle 35 settimane), i bimbi sotto le 12 settimane e quelli con malattie di cuore, dei polmoni o delle difese immunitarie. Sotto le 6 settimane il respiro può fermarsi (apnea) anche senza altri segni di fatica.',
        },
        CONTARE_IL_RESPIRO,
        {
          titolo: 'Medicine',
          testo: 'Di solito non servono medicine: si cura liberando il naso, con pasti piccoli e frequenti e osservando bene il bimbo.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Respira molto più veloce del solito',
          'La pelle tra le costole o alla base del collo si infossa a ogni respiro',
          'Le narici si aprono e si chiudono a ogni respiro',
          'Smette di respirare per più di 10 secondi',
          'Pelle bluastra intorno alla bocca o su mani e piedi',
          'È meno reattivo del solito o difficile da svegliare',
          'Mangia meno di 3/4 del solito o ha il pannolino asciutto da più di 12 ore',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha meno di 3 mesi, oppure è nato prima del tempo',
          'Ha una malattia di cuore, dei polmoni o delle difese immunitarie',
          'È stato visitato in Pronto Soccorso: senti la pediatra entro 1–2 giorni',
        ],
        altri: ['Mangia un po’ meno del solito o si stanca durante la poppata'],
      },
      verde: {
        punti: ['Respira tranquillo, anche se tossisce e ha il naso chiuso', 'Mangia quasi come sempre e bagna i pannolini'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Lava il naso con soluzione fisiologica, se è chiuso',
        'Pasti di latte più piccoli e più frequenti',
        'Niente fumo e niente luoghi chiusi e affollati',
        'Lava bene le mani prima e dopo averlo toccato',
      ],
      approfondisci: [
        {
          titolo: 'Perché liberare il naso',
          testo: 'Con il naso libero mangia e dorme meglio: lavalo soprattutto prima della poppata e della nanna.',
        },
        {
          titolo: 'Proteggere gli altri bimbi',
          testo: 'Il virus passa facilmente: evita centri commerciali, mezzi pubblici e feste finché sta male, e lava spesso le mani.',
        },
        {
          titolo: 'Per la nanna',
          testo: 'Sempre a pancia in su, nel suo lettino, senza cuscini.',
        },
      ],
    },
    richiamare: {
      punti: ['Entro 1–2 giorni dopo una visita in Pronto Soccorso', 'Se peggiora o mangia meno'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: { protocolli: [FONTI.bronchiolite, FONTI.bronchioliteGenitori] },
  },

  /* ------------------------------------------------------------ LARINGITE (CROUP) */
  {
    id: 'laringite',
    title: 'Laringite',
    short: 'Tosse abbaiante, voce rauca',
    area: 'respiro',
    ...COLORI.respiro,
    keywords: [
      'laringite', 'croup', 'crup', 'tosse abbaiante', 'tosse da cane', 'tosse da foca', 'abbaia', 'voce rauca',
      'raucedine', 'rauco', 'stridore', 'rumore quando respira', 'fischio quando inspira', 'tosse di notte',
      'laringospasmo', 'epiglottite',
    ],
    cosE: {
      punti: [
        'È un’infiammazione della laringe (la parte della gola con le corde vocali), di solito da virus.',
        'Dà tosse “da cane che abbaia”, voce rauca e a volte un rumore quando inspira.',
        'Peggiora di notte e di solito passa in 2 giorni (a volte dura fino a una settimana).',
      ],
      approfondisci: [
        {
          titolo: 'Il rumore quando respira',
          testo:
            'Si chiama stridore: è un suono acuto quando prende aria. Se si sente anche quando è tranquillo, a riposo, serve una visita subito.',
        },
        {
          titolo: 'Vapore e aria fredda',
          testo: 'Non ci sono prove che vapore, umidificatori o aria fredda curino la laringite: non perdere tempo se respira male.',
        },
        {
          titolo: 'Le medicine',
          testo:
            'Esistono farmaci efficaci anche nelle forme lievi, ma li prescrive il medico dopo averlo visitato. Sciroppi per la tosse e decongestionanti non servono. Se ha febbre o è sofferente, il paracetamolo nella dose per il suo peso lo aiuta a stare meglio.',
        },
        {
          titolo: 'Chi rischia di più',
          testo:
            'I bimbi sotto i 6 mesi, chi ha già avuto laringiti gravi, chi ha problemi o operazioni alle vie respiratorie o malattie neuromuscolari.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Fa un rumore forte quando inspira anche da tranquillo',
          'La pelle sotto il collo o tra le costole si infossa',
          'È pallido o ha le labbra bluastre',
          'È molto agitato, oppure al contrario molto assonnato',
          'Sembra respirare “più piano”, ma è sempre più stanco',
          'Sbava, non riesce a deglutire o sta seduto in avanti per respirare',
          'Febbre alta improvvisa senza tosse abbaiante, e sembra molto sofferente',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Tosse abbaiante e voce rauca, anche se respira tranquillo',
          'Ha meno di 6 mesi',
          'Le altre volte la laringite è stata grave',
          'È stato visitato in Pronto Soccorso: controllo dalla pediatra entro 24–48 ore',
        ],
        altri: ['Ricomincia entro 24 ore dopo essere migliorato', 'Ha problemi alle vie respiratorie o una malattia neuromuscolare'],
      },
      verde: {
        punti: ['Già visto dalla pediatra, di giorno sta meglio e gioca', 'Quando è calmo respira tranquillo, senza rumore'],
        altri: [],
      },
    },
    aCasa: {
      punti: ['Tienilo calmo in braccio a te', 'Offri da bere', 'Niente fumo in casa'],
      approfondisci: [
        {
          titolo: 'Perché la calma aiuta',
          testo: 'Pianto e agitazione fanno respirare peggio. In braccio a te, nella posizione che preferisce, di solito si calma di più.',
        },
        {
          titolo: 'Febbre e malessere',
          testo: 'Segui i consigli della scheda Febbre.',
        },
      ],
    },
    richiamare: {
      punti: ['Quando compare la tosse abbaiante, anche se è lieve', 'Se dopo la visita peggiora o non migliora'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: { protocolli: [FONTI.croup, FONTI.tosse] },
  },

  /* ------------------------------------------------------------ ASMA E FISCHI */
  {
    id: 'asma',
    title: 'Asma e fischi',
    short: 'Fischi nel petto, fiato corto, distanziatore',
    area: 'respiro',
    ...COLORI.respiro,
    keywords: [
      'asma', 'crisi d asma', 'broncospasmo', 'fischio', 'fischi', 'fischia', 'sibili', 'sibilo', 'fiato corto',
      'respiro sibilante', 'spray', 'distanziatore', 'aerocamera', 'camera', 'bomboletta', 'inalatore', 'puff',
      'broncodilatatore', 'mascherina', 'fatica a respirare',
    ],
    cosE: {
      punti: [
        'Nell’asma i bronchi si stringono: il bimbo fischia, tossisce e ha il fiato corto.',
        'Le crisi spesso partono con un raffreddore o dopo una corsa.',
        'Lo spray si dà sempre con il distanziatore (una camera di plastica).',
      ],
      approfondisci: [
        {
          titolo: 'Come usare il distanziatore',
          lista: [
            'Agita bene la bomboletta e inseriscila dritta nel distanziatore.',
            'Fino a 4 anni: mascherina ben aderente su naso e bocca. Dopo i 4 anni: boccaglio tra le labbra e naso tappato.',
            'Dopo ogni spruzzo lascialo respirare normalmente per 10 secondi. Se è molto agitato puoi fare gli spruzzi uno dopo l’altro, e poi 10 secondi di respiri.',
            'Non staccare mascherina o boccaglio finché non hai finito.',
            'Se lo spray contiene cortisone, alla fine sciacquagli la bocca.',
          ],
        },
        {
          titolo: 'Come pulire il distanziatore',
          testo:
            'Smontalo e lascialo 10 minuti in acqua tiepida con poche gocce di detersivo per piatti. Passa una spugna morbida, risciacqua bene e lascialo asciugare all’aria, senza panni né carta.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Non riesce a parlare o a finire una frase per il fiato',
          'La pelle tra le costole o sotto il collo si infossa',
          'Labbra bluastre o pelle grigia',
          'È sfinito, confuso o molto assonnato',
          'Respira con fatica e lo spray non lo aiuta, o l’effetto dura poco',
          'Il fischio si sente meno, ma lui è sempre più affaticato',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Fischia o ha il fiato corto, ma parla e gioca',
          'Ha bisogno dello spray più spesso del solito',
          'È la prima volta che senti fischi nel petto',
          'È stato visitato in Pronto Soccorso: controllo dalla pediatra entro 24–48 ore',
        ],
        altri: [],
      },
      verde: {
        punti: ['Respira tranquillo, gioca e dorme bene', 'Quando serve, lo spray fa effetto e l’effetto dura'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Segui il piano scritto della pediatra',
        'Usa sempre il distanziatore',
        'Resta calma e tienilo seduto, come sta più comodo',
        'Niente fumo in casa e in auto',
      ],
      approfondisci: [
        {
          titolo: 'Il piano per le crisi',
          testo:
            'Chiedi alla pediatra di scriverti quale spray usare, come e quando, e quando chiamare il 112. Tienilo a portata di mano (anche una foto sul telefono).',
        },
      ],
    },
    richiamare: {
      punti: ['Se serve lo spray più spesso del solito', 'Se tossisce o fischia quando corre o gioca'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: { protocolli: [FONTI.asma, FONTI.distanziatore, FONTI.tosse, triage('Dispnea')] },
  },
];
