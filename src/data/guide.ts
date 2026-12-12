/**
 * "Guide pratiche": moduli informativi Buzzi per i genitori, riscritti in linguaggio semplice.
 * Sono schede STATICHE (nessuna valutazione personalizzata, nessuna dose di farmaci).
 * Fonte: moduli IDI_BUZ_PSP del Pronto Soccorso Pediatrico, Ospedale dei Bambini V. Buzzi – Milano.
 */
export type GuidaId = 'distanziatore' | 'urinocoltura' | 'febbre-casa' | 'alcol-sostanze';

export interface GuidaSezione {
  titolo: string;
  emoji?: string;
  /** Passi numerati */
  passi?: string[];
  /** Elenco puntato */
  lista?: string[];
  testo?: string;
}

export interface Guida {
  id: GuidaId;
  title: string;
  short: string;
  emoji: string;
  color: string;
  shadow: string;
  tint: string;
  keywords: string[];
  intro: string;
  /** Avvisi sempre visibili in cima (segnali di allarme) */
  attenzione?: { titolo: string; punti: string[] };
  sezioni: GuidaSezione[];
  fonti: string[];
}

export const GUIDE: Guida[] = [
  {
    id: 'distanziatore',
    title: 'Distanziatore e spray',
    short: 'Come dare lo spray al bambino',
    emoji: '💨',
    color: '#FFB703',
    shadow: '#D99A00',
    tint: '#FFF5DA',
    keywords: ['distanziatore', 'spray', 'aerosol', 'puff', 'bomboletta', 'aerocamera', 'camera di espansione', 'mascherina', 'boccaglio', 'asma', 'ventolin', 'cortisone spray', 'come pulire distanziatore', 'inalatore'],
    intro: 'Lo spray per i bronchi funziona meglio e arriva dove serve se si usa con il distanziatore (la “camera” di plastica). Ecco come usarlo e come pulirlo.',
    sezioni: [
      {
        titolo: 'Come si usa',
        emoji: '🧒',
        passi: [
          'Agita con forza la bomboletta e inseriscila, in posizione verticale, nell’apposita fessura del distanziatore.',
          'Fino a 4 anni: fai aderire bene la mascherina al viso, coprendo naso e bocca.',
          'Dopo i 4 anni: il bambino tiene bene il boccaglio tra le labbra e tu gli tappi il naso.',
          'Eroga un puff alla volta: dopo ogni puff fai fare 10 secondi di respiri normali.',
          'Se è molto agitato i puff possono essere dati uno dietro l’altro, senza pause; alla fine fai comunque fare 10 secondi di respiri normali attraverso il distanziatore.',
          'Non staccare mai la mascherina o il boccaglio dal viso fino alla fine dell’erogazione.',
          'Se lo spray contiene cortisone, alla fine fagli sciacquare la bocca.',
        ],
      },
      {
        titolo: 'Come si pulisce',
        emoji: '🧼',
        passi: [
          'Smonta il distanziatore e immergilo per 10 minuti in acqua tiepida con poche gocce di detersivo per i piatti (2–3 gocce per ogni litro).',
          'Passa con una spugna morbida.',
          'Risciacqua accuratamente.',
          'Lascia asciugare all’aria: non asciugarlo con panni o carta.',
        ],
      },
      {
        titolo: 'Quando chiamare',
        emoji: '📞',
        testo:
          'Se dopo lo spray il respiro non migliora, fa fatica o ha le labbra bluastre, chiama il 112. Per dubbi su quando e quanto usarlo, chiedi alla pediatra: la scheda “Asma e fischi” spiega i segnali da non ignorare.',
      },
    ],
    fonti: ['IDI_BUZ_PSP_05 Come utilizzare un distanziatore (Rev. 01, 2021)'],
  },
  {
    id: 'urinocoltura',
    title: 'Urinocoltura: raccogliere le urine',
    short: 'Come raccogliere la pipì per l’esame',
    emoji: '🧪',
    color: '#9B72CF',
    shadow: '#7B53AF',
    tint: '#F1EAFA',
    keywords: ['urinocoltura', 'urine', 'raccolta urine', 'pipì', 'pipi', 'provetta', 'contenitore sterile', 'esame urine', 'cistite', 'infezione urinaria', 'sacchetto urine', 'amuchina'],
    intro: 'Per un esame affidabile la pipì va raccolta “al volo”, in un contenitore sterile e con la pelle ben pulita. Ci vuole pazienza e, per i piccoli, due persone.',
    sezioni: [
      {
        titolo: 'Bambino piccolo (con il pannolino)',
        emoji: '👶',
        lista: ['1 contenitore sterile', 'Soluzione disinfettante (es. Amuchina 0,05%)', 'Soluzione fisiologica (5 ml)', '2 persone'],
        passi: [
          'Offri un pasto di latte o dell’acqua/camomilla e aspetta circa 20 minuti.',
          'Lavati le mani con acqua e sapone.',
          'Lava la zona genitale: nel maschietto abbassa delicatamente la pelle del pene, nella femminuccia dividi con delicatezza le grandi labbra. Pulisci sempre dall’avanti all’indietro, mai il contrario.',
          'Disinfetta la zona versando la soluzione direttamente sulla pelle, poi sciacqua con la fisiologica.',
          'Lascia il bambino senza pannolino, in braccio con la schiena contro il tuo petto e le gambine aperte su una bacinella o sul lavandino. Una seconda persona tiene pronto il contenitore chiuso, da aprire in fretta.',
          'Aspetta con pazienza. Se non fa pipì, offrigli ancora da bere e massaggia dolcemente sopra il pube o la zona lombare.',
          'Appena inizia, togli subito il coperchio e raccogli “al volo” la pipì (tranne il primo getto): bastano pochi millilitri. Richiudi subito.',
          'Porta il contenitore al laboratorio il prima possibile. Solo se è proprio impossibile, tienilo in frigorifero per non più di 12 ore.',
        ],
      },
      {
        titolo: 'Bambino grande (senza pannolino)',
        emoji: '🧒',
        passi: [
          'Lavati le mani e lava la zona genitale come sopra (sempre dall’avanti all’indietro).',
          'Disinfetta versando la soluzione sulla pelle e sciacqua con la fisiologica.',
          'Fallo fare pipì a gambe divaricate e raccogli “al volo” nel contenitore (tranne il primo getto): basta un cucchiaino da caffè. Richiudi subito.',
          'Consegna al laboratorio il prima possibile (al massimo 12 ore in frigorifero).',
        ],
      },
      {
        titolo: 'Cosa non fare',
        emoji: '🚫',
        lista: [
          'Non avere fretta.',
          'Non aprire il contenitore troppo presto e non dimenticare di richiuderlo subito.',
          'Non toccare con le mani la pipì né l’interno del contenitore.',
          'Non tenere il bambino a gambe chiuse: la pipì si sporcherebbe con i germi della pelle.',
        ],
      },
    ],
    fonti: ['IDI_BUZ_PSP_17 Urinocoltura: come raccogliere le urine (Rev. 0, 2020)'],
  },
  {
    id: 'febbre-casa',
    title: 'Gestione della febbre a casa',
    short: 'Consigli pratici, paracetamolo e idratazione',
    emoji: '🌡️',
    color: '#00B8D4',
    shadow: '#0093AA',
    tint: '#E3F8FB',
    keywords: ['febbre a casa', 'gestione febbre', 'paracetamolo', 'tachipirina', 'antipiretico', 'misurare la febbre', 'termometro', 'ascellare', 'spugnature', 'ibuprofene', 'supposta', 'sciroppo', 'asilo', 'scuola', 'febbre consigli'],
    intro: 'Consigli del Pronto Soccorso Pediatrico per la gestione della febbre a casa, quando non serve il ricovero. Le dosi le decide sempre il pediatra in base al peso.',
    attenzione: {
      titolo: 'Fai visitare il bambino se…',
      punti: [
        'Ha una convulsione',
        'Compaiono macchie sulla pelle che non si schiariscono premendole (prova del bicchiere)',
        'Peggiora lo stato generale',
        'La febbre dura da più di 5 giorni',
        'Hai ansia o dubbi nel gestirlo: chiamare va sempre bene',
      ],
    },
    sezioni: [
      {
        titolo: 'Come misurare la febbre',
        emoji: '🌡️',
        lista: [
          'Usa il termometro elettronico sotto l’ascella, a qualsiasi età (oppure auricolare).',
          'Non misurare la temperatura rettale, a nessuna età.',
          'La temperatura interna è circa mezzo grado più alta di quella ascellare.',
        ],
      },
      {
        titolo: 'Quando dare una medicina',
        emoji: '💊',
        lista: [
          'Il farmaco serve se, oltre alla febbre, il bambino sta male (malessere): non per “abbassare il numero”.',
          'Il farmaco raccomandato è il paracetamolo, per bocca. In alcuni casi il pediatra può prescrivere l’ibuprofene.',
          'La via orale è preferibile; la supposta solo se rifiuta o vomita lo sciroppo, e non è mai la prima scelta.',
          'Aspirina (acido acetilsalicilico) e cortisonici non vanno usati per la febbre.',
          'Il farmaco abbassa la febbre ma non permette di capire se la malattia è seria: guarda come sta il bambino, non solo il termometro.',
        ],
      },
      {
        titolo: '10 cose da sapere sul paracetamolo',
        emoji: '📋',
        passi: [
          'Si può dare anche a stomaco vuoto.',
          'Serve anche come antidolorifico.',
          'Esiste la forma giusta per ogni età: gocce fino a 1 mese; supposta per lattanti e piccoli solo se rifiutano o vomitano lo sciroppo; sciroppo per lattanti e bambini; compressa o bustina per bambini grandi e adolescenti.',
          'La dose giusta dipende dal peso, non dall’età: chiedila al pediatra.',
          'Le supposte non vanno mai spezzate né lubrificate.',
          'Più sciroppo o una supposta in più non fanno scendere la febbre prima ma possono causare gravi intossicazioni.',
          'Rispetta l’intervallo: al massimo ogni 6 ore. Anticipare la dose può causare gravi intossicazioni.',
          'Non previene né blocca le convulsioni nei bambini predisposti.',
          'Per vedere l’effetto servono 30–60 minuti. Basta che la temperatura scenda anche solo di mezzo grado: non aspettarti che scenda sotto i 37 °C.',
          'Il farmaco si assorbe in 20–30 minuti: se vomita o scarica dopo più di 30 minuti, NON ripetere la dose.',
        ],
      },
      {
        titolo: 'Cosa NON fare',
        emoji: '🚫',
        lista: [
          'Spugnature o altri mezzi fisici (panni bagnati, bagni freddi) per far scendere la temperatura.',
          'Dare aspirina o cortisone per la febbre.',
          'Far tornare all’asilo o a scuola finché ha ancora la febbre.',
        ],
      },
      {
        titolo: 'Idratazione',
        emoji: '💧',
        lista: [
          'Fallo bere con regolarità.',
          'Controlla i segni di disidratazione: fontanella infossata, bocca asciutta, occhi infossati, assenza di lacrime.',
        ],
      },
      {
        titolo: 'Se hai sbagliato dose',
        emoji: '☎️',
        testo: 'Se pensi di aver dato per errore una dose sbagliata, chiama subito il Centro Antiveleni: Milano 02 6610 1029 – Pavia 0382 24444.',
      },
    ],
    fonti: ['IDI_BUZ_PSP_08 Gestione della febbre: consigli medico-infermieristici (Rev. 03, 2021)'],
  },
  {
    id: 'alcol-sostanze',
    title: 'Alcol e sostanze negli adolescenti',
    short: 'Prevenzione e segnali di allarme',
    emoji: '🧑‍🎓',
    color: '#FF6B6B',
    shadow: '#D94F4F',
    tint: '#FFECEC',
    keywords: ['alcol', 'ubriaco', 'sbornia', 'droga', 'droghe', 'sostanze', 'adolescente', 'adolescenti', 'ragazzi', 'cannabis', 'hashish', 'marijuana', 'fumo', 'sigarette', 'cocaina', 'ecstasy', 'abuso', 'dipendenza', 'coma etilico', 'intossicazione alcolica'],
    intro: 'Un singolo episodio di alcol o droghe è già un rischio. Più precoce è l’età in cui si inizia, più gravi sono gli effetti. Conoscere i segnali aiuta a intervenire presto.',
    attenzione: {
      titolo: 'Chiama il 112 se',
      punti: [
        'È confuso, molto sonnolento o non risponde bene',
        'Vomita e non è del tutto sveglio',
        'Respira piano, con fatica, o ha la pelle fredda e bluastra',
        'Ha convulsioni o allucinazioni forti',
        'Non riesci a svegliarlo: mettilo su un fianco e resta con lui',
      ],
    },
    sezioni: [
      {
        titolo: 'Perché è importante',
        emoji: '⚠️',
        lista: [
          'I ragazzi spesso non percepiscono il rischio di fumo, alcol e droghe, e il fenomeno interessa età sempre più basse.',
          'L’alcol non è un nutriente ed è tossico: danneggia soprattutto fegato e sistema nervoso. Per l’OMS la regola è “Alcol? Meno è meglio”; non esiste una quantità raccomandabile per i ragazzi.',
          'Per la guida bastano due bicchieri per aumentare molto il rischio di incidenti.',
        ],
      },
      {
        titolo: 'Segnali dell’alcol (dal più lieve al più grave)',
        emoji: '🍷',
        lista: [
          'Lieve: ebbrezza, meno controllo e coordinazione, nausea e vomito.',
          'Medio: sbalzi di umore, sonnolenza, giudizio e riflessi alterati.',
          'Importante: confusione, disorientamento, linguaggio impastato, equilibrio alterato, temperatura corporea bassa.',
          'Gravissimo: incontinenza, allucinazioni, respiro difficile e battito lento, coma con rischio di soffocamento da vomito o arresto del respiro.',
        ],
      },
      {
        titolo: 'Altre sostanze: cosa può succedere',
        emoji: '🧪',
        lista: [
          'Cannabis: euforia, sonnolenza, agitazione, occhi arrossati, danni a polmoni e vie respiratorie.',
          'Ecstasy: alterazione delle emozioni e delle sensazioni, danni al sistema nervoso.',
          'Cocaina: euforia, insonnia, paranoia, allucinazioni, pressione alta, convulsioni, rischio di emorragie cerebrali.',
          'LSD: allucinazioni, percezioni distorte, panico, sensazione di poter fare cose impossibili.',
          'Anfetamine: perdita di appetito e sonno, allucinazioni, tachicardia, febbre, collasso.',
          'Eroina e oppiacei: respiro che rallenta, torpore, coma con rischio di soffocamento.',
        ],
        testo: 'La migliore protezione contro i danni da droghe è non cominciare.',
      },
      {
        titolo: 'Cosa puoi fare',
        emoji: '🤝',
        lista: [
          'Parlane in famiglia con calma e senza giudizio, prima che succeda.',
          'Se sospetti un uso, chiedi aiuto al pediatra o al medico di famiglia.',
          'Telefono Verde Alcol (Istituto Superiore di Sanità): 800 63200.',
          'Per sostanze ingerite per errore o in eccesso: Centro Antiveleni Milano 02 6610 1029.',
        ],
      },
    ],
    fonti: ['IDI_BUZ_PSP_14 Guida pratica alla prevenzione e al riconoscimento precoce di segni e sintomi da abuso alcolico o da altre sostanze (Rev. 0, 2020)'],
  },
];

export const GUIDE_BY_ID = Object.fromEntries(GUIDE.map((g) => [g.id, g])) as Record<GuidaId, Guida>;
export const isGuidaId = (v: string): v is GuidaId => v in GUIDE_BY_ID;
