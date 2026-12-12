# BimboAmico · Dott.ssa Cristina • Guida Mamma

Prototipo PWA mobile-first (React + Vite + TypeScript) per mamme di bimbi 0–3 anni:
schede sintomi, curva di crescita OMS, calcolo latte/pasto e contatto con la pediatra.
Tutto avviene **sul telefono**: nessun backend, login, cookie o invio di dati.
Le sole informazioni memorizzate sono le misurazioni della curva di crescita, salvate in `localStorage`
(chiave `bimboamico.crescita.v1`) e cancellabili dall'app con "Cancella tutti i dati locali".

## Avvio

```bash
npm install
npm run dev       # sviluppo → http://localhost:5173
npm run build     # controllo TypeScript + build in dist/
npm run preview   # anteprima della build → http://localhost:4173
```

Il service worker (`public/sw.js`, cache dell'app shell) si registra **solo in produzione** (build/preview).

## Personalizzazione (un solo file)

Apri **`src/config.ts`** e modifica:

| Campo | Cosa cambia |
|---|---|
| `doctorName`, `doctorFullName`, `doctorRole`, `tagline` | Nome e brand nell'header, card profilo, messaggi |
| `phoneDisplay`, `phoneTel` | Numero mostrato e link `tel:` |
| `whatsappNumber` | Numero per `wa.me` (es. `393331234567`, senza `+`) |
| `studioAddress`, `studioHours` | Indirizzo e orari dello studio |
| `siteUrl` | URL pubblico: rende assolute `og:image` e i link condivisi (necessario per l'anteprima WhatsApp) |
| `shareDescription`, `themeColor` | Testo e colore delle anteprime |

I meta tag di `index.html` (titolo, OpenGraph, Twitter) vengono riempiti automaticamente da `config.ts` in fase di build.
Dopo aver cambiato nome/brand rigenera icone e immagine di anteprima con `npm run icons`;
il nome della PWA si trova in `public/manifest.webmanifest`.

## Struttura

```
src/
  config.ts                 ← personalizzazione
  App.tsx, main.tsx         hash router (#/sintomi, #/schede/…, #/crescita, #/latte, #/pediatra)
  components/               Header, BottomNav, Mascot (Dottor Orsetto), SymptomArt, icone, UI
  screens/                  Sintomi, Schede, Crescita, Latte, Pediatra
  data/symptoms.ts          modello dati, aree, ricerca con sinonimi
  data/schede/*.ts          22 schede per area (punti brevi + "Vuoi approfondire?", semaforo, fonti Buzzi)
  data/who/*.ts             percentili OMS 0–5 anni (P3–P97), maschi e femmine:
                            peso/età, lunghezza-altezza/età, cranio/età, peso/lunghezza, BMI/età
  lib/growth.ts             età dalle date, curve, interpolazione, fascia percentile descrittiva
  hooks/useGrowthStore.ts   misurazioni in localStorage + dati di esempio
  lib/calc.ts               calcolo latte
public/                     manifest, sw.js, icone, og-image.png
scripts/generate-icons.mjs  genera icone PNG e og-image dalla mascotte
scripts/build-who-data.mjs  rigenera src/data/who/ dai parametri LMS ufficiali WHO
```

## Note importanti

- **Testi delle schede basati sui protocolli Buzzi**: contenuti adattati in linguaggio semplice dai protocolli del
  Pronto Soccorso Pediatrico dell’Ospedale dei Bambini V. Buzzi – Milano e dai moduli informativi per i genitori
  (IDI_BUZ_PSP_xx). Ancora **da validare clinicamente** da un pediatra prima di qualsiasi uso reale
  (dettagli e conflitti risolti nel report di integrazione).
- **MDR**: nessun triage né incrocio dei sintomi. Se selezioni più sintomi si aprono semplicemente più schede statiche,
  e il semaforo è solo descrittivo (stesse tre luci per tutte; poche schede indicano un numero diverso, es. Centro Antiveleni).
  I segnali rossi sono sempre tutti visibili, mai dentro sezioni espandibili.
- **Curve OMS 0–5 anni**: i percentili sono calcolati con P = M·(1+L·S·z)^(1/L) dai parametri LMS ufficiali
  del pacchetto WHO "anthro" (https://github.com/WorldHealthOrganization/anthro, `data-raw/growthstandards`).
  Valori mensili (età in giorni = mesi × 30,4375); peso/lunghezza 45–110 cm ogni 0,5 cm; BMI 24–60 mesi.
  Lunghezza misurata sdraiato fino a 24 mesi, altezza in piedi dopo (a 24 mesi le due curve differiscono di ~0,7 cm).
  Per rigenerare: scarica `weianthro.txt`, `lenanthro.txt`, `wflanthro.txt`, `bmianthro.txt`, `hcanthro.txt` in una
  cartella ed esegui `node scripts/build-who-data.mjs <cartella>`.
- Le età mostrate (es. "1 anno e 2 mesi") sono in mesi di calendario; sul grafico l'età è in mesi OMS (giorni/30,4375).
- Calcolo latte: ~150 ml/kg/die (range 140–160), arrotondato a 5 ml, massimo prudente di 1000 ml/die.
  È una stima orientativa da confermare con la pediatra.
