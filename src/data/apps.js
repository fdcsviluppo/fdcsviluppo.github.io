export const SITE_CONFIG = {
  brandName: "FDC Sviluppo",
  tagline:
    "Applicazioni indipendenti per Android e Windows, pensate per essere utili, semplici e trasparenti. Software gratuito, senza pubblicità e rispettoso della privacy.",
  donateUrl: "https://www.paypal.com/paypalme/fdcsviluppo",
  kofiUrl: "https://ko-fi.com/fdcsviluppo",
  githubProfile: "https://github.com/fdcsviluppo",
  facebookUrl: "https://www.facebook.com/fdc.sviluppo/",
  youtubeUrl: "https://www.youtube.com/@fdcsviluppo",
  redditUrl: "https://www.reddit.com/r/FDC_Sviluppo/",
  contactEmail: "fildek83@gmail.com",
};

export const APPS_CATALOG = [
  {
    id: "fdc-media-studio",
    name: "FDC Media Studio per Windows",
    iconUrl: "./icon.png",
    iconAlt: "Icona di FDC Media Studio",
    category: "windows",
    status: "Disponibile",
    version: "1.4.3",
    updatedAt: "2026-12-28",
    publishedAt: "2026-12-28",
    size: "24.90 MB",
    platformLabel: "Windows (Installer)",
    downloadLabel: "Scarica Installer",
    shortDescription:
      "Suite gratuita per Windows per video e audio 100% locale: conversione in blocco, compressione con profili pronti, taglio/unione, modifica video, editor grafico, registrazione voce/musica, pulizia audio e strumenti extra.",
    features: [
      "Conversione video/audio (MP4, MKV, MOV, WEBM, MP3, FLAC, WAV...) con scelta risoluzione, FPS e batch",
      "Compressione con profili WhatsApp/YouTube/Shorts o target MB, più taglio rapido senza perdita e unione",
      "Modifica video (rotazione, ritaglio 16:9/9:16/1:1/4:5/4:3, velocità, stabilizzazione) ed editor grafico con timeline",
      "Voce/musica, pulizia audio (estrazione, riduzione rumore, silenzi, dissolvenze), GIF, sottotitoli, filigrana e metadati",
    ],
    screenshots: [
      {
        src: "./screenshots/media1.jpg",
        alt: "FDC Media Studio 1.4.3: scheda Converti con selezione formati video e audio e anteprima file",
      },
      {
        src: "./screenshots/media2.jpeg",
        alt: "FDC Media Studio 1.4.3: schermate Voce / Musica e Modifica video con ritaglio in proporzione",
      },
      {
        src: "./screenshots/media3.jpeg",
        alt: "FDC Media Studio 1.4.3: schermate Audio (estrazione, riduzione rumore, dissolvenze) ed Extra (GIF, sottotitoli, metadati)",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/media_studio_V1.4.3/FDC_Media_Studio_Setup_1.4.3.exe",
    versionJsonUrl: "./versions/media-studio.json",
    legalNote:
      "© 2026 FDC Sviluppo. Programma gratuito fornito «così com'è» (AS-IS), senza garanzie di alcun tipo. L'elaborazione avviene interamente in locale sul tuo PC, senza caricamenti online né account; il programma crea sempre file nuovi lasciando intatti gli originali.",
  },
  {
    id: "fdc-wallet-android",
    name: "FDC Wallet per Android",
    iconUrl: "./fdc-wallet.png",
    iconAlt: "Icona di FDC Wallet",
    category: "android",
    status: "Disponibile",
    version: "1.0.0",
    updatedAt: "2026-12-19",
    publishedAt: "2026-12-19",
    size: "80.5 MB",
    platformLabel: "Android (APK)",
    shortDescription:
      "Portafoglio digitale locale per carte fedeltà e documenti d'identità (carta d'identità, patente, tessera sanitaria) 100% offline, con scansione codici a barre, OCR, PIN/biometria e backup cifrato .fdcw.",
    features: [
      "Gestione tessere fedeltà con scansione codici, importazione screenshot, fronte/retro e ordinamento",
      "Archivio documenti con scansione OCR, avvisi di scadenza personalizzabili e foto fronte/retro",
      "Sicurezza locale con PIN a 6 cifre (non recuperabile), blocco app e impronta/volto",
      "Backup cifrato (.fdcw) con password e funzione di eliminazione completa dei dati",
    ],
    screenshots: [
      {
        src: "./screenshots/wallet-1.png",
        alt: "FDC Wallet: schermata principale Tessere con importazione screenshot e aggiunta tessera",
      },
      {
        src: "./screenshots/wallet-2.png",
        alt: "FDC Wallet: schermata Nuova tessera con scansione codice a barre, colore e foto fronte/retro",
      },
      {
        src: "./screenshots/wallet-3.png",
        alt: "FDC Wallet: impostazioni di sicurezza, avvisi scadenza a 30 giorni e backup cifrato .fdcw",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/wallet-v1.0.0/FDC_Wallet_V1.0.apk",
    versionJsonUrl: "./versions/wallet.json",
    legalNote:
      "© 2026 FDC Sviluppo. Applicazione gratuita fornita «così com'è» (AS-IS), 100% locale e senza server esterni. Il PIN a 6 cifre e le password dei backup (.fdcw) non sono recuperabili; conserva sempre una copia di sicurezza dei documenti originali e l'autore non risponde di notifiche di scadenza mancate o ritardate dal dispositivo.",
  },
{
    id: "fdc-meteo-hub",
    name: "FDC Meteo Hub per Android",
    iconUrl: "./fdc-meteo-hub.png",
    iconAlt: "Icona di FDC Meteo Hub",
    category: "android",
    status: "Disponibile",
    version: "2.1.0",
    updatedAt: "2027-01-02",
    publishedAt: "2027-01-02",
    size: "4.58 MB",
    platformLabel: "Android (APK)",
    shortDescription:
      "Previsioni meteorologiche dettagliate con riquadro animato, temperatura percepita, pioggia a breve termine (4 ore a step di 15 minuti), previsione 7 giorni, nuovo widget animato e allerte della Protezione Civile.",
    features: [
      "Riquadro meteo animato (sole, luna, pioggia, neve, nebbia, lampi, vento) e colori alba/tramonto",
      "Temperatura percepita, grafico pioggia a 4 ore (step 15 min), trend orario 1h/3h e lista 7 giorni",
      "Nuovo widget animato personalizzabile e opzione per seguire la posizione del dispositivo",
      "Notifiche cambi repentini con soglie regolabili, riepilogo del mattino e allerte Protezione Civile",
    ],
    screenshots: [
      {
        src: "./screenshots/meteo-1.jpg",
        alt: "FDC Meteo Hub: schermata principale con temperatura attuale, sintesi rapida e grafico termico",
      },
      {
        src: "./screenshots/meteo-2.jpg",
        alt: "FDC Meteo Hub: radar meteo in tempo reale e schede tematiche meteo, radar, fulmini e astronomia",
      },
      {
        src: "./screenshots/meteo-3.jpg",
        alt: "FDC Meteo Hub: previsioni dei prossimi giorni, avviso Protezione Civile e consigli di guida",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/meteo-v2.1.0/FDC.Meteo.Hub.V.2.1.0.apk",
    versionJsonUrl: "./versions/meteo-hub.json",
    legalNote:
      "© 2026 FDC Sviluppo. Applicazione gratuita fornita «così com'è» (AS-IS), senza garanzie di alcun tipo. I dati meteo e di criticità provengono da fonti pubbliche terze (es. Open-Meteo, OpenWeather, Dipartimento della Protezione Civile). La posizione in background viene letta solo se attivi l'opzione dedicata del widget. I dati non sostituiscono i bollettini ufficiali; l'autore non risponde di notifiche o aggiornamenti widget mancati o ritardati da OS, risparmio energetico o rete.",
  },
  {
    id: "fdc-meteo-hub-windows",
    name: "FDC Meteo Hub per Windows",
    iconUrl: "./fdc-meteo-hub-win.png",
    iconAlt: "Icona di FDC Meteo Hub per Windows",
    category: "windows",
    status: "Disponibile",
    version: "1.0.0",
    updatedAt: "2026-12-13",
    publishedAt: "2026-12-13",
    size: "95.4 MB",
    platformLabel: "Windows (Installer)",
    downloadLabel: "Scarica Installer",
    shortDescription:
      "Versione per Windows di FDC Meteo Hub con sintesi e accordo tra modelli, trend orario, grafici termici, allerte Protezione Civile, radar meteo in tempo reale e bollettino nautico.",
    features: [
      "Sintesi rapida con accordo tra modelli, trend orario, previsioni multi-giorno e grafici termici (24h storico e previsione)",
      "Allerte ufficiali Protezione Civile (idraulica, idrogeologica, temporali) e indicatori di sicurezza stradale",
      "Radar meteo in tempo reale su mappa con precipitazioni, copertura nuvolosa e scala dBZ",
      "Schede tematiche (Meteo, Radar, Fulmini, Grandine, Nautica, Pollini, Astronomia), preferiti rapidi e selettore 1h/3h",
    ],
    screenshots: [
      {
        src: "./screenshots/meteo-win-1.png",
        alt: "FDC Meteo Hub per Windows: scheda Meteo con sintesi e accordo modelli, trend orario, allerta Protezione Civile, sicurezza stradale e grafici termici",
      },
      {
        src: "./screenshots/meteo-win-2.png",
        alt: "FDC Meteo Hub per Windows: scheda Radar con mappa precipitazioni e copertura nuvolosa in tempo reale e scala dBZ",
      },
      {
        src: "./screenshots/meteo-win-3.png",
        alt: "FDC Meteo Hub per Windows: scheda Nautica con stato del mare, onde, vento e visibilità, oltre a preferiti e schede tematiche",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/meteo_win_v.1.0/FDC_Meteo_Hub_Setup_v1.0.exe",
    versionJsonUrl: "./versions/meteo-hub-win.json",
    legalNote:
      "© 2026 FDC Sviluppo. Applicazione gratuita fornita «così com'è» (AS-IS), senza garanzie di alcun tipo. I dati meteo, radar e di criticità provengono da fonti pubbliche terze (es. Open-Meteo, Dipartimento della Protezione Civile, Windy). Non sostituiscono i bollettini ufficiali; l'autore non risponde di notifiche mancate o ritardate.",
  },
  {
    id: "fdc-scanner",
    name: "FDC Scanner per Android",
    iconUrl: "./fdc-scanner.png",
    iconAlt: "Icona di FDC Scanner",
    category: "android",
    status: "Disponibile",
    version: "1.4.0",
    updatedAt: "2026-12-14",
    publishedAt: "2026-12-14",
    size: "7.38 MB",
    platformLabel: "Android (APK)",
    shortDescription:
      "Scanner portatile per documenti: acquisisci, raddrizza automaticamente i bordi, estrai il testo offline (OCR) ed esporta in PDF multi-pagina o immagini ad alta qualità.",
    features: [
      "Rilevamento automatico dei bordi e correzione prospettica",
      "Creazione di PDF multi-pagina e salvataggio singole pagine in JPG/PNG",
      "OCR integrato per estrarre testo modificabile senza connessione internet",
      "100% locale: nessun documento viene mai inviato a server esterni",
    ],
    screenshots: [
      {
        src: "./screenshots/scanner-1.jpg",
        alt: "FDC Scanner: schermata di acquisizione documenti, importazione file, OCR e anteprima pagina",
      },
      {
        src: "./screenshots/scanner-2.jpg",
        alt: "FDC Scanner: strumenti di modifica PDF per unire, estrarre pagine, ruotare o comprimere",
      },
      {
        src: "./screenshots/scanner-3.jpg",
        alt: "FDC Scanner: archivio locale dei documenti PDF salvati con ricerca, anteprima e condivisione",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/scanner-v1.4.0/FDC_Scanner_V1_4.apk",
    versionJsonUrl: "./versions/scanner.json",
    legalNote:
      "© 2026 FDC Sviluppo. Applicazione gratuita fornita «così com'è» (AS-IS), senza garanzie di alcun tipo. Tutta l'elaborazione delle immagini, l'OCR e la generazione dei PDF avvengono esclusivamente in locale sul tuo dispositivo. Nessun file viene raccolto o trasmesso.",
  },
  {
    id: "fdc-awake",
    name: "FDC Awake per Windows",
    iconUrl: "./fdc-awake.png",
    iconAlt: "Icona di FDC Awake",
    category: "windows",
    status: "Disponibile",
    version: "1.0.0",
    updatedAt: "2026-11-28",
    publishedAt: "2026-11-28",
    size: "29.26 MB",
    platformLabel: "Windows (.exe)",
    downloadLabel: "Scarica EXE",
    shortDescription:
      "Utility discreta nella system tray che mantiene attivo il PC e lo schermo quando non tocchi mouse o tastiera: ideale per presentazioni, riunioni, lettura o download.",
    features: [
      "Posizionamento diretto nella system tray senza finestre ingombranti",
      "Passaggio rapido tra stato Attivo e In pausa con tooltip e icone dedicate",
      "Finestra Info e Privacy integrata con promemoria per il blocco schermo (Win + L)",
      "Funzionamento 100% in locale, senza raccolta dati o invio esterno",
    ],
    screenshots: [
      {
        src: "./screenshots/awake-attivo.png",
        alt: "FDC Awake: stato attivo nella system tray di Windows",
      },
      {
        src: "./screenshots/awake-pausa.png",
        alt: "FDC Awake: stato in pausa nella system tray di Windows",
      },
      {
        src: "./screenshots/awake-info.png",
        alt: "FDC Awake: finestra Info e Privacy",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/awake-v1.0.0/FDC_Awake_V1.0.exe",
    versionJsonUrl: "./versions/awake.json",
    legalNote:
      "© 2026 FDC Sviluppo. Utility gratuita fornita «così com'è» (AS-IS), senza garanzie di alcun tipo. Se usata su un PC aziendale o di lavoro, attieniti sempre alle policy interne; per bloccare lo schermo quando ti allontani usa Win + L oppure metti l'app in pausa.",
  },
  {
    id: "fdc-pdf-utility",
    name: "FDC PDF Utility per Windows",
    iconUrl: "./pdfutility.png",
    iconAlt: "Icona di FDC PDF Utility",
    category: "windows",
    status: "Disponibile",
    version: "2.1.0",
    updatedAt: "2026-12-05",
    publishedAt: "2026-12-05",
    size: "288 MB",
    platformLabel: "Windows (Installer)",
    downloadLabel: "Scarica Installer",
    shortDescription:
      "Programma gratuito per Windows per gestire PDF interamente in locale: unione e divisione, compressione, conversione Word/immagini, protezione/sblocco password, OCR, numerazione pagine e traduzione offline (IT/EN/FR/ES/RU).",
    features: [
      "Unione e divisione PDF, compressione, conversione in Word o immagini (e viceversa)",
      "Protezione e sblocco con password, numerazione pagine e OCR offline su documenti scansionati",
      "Traduttore offline integrato in italiano, inglese, francese, spagnolo e russo",
      "Interfaccia in italiano e inglese con temi chiaro, scuro e ad alto contrasto • Licenza GNU AGPL-3.0",
    ],
    screenshots: [
      {
        src: "./screenshots/PDFutility-1.jpg",
        alt: "FDC PDF Utility v2.1: schermata principale con schede operative e anteprima documento",
      },
      {
        src: "./screenshots/PDFutility-2.jpg",
        alt: "FDC PDF Utility v2.1: strumenti di divisione/pagine, compressione e conversione PDF/immagini",
      },
      {
        src: "./screenshots/PDFutility-3.jpg",
        alt: "FDC PDF Utility v2.1: protezione/sblocco PDF, OCR, numerazione pagine e traduttore",
      },
    ],
    downloadUrl:
      "https://github.com/fdcsviluppo/FDC-PDF-Utility/releases/download/v2.1/FDC_PDF_Utility_Setup_2.1.exe",
    versionJsonUrl: "./versions/pdf-utility.json",
    legalNote:
      "© 2026 FDC Sviluppo. Programma gratuito distribuito «così com'è» (AS-IS), senza garanzie di alcun tipo, sotto licenza GNU AGPL-3.0; il codice sorgente è disponibile su https://github.com/fdcsviluppo/FDC-PDF-Utility. I file vengono elaborati localmente sul tuo PC; solo il traduttore scarica i modelli linguistici la prima volta che usi una coppia di lingue. Verifica sempre i risultati automatici (OCR, traduzioni, conversioni), conserva una copia degli originali e ricorda che le password dei PDF non sono recuperabili.",
  },
];
