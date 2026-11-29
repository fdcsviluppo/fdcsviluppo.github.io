export const SITE_CONFIG = {
  brandName: "FDC Sviluppo",
  tagline: "Utility amatoriali per Android e PC, gratuite, leggere e senza pubblicità.",
  donateUrl: "https://paypal.me/fdcsviluppo",
  kofiUrl: "https://ko-fi.com/fdcsviluppo",
  githubProfile: "https://github.com/fdcsviluppo",
  contactEmail: "fildek83@gmail.com",
};

export const APPS_CATALOG = [
  {
    id: "fdc-meteo-hub",
    name: "FDC Meteo Hub",
    iconUrl: "./fdc-meteo-hub.jpg",
    iconAlt: "Icona di FDC Meteo Hub",
    category: "android", // In futuro useremo anche "windows" per la sezione PC
    status: "Disponibile",
    version: "1.1.0",
    updatedAt: "Novembre 2026",
    size: "~18 MB",
    platformLabel: "Android (APK)",
    shortDescription:
      "Previsioni meteorologiche dettagliate con confronto multi-modello, bollettini di criticità della Protezione Civile, qualità dell'aria e dati astronomici.",
    features: [
      "Confronto diretto tra diversi modelli meteorologici ad alta risoluzione",
      "Monitoraggio allerte e criticità del Dipartimento della Protezione Civile",
      "Indice qualità dell'aria (AQI), pollini, UV e fasi lunari/solari",
      "Interfaccia bilingue (Italiano / Inglese) senza banner pubblicitari",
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
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/meteo-v1.0.0/FDC_Meteo_Hub_V1.1.apk",
    versionJsonUrl: "./versions/meteo-hub.json",
    legalNote:
      "I dati meteo e di criticità provengono da fonti pubbliche terze (es. Open-Meteo, Dipartimento della Protezione Civile). Hanno scopo puramente informativo e non sostituiscono i bollettini ufficiali delle autorità competenti.",
  },
  {
    id: "fdc-scanner",
    name: "FDC Scanner",
    iconUrl: "./fdc-scanner.jpg",
    iconAlt: "Icona di FDC Scanner",
    category: "android",
    status: "Disponibile",
    version: "1.3.0",
    updatedAt: "Novembre 2026",
    size: "~24 MB",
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
      "https://github.com/fdcsviluppo/fdc-releases/releases/download/scanner-v1.3.0/FDC_Scanner_V1_3.apk",
    versionJsonUrl: "./versions/scanner.json",
    legalNote:
      "Tutta l'elaborazione delle immagini, l'OCR e la generazione dei PDF avvengono esclusivamente in locale sul tuo dispositivo. Nessun file viene raccolto o trasmesso.",
  },
];