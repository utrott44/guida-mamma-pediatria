/** Area "Pancia e pipì" */
import type { SymptomSheet } from '../symptoms';
import { COLORI, FONTI, PRONTA_PER_LA_TELEFONATA, triage } from './comuni';

export const SCHEDE_PANCIA: SymptomSheet[] = [
  /* ------------------------------------------------------------ VOMITO & DIARREA */
  {
    id: 'pancia',
    title: 'Vomito e diarrea',
    short: 'Vomito, scariche, mal di pancia',
    area: 'pancia',
    ...COLORI.pancia,
    keywords: [
      'pancia', 'pancino', 'vomito', 'vomita', 'rigurgito', 'rigurgita', 'rigurgiti', 'diarrea', 'scariche', 'cacca',
      'feci', 'mal di pancia', 'nausea', 'aria nella pancia', 'pancia gonfia', 'disidratato', 'disidratazione',
      'gastroenterite', 'virus intestinale', 'reflusso', 'soluzione reidratante', 'reidratante', 'sali minerali',
      'bustine', 'sangue nella cacca', 'cacca nera', 'vomito verde', 'pipì poca', 'testicolo', 'ernia',
    ],
    subito: {
      titolo: 'Vai subito in Pronto Soccorso o chiama il 112 se',
      passi: [
        'Il vomito è verde, con sangue o scuro come “fondi di caffè”, o c’è tanto sangue (o cacca nera) nelle feci',
        'La pancia è gonfia, dura o fa molto male',
        'È molto debole, assonnato o difficile da svegliare',
        'Sembra molto disidratato: bocca secca, occhi infossati, niente lacrime, niente pipì (6 ore sotto l’anno, 8 sopra)',
        'Vomita ogni volta, anche la soluzione reidratante a cucchiaini',
      ],
    },
    cosE: {
      punti: [
        'Di solito è un virus della pancia (gastroenterite) e passa da solo.',
        'Il rischio vero è che perda troppi liquidi (disidratazione).',
        'La cura più importante: la soluzione reidratante, poco e spesso.',
      ],
      approfondisci: [
        {
          titolo: 'Cos’è la soluzione reidratante',
          testo:
            'Sono liquidi con zuccheri e sali in quantità precise. Si comprano in farmacia senza ricetta o al supermercato: bustine da sciogliere in acqua fresca seguendo la confezione, oppure già pronte (da tenere in frigo). Fresche hanno un sapore migliore.',
        },
        {
          titolo: 'Cosa NON usare al suo posto',
          testo:
            'Succhi di frutta, bibite zuccherate (cola, tè confezionato) e bevande per sportivi: possono peggiorare la diarrea e non vanno date.',
        },
        {
          titolo: 'Rigurgito o vomito?',
          testo:
            'Il rigurgito è un po’ di latte che torna su senza sforzo, spesso dopo la poppata. Il vomito è più abbondante e con sforzo. Il rigurgito di solito diminuisce crescendo.',
        },
        {
          titolo: 'Sangue nel vomito o nella cacca',
          testo:
            'Alcuni cibi e medicine colorano vomito e cacca (spinaci, liquirizia, ferro, carbone). Nel neonato allattato, un po’ di sangue nel rigurgito può venire da una ragade al capezzolo della mamma. Va comunque sempre fatto vedere.',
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
          'Vomito verde, con sangue o scuro come “fondi di caffè”',
          'Cacca con tanto sangue, nera come catrame o “a gelatina di ribes” (rossa e mucosa)',
          'Pancia gonfia, dura o che fa molto male',
          'Mal di pancia così forte che non riesce a stare dritto o a muoversi',
          'È molto debole, assonnato o difficile da svegliare',
          'Sembra molto disidratato: bocca secca, occhi infossati, piange senza lacrime',
          'Vomita ogni volta, anche la soluzione reidratante data a cucchiaini',
          'Gonfiore duro e doloroso all’inguine o ai testicoli',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Ha meno di 6 mesi e vomita o ha diarrea',
          'Non fa pipì da 6 ore (sotto l’anno) o da 8 ore (sopra l’anno)',
          'Vomita più volte, o rifiuta la soluzione reidratante',
          'Ha la febbre alta',
        ],
        altri: [
          'Più di 8 scariche in un giorno',
          'Un po’ di sangue nella cacca o diarrea con sangue',
          'Cacca molto chiara, quasi bianca, o pelle gialla',
          'Rigurgiti abbondanti con pianto durante la poppata, o crescita lenta',
          'Ha una malattia cronica',
        ],
      },
      verde: {
        punti: ['Vomito o diarrea, ma beve e fa pipì', 'Tra una scarica e l’altra gioca'],
        altri: ['Ha vomitato una volta sola e poi sta bene', 'Piccoli rigurgiti, ma è sereno e cresce'],
      },
    },
    aCasa: {
      punti: [
        'Soluzione reidratante: poco e spesso, con cucchiaino o siringa',
        'Dopo il vomito aspetta mezz’ora, poi ricomincia piano',
        'Continua ad allattare al seno',
        'Lava bene le mani dopo ogni cambio',
      ],
      approfondisci: [
        {
          titolo: 'Come dare la soluzione reidratante',
          lista: [
            'Usa un cucchiaino o una siringa senza ago (per i più grandi un cucchiaio). Evita il biberon: ne berrebbe troppa in una volta e potrebbe vomitare.',
            'Dopo un vomito aspetta 30 minuti, poi parti con 1 cucchiaino ogni 5 minuti (1 cucchiaio se è grande). Dopo un’ora, se la tiene, puoi aumentare.',
            'Se ha solo diarrea, senza vomito, puoi iniziare subito: sempre piano.',
            'Quanta darne dipende dal peso e da quante volte vomita o scarica: chiedi alla pediatra. Sotto i 10 kg il rischio di disidratarsi è più alto: meglio farlo visitare.',
          ],
        },
        {
          titolo: 'Allattamento e pappa',
          lista: [
            'Il seno non va mai sospeso: solo se vomita ripetutamente fai una breve pausa (30–60 minuti).',
            'Se allatti, poppate più brevi e più frequenti; dopo la poppata tienilo in braccio dritto per qualche minuto.',
            'Dopo il vomito aspetta almeno 2 ore senza vomito prima di dargli da mangiare; meglio non iniziare con il latte nel biberon.',
            'Con la diarrea torna a mangiare appena possibile: dieta normale, latte compreso.',
            'Fino alla guarigione evita dolci, cibi zuccherati, fritti e grassi.',
          ],
        },
        {
          titolo: 'Medicine',
          testo:
            'Farmaci contro il vomito o la diarrea solo se li prescrive il medico: molti non sono adatti ai bambini. Non servono diete “senza lattosio” fatte da sole, e per i fermenti lattici le prove di efficacia sono poche. In Pronto Soccorso, se il vomito è ripetuto e impedisce di bere, il medico può valutare un farmaco antivomito per bocca (ondansetron, usato fuori indicazione ufficiale): lo decide e lo dosa solo il medico, non va dato in autonomia.',
        },
      ],
    },
    richiamare: {
      punti: ['Se ha meno di 6 mesi o pesa meno di 10 kg', 'Se vomita più volte o non prende la soluzione', 'Se fa poca pipì'],
      approfondisci: [
        { titolo: 'Altre situazioni', lista: ['Il rigurgito sembra fargli male', 'Ti sembra che cresca poco', 'Ha la bocca asciutta'] },
        PRONTA_PER_LA_TELEFONATA,
      ],
    },
    fonte: {
      protocolli: [
        FONTI.gastroGenitori,
        FONTI.gastro,
        'IDI_BUZ_PSP_09 Ondansetron orale nel vomito acuto da gastroenterite (Rev. 02, 2023) – solo informazione generale, nessuna dose',
        triage('Problemi gastroenterologici'),
        triage('Dolore addominale'),
        FONTI.sanguinamento,
      ],
      nota: 'La parte su rigurgito e crescita non deriva da un protocollo Buzzi specifico.',
    },
  },

  /* ------------------------------------------------------------ STITICHEZZA */
  {
    id: 'stipsi',
    title: 'Stitichezza',
    short: 'Non fa la cacca, cacca dura',
    area: 'pancia',
    ...COLORI.pancia,
    keywords: [
      'stipsi', 'stitichezza', 'stitico', 'stitica', 'non fa la cacca', 'cacca dura', 'feci dure', 'fa fatica a fare la cacca',
      'spinge', 'ragade', 'sangue cacca dura', 'vasino', 'riduttore', 'sporca le mutandine', 'encopresi', 'lassativo',
      'supposta glicerina', 'fibre',
    ],
    cosE: {
      punti: [
        'Fa la cacca meno spesso, ed è dura.',
        'Quasi sempre dipende dalle abitudini: poca acqua, poche fibre, si trattiene.',
        'Si risolve con pazienza, cibo giusto e movimento.',
      ],
      approfondisci: [
        {
          titolo: 'Perché succede',
          testo:
            'Spesso si trattiene perché ha fretta di tornare a giocare, ha paura del vasino o ha una piccola ferita al sederino (ragade) che fa male. Trattenendo, la cacca si accumula e diventa ancora più dura.',
        },
        {
          titolo: 'Sembra diarrea, ma non lo è',
          testo:
            'A volte un po’ di cacca più molle passa intorno a quella dura e sporca le mutandine: sembra diarrea, ma il problema è la stitichezza.',
        },
        {
          titolo: 'Altri segnali',
          testo: 'Può essere più nervoso, mangiare meno o sentirsi sazio presto.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Pancia molto gonfia e dura con vomito, soprattutto se verde',
          'Mal di pancia fortissimo: è pallido o non riesce a stare dritto',
        ],
        altri: [],
      },
      arancione: {
        punti: ['Vomita', 'Sangue nella cacca', 'Pancia gonfia', 'Non fa pipì o ha la febbre'],
        altri: ['Sporca spesso le mutandine'],
      },
      verde: {
        punti: ['Fa fatica, ma è sereno, mangia e gioca', 'Migliora con acqua, frutta e verdura'],
        altri: [],
      },
    },
    aCasa: {
      punti: [
        'Tanta acqua, frutta e verdura (a pezzi, non frullate)',
        'Vasino 30–40 minuti dopo i pasti, per 10–15 minuti',
        'Piedi appoggiati su uno sgabellino',
        'Movimento e gioco attivo',
      ],
      approfondisci: [
        {
          titolo: 'Il vasino senza stress',
          lista: [
            'Non avere fretta: ogni bimbo ha il suo momento.',
            'Presentalo come un gioco, non come un obbligo; porta in bagno i suoi giochi o libri preferiti.',
            'Se rifiuta il WC, va bene usare il vasino ancora per un po’.',
            'Sul WC usa un riduttore (così non ha paura di cadere dentro) e uno sgabellino: ginocchia un po’ più alte delle anche, gomiti appoggiati sulle ginocchia.',
          ],
        },
        {
          titolo: 'A tavola',
          lista: [
            'Più frutta e verdura a foglia verde, cotta o cruda, meglio a fette che frullata.',
            'Yogurt bianco o alla frutta.',
            'Pasta, pane, biscotti e cereali integrali.',
            'Con moderazione: pane bianco, riso non integrale, patate, carote, banane, mele, formaggio grana, cioccolato.',
            'Tanta acqua (nel bimbo più grande almeno un litro e mezzo al giorno).',
          ],
        },
        {
          titolo: 'Meno schermi, più movimento',
          testo: 'Tv, tablet e videogiochi favoriscono la sedentarietà: meglio camminare, usare le scale, giocare all’aperto.',
        },
        {
          titolo: 'Se i consigli non bastano',
          testo:
            'La pediatra può prescrivere un “ammorbidente delle feci”: sostanze che non vengono assorbite e rendono la cacca più morbida, usabili anche per mesi. Non usare lassativi di tua iniziativa.',
        },
      ],
    },
    richiamare: {
      punti: ['Se dopo qualche settimana i consigli non bastano', 'Se sporca spesso le mutandine'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: { protocolli: [FONTI.stipsi, triage('Dolore addominale')] },
  },

  /* ------------------------------------------------------------ PIPÌ & URINE */
  {
    id: 'pipi',
    title: 'Pipì & Urine',
    short: 'Brucia, febbre, come raccoglierle',
    area: 'pancia',
    ...COLORI.pancia,
    keywords: [
      'pipi', 'pipì', 'urine', 'urina', 'infezione urinaria', 'infezione delle vie urinarie', 'cistite', 'brucia la pipi',
      'fa male fare la pipi', 'pipi che puzza', 'pipi rossa', 'sangue nelle urine', 'urinocoltura', 'raccolta urine',
      'raccogliere le urine', 'sacchetto', 'esame urine', 'fa pipi spesso', 'bagna il letto', 'testicolo', 'testicoli',
      'scroto', 'beve tantissimo', 'sete', 'diabete',
    ],
    cosE: {
      punti: [
        'Le infezioni della pipì sono frequenti nei bimbi piccoli.',
        'Spesso l’unico segno è la febbre, senza altri disturbi.',
        'Per capirlo serve l’esame delle urine, raccolte bene.',
      ],
      approfondisci: [
        {
          titolo: 'Come si manifesta',
          testo:
            'Sotto i 3 mesi: febbre, poca reattività, irritabilità, vomito, fatica a mangiare, crescita lenta, pelle gialla. Nei più grandi: febbre senza una causa chiara, vomito, mal di pancia o di schiena, bruciore o dolore facendo pipì, bagna di nuovo il letto o le mutandine, sangue nella pipì.',
        },
        {
          titolo: 'Per prevenirle',
          testo: 'Curare la stitichezza, abituarlo a fare pipì regolarmente e bere a sufficienza.',
        },
      ],
    },
    segnali: {
      rosso: {
        punti: [
          'Ha 3 mesi o meno e 38 °C o più',
          'È molto abbattuto, vomita tutto o sembra disidratato',
          'Pelle grigia o a chiazze, è difficile da svegliare',
          'Dolore forte al testicolo, o scroto gonfio, rosso o viola',
          'Non riesce a fare pipì da 12 ore o più',
          'Pipì rossa o color coca-cola ed è molto pallido',
          'Beve e fa pipì tantissimo e ha vomito, respiro affannoso o è assonnato',
        ],
        altri: [],
      },
      arancione: {
        punti: [
          'Febbre senza una causa evidente',
          'Brucia o fa male quando fa pipì, o la fa molto spesso',
          'Pipì rossa o con sangue',
          'Dopo 2–3 giorni di cura ha ancora la febbre',
        ],
        altri: [
          'Beve e fa pipì molto più del solito, o dimagrisce senza motivo: chiama subito la pediatra',
          'Mal di pancia o di schiena con febbre',
          'Torna a bagnarsi di giorno o a letto dopo aver imparato',
        ],
      },
      verde: {
        punti: ['Fa pipì come sempre, senza dolore', 'Bagna i pannolini come al solito'],
        altri: [],
      },
    },
    aCasa: {
      punti: ['Offri spesso da bere', 'Lava i genitali dall’avanti all’indietro', 'Se serve l’esame, raccogli la pipì “al volo”'],
      approfondisci: [
        {
          titolo: 'Raccogliere le urine nel bimbo con il pannolino',
          lista: [
            'Servono: un contenitore sterile, un disinfettante per la pelle (chiedi in farmacia), soluzione fisiologica e due persone.',
            'Dagli da bere (latte, acqua) e aspetta circa 20 minuti.',
            'Lavati le mani. Lava i genitali dall’avanti all’indietro (nel maschio abbassa delicatamente la pelle del pisellino, nella femmina apri le grandi labbra).',
            'Versa il disinfettante sulla pelle, poi sciacqua con la fisiologica.',
            'Tienilo in braccio senza pannolino, con la schiena contro di te e le gambe aperte sopra una bacinella o il lavandino; l’altra persona tiene pronto il contenitore chiuso.',
            'Quando inizia, lascia andare il primo getto e raccogli “al volo” il resto: bastano pochi millilitri. Chiudi subito.',
            'Se non fa pipì, offri ancora da bere e massaggia piano sopra il pube o sulla schiena.',
          ],
        },
        {
          titolo: 'Nel bimbo più grande (senza pannolino)',
          testo:
            'Stessa pulizia; poi fallo urinare a gambe aperte e raccogli il getto di mezzo, non il primo. Basta la quantità di un cucchiaino da caffè.',
        },
        {
          titolo: 'Cosa non fare',
          lista: [
            'Non avere fretta.',
            'Non aprire il contenitore troppo presto e richiudilo subito.',
            'Non toccare l’interno del contenitore o la pipì.',
            'Non tenere le gambe chiuse: la pipì si sporcherebbe con i germi della pelle.',
            'Il sacchetto adesivo non va bene per l’urinocoltura (si contamina facilmente).',
          ],
        },
        {
          titolo: 'Dopo la raccolta',
          testo: 'Porta il contenitore al laboratorio il prima possibile; se proprio non puoi, tienilo in frigorifero per non più di 12 ore.',
        },
      ],
    },
    richiamare: {
      punti: ['Se ha la febbre senza una causa chiara', 'Se brucia o fa male fare la pipì'],
      approfondisci: [PRONTA_PER_LA_TELEFONATA],
    },
    fonte: {
      protocolli: [FONTI.urine, FONTI.ivu, triage('Problemi genitourinari'), FONTI.diabete, 'Ematuria – protocollo PS'],
    },
  },
];
