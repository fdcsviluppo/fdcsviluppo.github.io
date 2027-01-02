export const SUPPORTED_LANGUAGES = [
  { code: "it", label: "IT", name: "Italiano" },
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "es", label: "ES", name: "Español" },
  { code: "de", label: "DE", name: "Deutsch" },
];

export function detectInitialLanguage() {
  try {
    const saved = window.localStorage.getItem("fdc_lang");
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // Ignora errori di accesso a localStorage
  }

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "it"];

  for (const raw of candidates) {
    const base = String(raw).toLowerCase().split("-")[0];
    if (SUPPORTED_LANGUAGES.some((l) => l.code === base)) {
      return base;
    }
  }
  return "en";
}

export const UI_TRANSLATIONS = {
  it: {
    htmlLang: "it",
    nav: {
      apps: "Applicazioni",
      install: "Come installare",
      contact: "Segnalazioni",
      legal: "Note Legali & Privacy",
      support: "Supporta il progetto",
      menuOpen: "Apri menu di navigazione",
      menuClose: "Chiudi menu",
      mobileMenuLabel: "Menu laterale",
      mobileNavLabel: "Menu mobile",
      mainNavLabel: "Navigazione principale",
      themeLight: "Passa al tema chiaro",
      themeDark: "Passa al tema scuro",
      langLabel: "Lingua",
    },
    hero: {
      badge: "Progetti indipendenti • 100% Gratuiti • Zero Pubblicità",
      title: "Strumenti pratici per il quotidiano, creati per passione.",
      tagline:
        "Applicazioni indipendenti per Android e Windows, pensate per essere utili, semplici e trasparenti. Software gratuito, senza pubblicità e rispettoso della privacy.",
      leadBefore: "Scarica direttamente le ultime versioni di",
      leadAfter: ", scopri le funzionalità e resta aggiornato sulle nuove uscite.",
      ctaApps: "Esplora le App",
      ctaInstall: "Guida all'installazione",
    },
    appsSection: {
      title: "Le mie Applicazioni",
      subtitle: "Sviluppate a titolo amatoriale, senza tracciamento e con aggiornamenti diretti.",
      filterLabel: "Filtra applicazioni per piattaforma",
      all: "Tutte",
      android: "Android",
      windows: "PC Windows",
      windowsComingSoon: "PC (In arrivo)",
      clickToZoom: "Clicca su una schermata per ingrandirla",
      shotsSoon: "Anteprime schermate disponibili a breve",
      updatedLabel: "Aggiornata",
      sizeLabel: "Dimensione",
      defaultDownload: "Scarica APK",
      zoomTitle: "Clicca per ingrandire",
      closePreview: "Chiudi anteprima",
      newBadgeTitle: "Novità (pubblicata da meno di 10 giorni)",
      updateBadge: "Aggiornamento",
    },
    install: {
      eyebrow: "Guida rapida",
      title: "Come installare o avviare APK e file EXE",
      subtitle:
        "Poiché questi strumenti sono progetti hobbistici distribuiti direttamente, Android e Windows possono richiedere una semplice conferma manuale la prima volta.",
      steps: [
        {
          title: "1. Scarica il file di installazione",
          desc: "Premi il pulsante 'Scarica APK' per le app Android oppure 'Scarica EXE' / 'Scarica Installer' per i programmi Windows. Il browser scaricherà il file direttamente sul tuo dispositivo.",
        },
        {
          title: "2. Autorizza l'avvio o l'installazione",
          desc: "Su Android apri il file APK e, se richiesto, consenti l'installazione da questa fonte. Su Windows, per installer o eseguibili non firmati SmartScreen potrebbe mostrare un avviso ('Ulteriori informazioni' > 'Esegui comunque').",
        },
        {
          title: "3. Completa l'uso e aggiorna in futuro",
          desc: "Su Android conferma 'Installa' (gli aggiornamenti si installano sopra la versione esistente); su Windows segui la procedura guidata dell'installer oppure avvia direttamente l'eseguibile nella system tray.",
        },
      ],
    },
    contact: {
      eyebrow: "Segnalazioni e consigli",
      title: "Hai trovato un bug o hai un suggerimento?",
      body1Before:
        "Scrivimi direttamente per segnalare malfunzionamenti, proporre nuove funzionalità o condividere idee per migliorare le app. Per aiutarmi a risolvere più in fretta, indica nell'email il ",
      appName: "nome dell'app",
      mid: ", la ",
      version: "versione",
      end: " e il ",
      device: "sistema/dispositivo",
      body2Before: "Seguimi sulla pagina ",
      body2Mid: " e iscriviti al canale ",
      body2End:
        " per non perdere le nuove uscite, i video dimostrativi e gli aggiornamenti dei programmi.",
      directEmail: "Indirizzo diretto:",
      sendReport: "Invia segnalazione",
      mailSubject: "Segnalazione / Consiglio - FDC Sviluppo",
      copied: "Copiata!",
      copyEmail: "Copia email",
      facebook: "Pagina Facebook",
      youtube: "Canale YouTube",
      reddit: "Community Reddit",
    },
    support: {
      eyebrow: "Supporta il progetto",
      title: "Ti è tornata utile una delle mie app?",
      bodyBefore: "Tutte le applicazioni su ",
      bodyMid:
        " sono sviluppate nel tempo libero, completamente gratuite e prive di pubblicità. Se vuoi offrire un caffè simbolico per sostenere lo sviluppo di nuove funzioni, puoi farlo su ",
      bodyEnd: " oppure tramite ",
      kofi: "Supporta su Ko-fi",
      paypal: "Dona con PayPal",
    },
    legal: {
      eyebrow: "Trasparenza e tutele",
      title: "Note Legali, Disclaimer e Privacy",
      items: [
        {
          title: '1. Distribuzione amatoriale "Così com\'è" (As-Is) ed esclusione di responsabilità',
          paragraphs: [
            'Tutti i software e le applicazioni presenti su questo sito sono progetti amatoriali sviluppati a titolo personale e hobbistico, distribuiti gratuitamente "così come sono" (AS-IS), senza alcuna garanzia esplicita o implicita di continuità del servizio, assenza di bug o idoneità a scopi specifici.',
            "L'autore non potrà in alcun caso essere ritenuto responsabile per eventuali danni diretti o indiretti, perdite di dati, malfunzionamenti del programma, notifiche mancate o ritardate o decisioni assunte dall'utente sulla base delle informazioni o degli strumenti forniti.",
          ],
        },
        {
          title: "2. Avvertenze specifiche per FDC Meteo Hub e dati meteorologici",
          paragraphs: [
            "FDC Meteo Hub aggrega e visualizza dati provenienti da servizi e modelli meteorologici esterni pubblici (tra cui Open-Meteo e i flussi informativi del Dipartimento della Protezione Civile) sui quali l'autore non esercita alcun controllo.",
            "Le previsioni, i modelli e gli indicatori di criticità hanno valore esclusivamente consultivo e non sostituiscono in alcun modo i bollettini ufficiali emanati dalle autorità competenti (Protezione Civile, Aeronautica Militare, ARPA regionali). Non utilizzare l'app per pianificare attività critiche per la sicurezza personale, la navigazione o la protezione di beni.",
            "L'autore non risponde in alcun modo di notifiche mancate, ritardate o soppresse da impostazioni Android/Windows, ottimizzazioni batteria, permessi o interruzioni di rete.",
          ],
        },
        {
          title: "3. Privacy dei documenti (FDC Scanner), elaborazione locale e Cookie Policy",
          paragraphs: [
            "Elaborazione locale su FDC Scanner: l'acquisizione, il ritaglio, l'OCR offline e la generazione dei PDF avvengono interamente in locale sul dispositivo Android. Nessun documento viene inviato a server esterni o raccolto dall'autore.",
            "Privacy del sito web: questo sito è una vetrina statica che non utilizza cookie di profilazione, non integra traccianti pubblicitari e non raccoglie dati personali dei visitatori.",
          ],
        },
        {
          title: "4. Avvertenze e licenza per FDC PDF Utility (GNU AGPL-3.0)",
          paragraphs: [
            'FDC PDF Utility è distribuito gratuitamente "così com\'è" (AS-IS), senza garanzie di alcun tipo, sotto licenza GNU AGPL-3.0. Il codice sorgente è disponibile su https://github.com/fdcsviluppo/FDC-PDF-Utility.',
            "I file vengono elaborati localmente sul tuo PC; solo il traduttore scarica i modelli linguistici la prima volta che usi una coppia di lingue. Verifica sempre i risultati automatici (OCR, traduzioni, conversioni), conserva una copia degli originali e ricorda che le password dei PDF non sono recuperabili.",
          ],
        },
        {
          title: "5. Avvertenze per FDC Awake (mantenimento attivo e policy aziendali)",
          paragraphs: [
            "FDC Awake funziona interamente in locale senza raccolta dati. Se lo utilizzi su un PC aziendale o di lavoro, attieniti sempre alle policy interne; quando ti allontani dal computer, blocca manualmente lo schermo con Win + L oppure metti l'applicazione in pausa.",
          ],
        },
        {
          title: "6. Privacy, sicurezza e notifiche per FDC Wallet (Android)",
          paragraphs: [
            "FDC Wallet archivia tessere, documenti, PIN e backup cifrati (.fdcw) esclusivamente in locale sul dispositivo, senza account né invio a server esterni.",
            "Il PIN a 6 cifre e le password dei backup non sono recuperabili; l'autore non è responsabile di perdite di dati dovute a dimenticanza delle credenziali o a notifiche di scadenza mancate o ritardate dal sistema operativo.",
          ],
        },
        {
          title: "7. Avvertenze e privacy per FDC Media Studio (Windows)",
          paragraphs: [
            'FDC Media Studio è distribuito gratuitamente "così com\'è" (AS-IS), senza garanzie di alcun tipo. Tutta l\'elaborazione di video, audio, immagini e metadati avviene in locale sul tuo PC, senza caricamenti online né account.',
            "Il programma crea sempre file nuovi lasciando intatti gli originali; verifica comunque i risultati di conversioni, tagli, filtri e pulizia audio, e rispetta i diritti d'autore o le autorizzazioni dei contenuti multimediali che elabori.",
          ],
        },
      ],
    },
    footer: {
      rights: "Progetto amatoriale indipendente.",
      privacy: "Nessun cookie di profilazione • Nessuna pubblicità",
      about:
        "FDC Sviluppo nasce dalla passione per la programmazione e dalla volontà di creare strumenti realmente utili. Tutte le applicazioni vengono sviluppate nel tempo libero, distribuite gratuitamente e senza pubblicità. L'obiettivo è offrire software semplice, leggero e rispettoso della privacy degli utenti.",
      follow:
        "Iscriviti alla pagina Facebook, segui il canale YouTube o entra su Reddit per non perdere le nuove uscite e gli aggiornamenti dei programmi.",
    },
  },
  en: {
    htmlLang: "en",
    nav: {
      apps: "Apps",
      install: "Install Guide",
      contact: "Feedback",
      legal: "Legal & Privacy",
      support: "Support the project",
      menuOpen: "Open navigation menu",
      menuClose: "Close menu",
      mobileMenuLabel: "Side menu",
      mobileNavLabel: "Mobile menu",
      mainNavLabel: "Main navigation",
      themeLight: "Switch to light theme",
      themeDark: "Switch to dark theme",
      langLabel: "Language",
    },
    hero: {
      badge: "Independent projects • 100% Free • Zero Ads",
      title: "Practical everyday tools, built with passion.",
      tagline:
        "Independent apps for Android and Windows designed to be useful, simple, and transparent. Free software with no ads and respect for your privacy.",
      leadBefore: "Download the latest releases of",
      leadAfter: ", explore features, and stay up to date on new releases.",
      ctaApps: "Explore Apps",
      ctaInstall: "Install Guide",
    },
    appsSection: {
      title: "My Applications",
      subtitle: "Hobbyist builds with no tracking and direct updates.",
      filterLabel: "Filter apps by platform",
      all: "All",
      android: "Android",
      windows: "Windows PC",
      windowsComingSoon: "PC (Coming soon)",
      clickToZoom: "Click a screenshot to enlarge",
      shotsSoon: "Screenshots coming soon",
      updatedLabel: "Updated",
      sizeLabel: "Size",
      defaultDownload: "Download APK",
      zoomTitle: "Click to enlarge",
      closePreview: "Close preview",
      newBadgeTitle: "New (published less than 10 days ago)",
      updateBadge: "Update",
    },
    install: {
      eyebrow: "Quick guide",
      title: "How to install or run APK and EXE files",
      subtitle:
        "Because these utilities are hobbyist projects distributed directly, Android and Windows may ask for a simple manual confirmation the first time.",
      steps: [
        {
          title: "1. Download the installation file",
          desc: "Click 'Download APK' for Android apps or 'Download EXE' / 'Download Installer' for Windows programs. Your browser will save the file directly to your device.",
        },
        {
          title: "2. Allow launch or installation",
          desc: "On Android, open the APK file and allow installation from this source if prompted. On Windows, SmartScreen may show a warning for unsigned installers or executables ('More info' > 'Run anyway').",
        },
        {
          title: "3. Finish and update later",
          desc: "On Android, confirm 'Install' (updates install over the existing version); on Windows, follow the installer wizard or launch the executable directly in the system tray.",
        },
      ],
    },
    contact: {
      eyebrow: "Bug reports & suggestions",
      title: "Found a bug or have a suggestion?",
      body1Before:
        "Write to me directly to report issues, request features, or share ideas. To help me fix things faster, include the ",
      appName: "app name",
      mid: ", ",
      version: "version",
      end: ", and ",
      device: "OS/device",
      body2Before: "Follow the ",
      body2Mid: " page and subscribe to the ",
      body2End: " channel so you don't miss new releases, demos, and updates.",
      directEmail: "Direct email:",
      sendReport: "Send report",
      mailSubject: "Bug report / Suggestion - FDC Sviluppo",
      copied: "Copied!",
      copyEmail: "Copy email",
      facebook: "Facebook Page",
      youtube: "YouTube Channel",
      reddit: "Reddit Community",
    },
    support: {
      eyebrow: "Support the project",
      title: "Did one of my apps come in handy?",
      bodyBefore: "All apps on ",
      bodyMid:
        " are developed in my free time, completely free and ad-free. If you'd like to buy a symbolic coffee to support new features, you can use ",
      bodyEnd: " or ",
      kofi: "Support on Ko-fi",
      paypal: "Donate with PayPal",
    },
    legal: {
      eyebrow: "Transparency & disclaimers",
      title: "Legal Notices, Disclaimer & Privacy",
      items: [
        {
          title: '1. Hobbyist "As-Is" distribution & disclaimer of liability',
          paragraphs: [
            'All software and applications on this site are personal hobbyist projects distributed for free "as is" (AS-IS), with no express or implied warranty of uptime, bug-free operation, or fitness for a particular purpose.',
            "The author shall not be liable for any direct or indirect damages, data loss, malfunctions, missed or delayed notifications, or decisions made based on the provided tools or information.",
          ],
        },
        {
          title: "2. Specific notices for FDC Meteo Hub & weather data",
          paragraphs: [
            "FDC Meteo Hub aggregates data from public external weather sources and models (including Open-Meteo and Italian Civil Protection feeds) over which the author has no control.",
            "Forecasts, models, and alert indicators are for informational purposes only and do not replace official bulletins from competent authorities. Do not rely on the app for life-safety, navigation, or asset protection.",
            "The author is not responsible for missed, delayed, or suppressed notifications caused by OS settings, battery optimization, permissions, or network outages.",
          ],
        },
        {
          title: "3. Document privacy (FDC Scanner), local processing & Cookie Policy",
          paragraphs: [
            "Local processing in FDC Scanner: capture, cropping, offline OCR, and PDF generation run entirely on your Android device. No documents are uploaded to external servers or collected by the author.",
            "Website privacy: this static showcase uses no profiling cookies, no ad trackers, and collects no personal visitor data.",
          ],
        },
        {
          title: "4. Notices & license for FDC PDF Utility (GNU AGPL-3.0)",
          paragraphs: [
            'FDC PDF Utility is distributed for free "as is" (AS-IS), without warranty, under the GNU AGPL-3.0 license. Source code is available at https://github.com/fdcsviluppo/FDC-PDF-Utility.',
            "Files are processed locally on your PC; only the translator downloads language models the first time you use a language pair. Always verify automated outputs (OCR, translations, conversions), keep backups of originals, and note that PDF passwords cannot be recovered.",
          ],
        },
        {
          title: "5. Notices for FDC Awake (keep-awake & workplace policies)",
          paragraphs: [
            "FDC Awake runs completely locally with no data collection. If used on a work PC, follow internal IT policies; lock your screen manually with Win + L or pause the app when stepping away.",
          ],
        },
        {
          title: "6. Privacy, security & notifications for FDC Wallet (Android)",
          paragraphs: [
            "FDC Wallet stores cards, documents, PINs, and encrypted backups (.fdcw) locally on your device, with no accounts or external servers.",
            "The 6-digit PIN and backup passwords cannot be recovered; the author is not responsible for data loss from forgotten credentials or missed/delayed OS expiration notifications.",
          ],
        },
        {
          title: "7. Notices & privacy for FDC Media Studio (Windows)",
          paragraphs: [
            'FDC Media Studio is distributed free "as is" (AS-IS), with no warranty of any kind. All video, audio, image, and metadata processing runs locally on your PC, with no uploads or accounts.',
            "The app always creates new files while leaving originals intact; verify conversion, trim, filter, and cleanup results, and respect copyright or permissions for the media you process.",
          ],
        },
      ],
    },
    footer: {
      rights: "Independent hobbyist project.",
      privacy: "No profiling cookies • No ads",
      about:
        "FDC Sviluppo was born from a passion for programming and the desire to create truly useful tools. All applications are developed in my free time, distributed for free and without ads. The goal is to offer simple, lightweight, and privacy-respecting software.",
      follow:
        "Follow the Facebook page, subscribe to the YouTube channel, or join Reddit for new releases and app updates.",
    },
  },
  fr: {
    htmlLang: "fr",
    nav: {
      apps: "Applications",
      install: "Installation",
      contact: "Signalements",
      legal: "Mentions & Confidentialité",
      support: "Soutenir le projet",
      menuOpen: "Ouvrir le menu de navigation",
      menuClose: "Fermer le menu",
      mobileMenuLabel: "Menu latéral",
      mobileNavLabel: "Menu mobile",
      mainNavLabel: "Navigation principale",
      themeLight: "Passer au thème clair",
      themeDark: "Passer au thème sombre",
      langLabel: "Langue",
    },
    hero: {
      badge: "Projets indépendants • 100 % Gratuits • Sans publicité",
      title: "Des outils pratiques du quotidien, créés par passion.",
      tagline:
        "Applications indépendantes pour Android et Windows, conçues pour être utiles, simples et transparentes. Logiciels gratuits, sans publicité et respectueux de la vie privée.",
      leadBefore: "Téléchargez les dernières versions de",
      leadAfter: ", découvrez leurs fonctions et suivez les nouveautés.",
      ctaApps: "Explorer les apps",
      ctaInstall: "Guide d'installation",
    },
    appsSection: {
      title: "Mes Applications",
      subtitle: "Développées en amateur, sans suivi et avec mises à jour directes.",
      filterLabel: "Filtrer les applications par plateforme",
      all: "Toutes",
      android: "Android",
      windows: "PC Windows",
      windowsComingSoon: "PC (Bientôt)",
      clickToZoom: "Cliquez sur une capture pour l'agrandir",
      shotsSoon: "Captures disponibles prochainement",
      updatedLabel: "Mise à jour",
      sizeLabel: "Taille",
      defaultDownload: "Télécharger APK",
      zoomTitle: "Cliquer pour agrandir",
      closePreview: "Fermer l'aperçu",
      newBadgeTitle: "Nouveau (publié il y a moins de 10 jours)",
      updateBadge: "Mise à jour",
    },
    install: {
      eyebrow: "Guide rapide",
      title: "Comment installer ou lancer les fichiers APK et EXE",
      subtitle:
        "Comme ces utilitaires sont des projets amateurs distribués directement, Android et Windows peuvent demander une confirmation manuelle la première fois.",
      steps: [
        {
          title: "1. Téléchargez le fichier d'installation",
          desc: "Cliquez sur 'Télécharger APK' pour Android ou 'Télécharger EXE' / 'Télécharger Installer' pour Windows. Le navigateur enregistrera le fichier directement sur votre appareil.",
        },
        {
          title: "2. Autorisez l'exécution ou l'installation",
          desc: "Sur Android, ouvrez l'APK et autorisez l'installation depuis cette source si demandé. Sur Windows, SmartScreen peut afficher un avertissement ('Informations complémentaires' > 'Exécuter quand même').",
        },
        {
          title: "3. Finalisez et mettez à jour plus tard",
          desc: "Sur Android, confirmez 'Installer' ; sur Windows, suivez l'assistant ou lancez l'exécutable dans la barre système.",
        },
      ],
    },
    contact: {
      eyebrow: "Signalements et suggestions",
      title: "Vous avez trouvé un bug ou une idée ?",
      body1Before:
        "Écrivez-moi directement pour signaler un problème ou proposer une amélioration. Indiquez le ",
      appName: "nom de l'application",
      mid: ", la ",
      version: "version",
      end: " et le ",
      device: "système/appareil",
      body2Before: "Suivez la page ",
      body2Mid: " et abonnez-vous à la chaîne ",
      body2End: " pour ne rien manquer des sorties et mises à jour.",
      directEmail: "Adresse directe :",
      sendReport: "Envoyer un signalement",
      mailSubject: "Signalement / Suggestion - FDC Sviluppo",
      copied: "Copiée !",
      copyEmail: "Copier l'e-mail",
      facebook: "Page Facebook",
      youtube: "Chaîne YouTube",
      reddit: "Communauté Reddit",
    },
    support: {
      eyebrow: "Soutenir le projet",
      title: "Une de mes applications vous a été utile ?",
      bodyBefore: "Toutes les applications de ",
      bodyMid:
        " sont développées sur mon temps libre, gratuites et sans publicité. Pour offrir un café symbolique, rendez-vous sur ",
      bodyEnd: " ou ",
      kofi: "Soutenir sur Ko-fi",
      paypal: "Don via PayPal",
    },
    legal: {
      eyebrow: "Transparence et garanties",
      title: "Mentions légales, Avertissements & Confidentialité",
      items: [
        {
          title: '1. Distribution amateur "En l\'état" (As-Is) et exclusion de responsabilité',
          paragraphs: [
            'Tous les logiciels de ce site sont des projets amateurs gratuits distribués "tels quels" (AS-IS), sans garantie expresse ou implicite de disponibilité ou d\'absence d\'erreurs.',
            "L'auteur ne peut être tenu responsable des dommages directs ou indirects, pertes de données, dysfonctionnements ou notifications manquées.",
          ],
        },
        {
          title: "2. Avertissements spécifiques pour FDC Meteo Hub",
          paragraphs: [
            "FDC Meteo Hub agrège des données météo publiques externes (dont Open-Meteo et la Protection civile italienne) hors du contrôle de l'auteur.",
            "Les prévisions restent indicatives et ne remplacent pas les bulletins officiels.",
            "L'auteur décline toute responsabilité en cas de notification manquée ou retardée par l'OS ou le réseau.",
          ],
        },
        {
          title: "3. Confidentialité des documents (FDC Scanner) et cookies",
          paragraphs: [
            "Traitement local sur FDC Scanner : capture, OCR hors ligne et génération PDF s'effectuent uniquement sur l'appareil.",
            "Site web : vitrine statique sans cookies de profilage ni traceurs publicitaires.",
          ],
        },
        {
          title: "4. Licence et avertissements pour FDC PDF Utility (GNU AGPL-3.0)",
          paragraphs: [
            "Distribué gratuitement sous licence GNU AGPL-3.0. Code source : https://github.com/fdcsviluppo/FDC-PDF-Utility.",
            "Traitement local sur PC ; vérifiez toujours les résultats automatiques et conservez vos originaux.",
          ],
        },
        {
          title: "5. Avertissements pour FDC Awake",
          paragraphs: [
            "Fonctionne 100 % en local. Respectez les politiques de votre entreprise et verrouillez avec Win + L en cas d'absence.",
          ],
        },
        {
          title: "6. Confidentialité et sécurité pour FDC Wallet (Android)",
          paragraphs: [
            "Stockage local des cartes, documents, PIN et sauvegardes chiffrées (.fdcw).",
            "Le code PIN à 6 chiffres et les mots de passe de sauvegarde ne sont pas récupérables.",
          ],
        },
        {
          title: "7. Avertissements et confidentialité pour FDC Media Studio (Windows)",
          paragraphs: [
            'FDC Media Studio est distribué gratuitement « tel quel » (AS-IS), sans garantie. Tout le traitement vidéo, audio, image et métadonnées s\'effectue localement sur votre PC, sans envoi ni compte.',
            "L'application crée toujours de nouveaux fichiers en laissant les originaux intacts ; vérifiez les résultats et respectez les droits d'auteur des médias traités.",
          ],
        },
      ],
    },
    footer: {
      rights: "Projet amateur indépendant.",
      privacy: "Aucun cookie de profilage • Aucune publicité",
      about:
        "FDC Sviluppo est né d'une passion pour la programmation et de la volonté de créer des outils réellement utiles. Toutes les applications sont développées sur mon temps libre, distribuées gratuitement et sans publicité. L'objectif est d'offrir des logiciels simples, légers et respectueux de la vie privée des utilisateurs.",
      follow:
        "Suivez la page Facebook, la chaîne YouTube ou rejoignez Reddit pour les nouvelles sorties et mises à jour.",
    },
  },
  es: {
    htmlLang: "es",
    nav: {
      apps: "Aplicaciones",
      install: "Instalación",
      contact: "Reportes",
      legal: "Aviso Legal y Privacidad",
      support: "Apoyar el proyecto",
      menuOpen: "Abrir menú de navegación",
      menuClose: "Cerrar menú",
      mobileMenuLabel: "Menú lateral",
      mobileNavLabel: "Menú móvil",
      mainNavLabel: "Navegación principal",
      themeLight: "Cambiar a tema claro",
      themeDark: "Cambiar a tema oscuro",
      langLabel: "Idioma",
    },
    hero: {
      badge: "Proyectos independientes • 100 % Gratuitos • Sin anuncios",
      title: "Herramientas prácticas para el día a día, creadas por pasión.",
      tagline:
        "Aplicaciones independientes para Android y Windows, pensadas para ser útiles, sencillas y transparentes. Software gratuito, sin publicidad y respetuoso con la privacidad.",
      leadBefore: "Descarga las últimas versiones de",
      leadAfter: ", explora sus funciones y mantente al día con las novedades.",
      ctaApps: "Explorar Apps",
      ctaInstall: "Guía de instalación",
    },
    appsSection: {
      title: "Mis Aplicaciones",
      subtitle: "Desarrolladas como proyecto aficionado, sin rastreo y con descargas directas.",
      filterLabel: "Filtrar aplicaciones por plataforma",
      all: "Todas",
      android: "Android",
      windows: "PC Windows",
      windowsComingSoon: "PC (Próximamente)",
      clickToZoom: "Haz clic en una captura para ampliarla",
      shotsSoon: "Capturas disponibles pronto",
      updatedLabel: "Actualizada",
      sizeLabel: "Tamaño",
      defaultDownload: "Descargar APK",
      zoomTitle: "Clic para ampliar",
      closePreview: "Cerrar vista previa",
      newBadgeTitle: "Nuevo (publicado hace menos de 10 días)",
      updateBadge: "Actualización",
    },
    install: {
      eyebrow: "Guía rápida",
      title: "Cómo instalar o ejecutar APK y archivos EXE",
      subtitle:
        "Al ser proyectos aficionados distribuidos directamente, Android y Windows pueden pedir una confirmación manual la primera vez.",
      steps: [
        {
          title: "1. Descarga el archivo de instalación",
          desc: "Pulsa 'Descargar APK' para Android o 'Descargar EXE' / 'Descargar Installer' para Windows. El navegador guardará el archivo directamente.",
        },
        {
          title: "2. Autoriza el inicio o la instalación",
          desc: "En Android, abre el APK y permite instalar desde esta fuente si se solicita. En Windows, SmartScreen puede mostrar un aviso ('Más información' > 'Ejecutar de todas formas').",
        },
        {
          title: "3. Completa y actualiza en el futuro",
          desc: "En Android, confirma 'Instalar'; en Windows, sigue el asistente o abre el ejecutable en la bandeja del sistema.",
        },
      ],
    },
    contact: {
      eyebrow: "Reportes y sugerencias",
      title: "¿Encontraste un error o tienes una idea?",
      body1Before:
        "Escríbeme directamente para reportar fallos o proponer mejoras. Indica el ",
      appName: "nombre de la app",
      mid: ", la ",
      version: "versión",
      end: " y el ",
      device: "sistema/dispositivo",
      body2Before: "Sigue la página de ",
      body2Mid: " y suscríbete al canal de ",
      body2End: " para no perderte lanzamientos, demos y actualizaciones.",
      directEmail: "Correo directo:",
      sendReport: "Enviar reporte",
      mailSubject: "Reporte / Sugerencia - FDC Sviluppo",
      copied: "¡Copiada!",
      copyEmail: "Copiar correo",
      facebook: "Página de Facebook",
      youtube: "Canal de YouTube",
      reddit: "Comunidad Reddit",
    },
    support: {
      eyebrow: "Apoyar el proyecto",
      title: "¿Te ha resultado útil alguna de mis apps?",
      bodyBefore: "Todas las aplicaciones en ",
      bodyMid:
        " se desarrollan en mi tiempo libre, gratis y sin anuncios. Si quieres invitarme a un café simbólico, puedes hacerlo en ",
      bodyEnd: " o mediante ",
      kofi: "Apoyar en Ko-fi",
      paypal: "Donar con PayPal",
    },
    legal: {
      eyebrow: "Transparencia y garantías",
      title: "Aviso Legal, Descargo y Privacidad",
      items: [
        {
          title: '1. Distribución amateur "Tal cual" (As-Is) y exclusión de responsabilidad',
          paragraphs: [
            'Todo el software de este sitio son proyectos aficionados gratuitos distribuidos "tal cual" (AS-IS), sin garantía expresa o implícita.',
            "El autor no se responsabiliza de daños directos o indirectos, pérdida de datos, fallos o notificaciones perdidas.",
          ],
        },
        {
          title: "2. Avisos específicos para FDC Meteo Hub",
          paragraphs: [
            "FDC Meteo Hub agrega datos de fuentes meteorológicas públicas externas (como Open-Meteo y Protección Civil de Italia).",
            "Las previsiones son orientativas y no sustituyen los boletines oficiales.",
            "El autor no responde por notificaciones omitidas o retrasadas por el sistema o la red.",
          ],
        },
        {
          title: "3. Privacidad de documentos (FDC Scanner) y cookies",
          paragraphs: [
            "Procesamiento local en FDC Scanner: captura, OCR sin conexión y PDF ocurren solo en el dispositivo.",
            "Sitio web: escaparate estático sin cookies de perfilado ni rastreadores publicitarios.",
          ],
        },
        {
          title: "4. Licencia y avisos para FDC PDF Utility (GNU AGPL-3.0)",
          paragraphs: [
            "Distribuido gratis bajo licencia GNU AGPL-3.0. Código fuente: https://github.com/fdcsviluppo/FDC-PDF-Utility.",
            "Procesamiento local en PC; verifica siempre los resultados automáticos y guarda copias de seguridad.",
          ],
        },
        {
          title: "5. Avisos para FDC Awake",
          paragraphs: [
            "Funciona 100 % en local. Respeta las políticas de tu empresa y bloquea con Win + L al ausentarte.",
          ],
        },
        {
          title: "6. Privacidad y seguridad para FDC Wallet (Android)",
          paragraphs: [
            "Almacenamiento local de tarjetas, documentos, PIN y copias cifradas (.fdcw).",
            "El PIN de 6 dígitos y las contraseñas de respaldo no son recuperables.",
          ],
        },
        {
          title: "7. Avisos y privacidad para FDC Media Studio (Windows)",
          paragraphs: [
            'FDC Media Studio se distribuye gratis «tal cual» (AS-IS), sin garantías. Todo el procesamiento de vídeo, audio, imagen y metadatos ocurre en local en tu PC, sin subidas ni cuentas.',
            "La aplicación crea siempre archivos nuevos dejando intactos los originales; revisa los resultados y respeta los derechos de autor del material que proceses.",
          ],
        },
      ],
    },
    footer: {
      rights: "Proyecto aficionado independiente.",
      privacy: "Sin cookies de perfilado • Sin anuncios",
      about:
        "FDC Sviluppo nace de la pasión por la programación y de la voluntad de crear herramientas realmente útiles. Todas las aplicaciones se desarrollan en el tiempo libre, se distribuyen de forma gratuita y sin publicidad. El objetivo es ofrecer software sencillo, ligero y respetuoso con la privacidad de los usuarios.",
      follow:
        "Sigue la página de Facebook, el canal de YouTube o únete a Reddit para novedades y actualizaciones.",
    },
  },
  de: {
    htmlLang: "de",
    nav: {
      apps: "Apps",
      install: "Installation",
      contact: "Feedback",
      legal: "Rechtliches & Datenschutz",
      support: "Projekt unterstützen",
      menuOpen: "Navigationsmenü öffnen",
      menuClose: "Menü schließen",
      mobileMenuLabel: "Seitenmenü",
      mobileNavLabel: "Mobiles Menü",
      mainNavLabel: "Hauptnavigation",
      themeLight: "Zum hellen Design wechseln",
      themeDark: "Zum dunklen Design wechseln",
      langLabel: "Sprache",
    },
    hero: {
      badge: "Unabhängige Projekte • 100 % Kostenlos • Keine Werbung",
      title: "Praktische Alltagswerkzeuge aus Leidenschaft entwickelt.",
      tagline:
        "Unabhängige Apps für Android und Windows – nützlich, schlicht und transparent. Kostenlose Software ohne Werbung und mit Fokus auf Datenschutz.",
      leadBefore: "Lade die neuesten Versionen von",
      leadAfter: " direkt herunter, entdecke Funktionen und bleibe auf dem Laufenden.",
      ctaApps: "Apps entdecken",
      ctaInstall: "Installationsanleitung",
    },
    appsSection: {
      title: "Meine Anwendungen",
      subtitle: "Hobby-Projekte ohne Tracking und mit direkten Updates.",
      filterLabel: "Apps nach Plattform filtern",
      all: "Alle",
      android: "Android",
      windows: "Windows-PC",
      windowsComingSoon: "PC (Demnächst)",
      clickToZoom: "Zum Vergrößern auf einen Screenshot klicken",
      shotsSoon: "Screenshots folgen in Kürze",
      updatedLabel: "Aktualisiert",
      sizeLabel: "Größe",
      defaultDownload: "APK herunterladen",
      zoomTitle: "Zum Vergrößern klicken",
      closePreview: "Vorschau schließen",
      newBadgeTitle: "Neu (vor weniger als 10 Tagen veröffentlicht)",
      updateBadge: "Update",
    },
    install: {
      eyebrow: "Kurzanleitung",
      title: "APK- und EXE-Dateien installieren oder starten",
      subtitle:
        "Da diese Tools direkt verteilte Hobby-Projekte sind, verlangen Android und Windows beim ersten Start ggf. eine manuelle Bestätigung.",
      steps: [
        {
          title: "1. Installationsdatei herunterladen",
          desc: "Klicke auf 'APK herunterladen' für Android oder 'EXE herunterladen' / 'Installer herunterladen' für Windows.",
        },
        {
          title: "2. Start oder Installation freigeben",
          desc: "Öffne unter Android die APK und erlaube ggf. die Installation aus dieser Quelle. Unter Windows zeigt SmartScreen bei nicht signierten Dateien ggf. einen Hinweis ('Weitere Informationen' > 'Trotzdem ausführen').",
        },
        {
          title: "3. Abschließen und später aktualisieren",
          desc: "Bestätige unter Android 'Installieren'; unter Windows folge dem Assistenten oder starte das Programm im Infobereich.",
        },
      ],
    },
    contact: {
      eyebrow: "Fehlermeldungen & Tipps",
      title: "Fehler gefunden oder einen Vorschlag?",
      body1Before:
        "Schreibe mir direkt für Bugreports oder Ideen. Nenne in der E-Mail bitte ",
      appName: "App-Name",
      mid: ", ",
      version: "Version",
      end: " und ",
      device: "System/Gerät",
      body2Before: "Folge der ",
      body2Mid: "-Seite und abonniere den ",
      body2End: "-Kanal für neue Releases, Demos und Updates.",
      directEmail: "Direkte E-Mail:",
      sendReport: "Meldung senden",
      mailSubject: "Fehlermeldung / Vorschlag - FDC Sviluppo",
      copied: "Kopiert!",
      copyEmail: "E-Mail kopieren",
      facebook: "Facebook-Seite",
      youtube: "YouTube-Kanal",
      reddit: "Reddit-Community",
    },
    support: {
      eyebrow: "Projekt unterstützen",
      title: "War eine meiner Apps hilfreich?",
      bodyBefore: "Alle Apps auf ",
      bodyMid:
        " entstehen in meiner Freizeit, kostenlos und werbefrei. Für einen symbolischen Kaffee nutze ",
      bodyEnd: " oder ",
      kofi: "Auf Ko-fi unterstützen",
      paypal: "Mit PayPal spenden",
    },
    legal: {
      eyebrow: "Transparenz & Hinweise",
      title: "Rechtliches, Haftungsausschluss & Datenschutz",
      items: [
        {
          title: '1. Hobby-Verteilung "Wie besehen" (As-Is) & Haftungsausschluss',
          paragraphs: [
            'Alle Programme auf dieser Website sind kostenlose Hobby-Projekte ohne ausdrückliche oder stillschweigende Gewährleistung.',
            "Der Autor haftet nicht für direkte oder indirekte Schäden, Datenverlust, Fehlfunktionen oder verspätete Benachrichtigungen.",
          ],
        },
        {
          title: "2. Hinweise zu FDC Meteo Hub & Wetterdaten",
          paragraphs: [
            "FDC Meteo Hub bündelt öffentliche externe Wetterdaten (u. a. Open-Meteo und italienischer Katastrophenschutz).",
            "Prognosen dienen nur zur Orientierung und ersetzen keine amtlichen Warnungen.",
            "Keine Haftung für durch OS, Energiesparmodi oder Netzprobleme verzögerte Meldungen.",
          ],
        },
        {
          title: "3. Dokument-Datenschutz (FDC Scanner) & Cookies",
          paragraphs: [
            "Lokale Verarbeitung bei FDC Scanner: Erfassung, Offline-OCR und PDF-Erstellung bleiben auf dem Gerät.",
            "Website: Statische Seite ohne Profiling-Cookies oder Werbetracker.",
          ],
        },
        {
          title: "4. Lizenz & Hinweise zu FDC PDF Utility (GNU AGPL-3.0)",
          paragraphs: [
            "Kostenlos unter GNU AGPL-3.0. Quellcode: https://github.com/fdcsviluppo/FDC-PDF-Utility.",
            "Lokale Verarbeitung am PC; automatische Ergebnisse prüfen und Originale sichern.",
          ],
        },
        {
          title: "5. Hinweise zu FDC Awake",
          paragraphs: [
            "Läuft 100 % lokal. Unternehmensrichtlinien beachten und beim Verlassen mit Win + L sperren.",
          ],
        },
        {
          title: "6. Datenschutz & Sicherheit für FDC Wallet (Android)",
          paragraphs: [
            "Lokale Speicherung von Karten, Dokumenten, PIN und verschlüsselten Backups (.fdcw).",
            "6-stellige PIN und Backup-Passwörter sind nicht wiederherstellbar.",
          ],
        },
        {
          title: "7. Hinweise & Datenschutz für FDC Media Studio (Windows)",
          paragraphs: [
            'FDC Media Studio wird kostenlos „wie besehen“ (AS-IS) und ohne Gewährleistung bereitgestellt. Video-, Audio-, Bild- und Metadatenverarbeitung erfolgen lokal auf deinem PC ohne Uploads oder Konto.',
            "Das Programm erstellt stets neue Dateien und lässt Originale unberührt; prüfe die Ergebnisse und beachte Urheberrechte bzw. Nutzungsrechte an den Medien.",
          ],
        },
      ],
    },
    footer: {
      rights: "Unabhängiges Hobby-Projekt.",
      privacy: "Keine Profiling-Cookies • Keine Werbung",
      about:
        "FDC Sviluppo entstand aus der Leidenschaft für das Programmieren und dem Wunsch, wirklich nützliche Werkzeuge zu entwickeln. Alle Anwendungen werden in der Freizeit entwickelt, kostenlos und ohne Werbung bereitgestellt. Das Ziel ist es, einfache, schlanke und datenschutzfreundliche Software anzubieten.",
      follow:
        "Folge der Facebook-Seite, dem YouTube-Kanal oder Reddit für neue Releases und Updates.",
    },
  },
};

export const APP_TRANSLATIONS = {
  "fdc-media-studio": {
    en: {
      name: "FDC Media Studio for Windows",
      status: "Stable",
      updatedAt: "December 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Download Installer",
      shortDescription:
        "Free 100% local Windows video & audio suite: batch conversion, preset/target-MB compression, lossless trim & merge, video editing, graphical timeline editor, voice/music, audio cleanup, and extras.",
      features: [
        "Batch video/audio conversion (MP4, MKV, MOV, WEBM, MP3, FLAC, WAV...) with resolution & FPS options",
        "Compression presets (WhatsApp, YouTube, Shorts) or target MB, plus lossless trim and merge",
        "Video editing (rotate, crop 16:9/9:16/1:1/4:5/4:3, speed, stabilization) and graphical timeline editor",
        "Voice/music overlay, audio cleanup (noise reduction, silence removal, fades), GIFs, subtitles, watermark & metadata",
      ],
      screenshotAlts: [
        "FDC Media Studio 1.4.3: Convert tab with video/audio output formats and file preview",
        "FDC Media Studio 1.4.3: Voice / Music and Video Edit screens with aspect-ratio cropping",
        "FDC Media Studio 1.4.3: Audio (extraction, noise reduction, fades) and Extra (GIFs, subtitles, metadata) screens",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS software with no warranty. All processing runs locally on your PC with no uploads or accounts; originals are preserved by always saving new files.",
    },
    fr: {
      name: "FDC Media Studio pour Windows",
      status: "Stable",
      updatedAt: "Décembre 2026",
      platformLabel: "Windows (Installateur)",
      downloadLabel: "Télécharger l'installateur",
      shortDescription:
        "Suite vidéo et audio Windows 100 % locale : conversion par lot, compression, découpe/fusion, montage vidéo, éditeur graphique, voix/musique, nettoyage audio et outils extra.",
      features: [
        "Conversion vidéo/audio par lot (MP4, MKV, MOV, WEBM, MP3, FLAC, WAV...) avec choix résolution/FPS",
        "Compression avec profils ou taille cible en Mo, découpe rapide sans perte et fusion",
        "Édition vidéo (rotation, recadrage 16:9/9:16/1:1/4:5/4:3, stabilisation) et éditeur graphique",
        "Voix/musique, nettoyage audio (réduction du bruit, silences, fondus), GIF, sous-titres, filigrane et métadonnées",
      ],
      screenshotAlts: [
        "FDC Media Studio 1.4.3 : onglet Convertir avec formats de sortie et aperçu",
        "FDC Media Studio 1.4.3 : écrans Voix / Musique et Modification vidéo avec recadrage",
        "FDC Media Studio 1.4.3 : écrans Audio et Extra (GIF, sous-titres, métadonnées)",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Logiciel gratuit AS-IS, sans garantie. Traitement 100 % local sans envoi en ligne ni compte ; les originaux restent intacts.",
    },
    es: {
      name: "FDC Media Studio para Windows",
      status: "Estable",
      updatedAt: "Diciembre 2026",
      platformLabel: "Windows (Instalador)",
      downloadLabel: "Descargar instalador",
      shortDescription:
        "Suite gratuita de vídeo y audio para Windows 100 % local: conversión por lotes, compresión, corte/unión, edición de vídeo, editor gráfico, voz/música, limpieza de audio y extras.",
      features: [
        "Conversión por lotes (MP4, MKV, MOV, WEBM, MP3, FLAC, WAV...) con resolución y FPS",
        "Perfiles de compresión o tamaño en MB, corte rápido sin pérdida y unión",
        "Edición de vídeo (rotar, recortar 16:9/9:16/1:1/4:5/4:3, estabilización) y editor gráfico",
        "Voz/música, limpieza de audio (ruido, silencios, fundidos), GIF, subtítulos, marca de agua y metadatos",
      ],
      screenshotAlts: [
        "FDC Media Studio 1.4.3: pestaña Convertir con formatos y vista previa",
        "FDC Media Studio 1.4.3: pantallas Voz / Música y Editar vídeo con recorte",
        "FDC Media Studio 1.4.3: pantallas Audio y Extra (GIF, subtítulos, metadatos)",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Software gratuito AS-IS, sin garantías. Procesamiento 100 % local sin subidas ni cuentas; siempre genera archivos nuevos.",
    },
    de: {
      name: "FDC Media Studio für Windows",
      status: "Stabil",
      updatedAt: "Dezember 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Installer herunterladen",
      shortDescription:
        "Kostenlose 100 % lokale Windows-Suite für Video & Audio: Stapelkonvertierung, Komprimierung, Schneiden/Zusammenführen, Videobearbeitung, Grafik-Editor, Audio-Cleanup und Extras.",
      features: [
        "Stapelkonvertierung (MP4, MKV, MOV, WEBM, MP3, FLAC, WAV...) mit Auflösung & FPS",
        "Komprimierungsprofile oder Ziel-MB, verlustfreies Schneiden und Zusammenfügen",
        "Videobearbeitung (Drehen, Zuschneiden 16:9/9:16/1:1/4:5/4:3, Stabilisierung) & Timeline-Editor",
        "Stimme/Musik, Audio-Cleanup (Rauschminderung, Stille, Blenden), GIF, Untertitel, Wasserzeichen & Metadaten",
      ],
      screenshotAlts: [
        "FDC Media Studio 1.4.3: Tab Konvertieren mit Formaten und Vorschau",
        "FDC Media Studio 1.4.3: Ansichten Stimme / Musik und Video bearbeiten",
        "FDC Media Studio 1.4.3: Ansichten Audio und Extra (GIF, Untertitel, Metadaten)",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-Software ohne Gewährleistung. 100 % lokale Verarbeitung ohne Uploads oder Konto; Originale bleiben erhalten.",
    },
  },
  "fdc-wallet-android": {
    en: {
      name: "FDC Wallet for Android",
      status: "Available",
      updatedAt: "December 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "100% offline local wallet for loyalty cards and ID documents (ID card, driving licence, health card) with barcode scanning, OCR, PIN/biometrics, and .fdcw encrypted backups.",
      features: [
        "Loyalty cards with barcode scan, screenshot import, front/back photos, and sorting",
        "Document archive with OCR scan, custom expiry reminders, and front/back photos",
        "Local security with 6-digit PIN (non-recoverable), app lock, and biometrics",
        "Encrypted backups (.fdcw) with password and full data wipe option",
      ],
      screenshotAlts: [
        "FDC Wallet: main Cards screen with screenshot import and add card button",
        "FDC Wallet: New card screen with barcode scan, color selection, and front/back photos",
        "FDC Wallet: security settings, 30-day expiry reminders, and .fdcw encrypted backup",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS app, 100% local with no external servers. PINs and .fdcw backup passwords cannot be recovered.",
    },
    fr: {
      name: "FDC Wallet pour Android",
      status: "Disponible",
      updatedAt: "Décembre 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Portefeuille local 100 % hors ligne pour cartes de fidélité et documents d'identité avec scan OCR, code PIN/biométrie et sauvegardes chiffrées .fdcw.",
      features: [
        "Cartes de fidélité avec scan, import de captures, recto/verso et tri",
        "Archive de documents avec OCR, alertes d'expiration et recto/verso",
        "Sécurité locale avec PIN à 6 chiffres (irrécupérable) et biométrie",
        "Sauvegardes chiffrées (.fdcw) par mot de passe et suppression complète",
      ],
      screenshotAlts: [
        "FDC Wallet : écran principal Cartes avec import de capture et ajout de carte",
        "FDC Wallet : écran Nouvelle carte avec scan code-barres, couleur et photos recto/verso",
        "FDC Wallet : paramètres de sécurité, alertes d'expiration à 30 jours et sauvegarde .fdcw",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Application gratuite AS-IS, 100 % locale. Les codes PIN et mots de passe .fdcw ne sont pas récupérables.",
    },
    es: {
      name: "FDC Wallet para Android",
      status: "Disponible",
      updatedAt: "Diciembre 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Cartera local 100 % sin conexión para tarjetas de fidelidad y documentos con OCR, PIN/biometría y copias cifradas .fdcw.",
      features: [
        "Tarjetas de fidelidad con escaneo, capturas, anverso/reverso y orden",
        "Archivo de documentos con OCR, avisos de caducidad y fotos",
        "Seguridad local con PIN de 6 dígitos (no recuperable) y biometría",
        "Copias cifradas (.fdcw) con contraseña y borrado total",
      ],
      screenshotAlts: [
        "FDC Wallet: pantalla principal Tarjetas con importación de captura y añadir tarjeta",
        "FDC Wallet: pantalla Nueva tarjeta con escaneo de código de barras, color y fotos anverso/reverso",
        "FDC Wallet: ajustes de seguridad, avisos de caducidad a 30 días y copia cifrada .fdcw",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. App gratuita AS-IS, 100 % local. El PIN y las contraseñas .fdcw no se pueden recuperar.",
    },
    de: {
      name: "FDC Wallet für Android",
      status: "Verfügbar",
      updatedAt: "Dezember 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "100 % Offline-Wallet für Kundenkarten und Ausweise mit Barcode-Scan, OCR, PIN/Biometrie und verschlüsselten .fdcw-Backups.",
      features: [
        "Kundenkarten mit Scan, Screenshot-Import, Vorder-/Rückseite und Sortierung",
        "Dokumentenarchiv mit OCR, Ablaufwarnungen und Fotos",
        "Lokale Sicherheit mit 6-stelliger PIN (nicht wiederherstellbar) und Biometrie",
        "Verschlüsselte Backups (.fdcw) mit Passwort und vollständiger Löschung",
      ],
      screenshotAlts: [
        "FDC Wallet: Hauptbildschirm Karten mit Screenshot-Import und Karte hinzufügen",
        "FDC Wallet: Neue Karte mit Barcode-Scan, Farbauswahl und Vorder-/Rückseitenfotos",
        "FDC Wallet: Sicherheitseinstellungen, 30-Tage-Ablaufwarnungen und verschlüsseltes .fdcw-Backup",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-App, 100 % lokal. PIN und .fdcw-Passwörter sind nicht wiederherstellbar.",
    },
  },
"fdc-meteo-hub": {
    en: {
      name: "FDC Meteo Hub for Android",
      status: "Available",
      updatedAt: "January 2027",
      platformLabel: "Android (APK)",
      shortDescription:
        "Detailed weather forecasts with animated sky box, feels-like temperature, short-term rain chart (4h in 15-min steps), 7-day forecast, new animated widget, and Civil Protection alerts.",
      features: [
        "Animated weather scene (sun, moon, rain, snow, fog, lightning, wind) with sunrise/sunset colors",
        "Feels-like temperature, 4-hour rain chart (15-min steps), 1h/3h hourly trend, and 7-day list",
        "New animated widget with optional device-location tracking",
        "Sudden-change notifications with custom thresholds, morning summary, and Civil Protection alerts",
      ],
      screenshotAlts: [
        "FDC Meteo Hub: main screen with current temperature, quick summary, and thermal chart",
        "FDC Meteo Hub: live weather radar and themed tabs for weather, radar, lightning, and astronomy",
        "FDC Meteo Hub: upcoming days forecast, Civil Protection alert, and driving tips",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS app with no warranty. Weather and alert data come from public third-party sources (e.g. Open-Meteo, OpenWeather, Italian Civil Protection). Background location is read only if you enable the widget tracking option. Data do not replace official bulletins; the author is not responsible for missed or delayed notifications or widget updates.",
    },
    fr: {
      name: "FDC Meteo Hub pour Android",
      status: "Disponible",
      updatedAt: "Janvier 2027",
      platformLabel: "Android (APK)",
      shortDescription:
        "Prévisions météo détaillées avec encadré animé, température ressentie, pluie à court terme (4h par pas de 15 min), prévisions 7 jours, nouveau widget animé et alertes Protection civile.",
      features: [
        "Scène météo animée (soleil, lune, pluie, neige, brouillard, éclairs, vent) et couleurs aube/crépuscule",
        "Température ressentie, graphique pluie 4h (pas 15 min), tendance 1h/3h et liste 7 jours",
        "Nouveau widget animé avec option de suivi de la position",
        "Notifications de changements brusques, résumé matinal et alertes Protection civile",
      ],
      screenshotAlts: [
        "FDC Meteo Hub : écran principal avec température actuelle, synthèse rapide et graphique thermique",
        "FDC Meteo Hub : radar météo en direct et onglets météo, radar, foudre et astronomie",
        "FDC Meteo Hub : prévisions des prochains jours, alerte Protection civile et conseils de conduite",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Application gratuite AS-IS, sans garantie. Les données météo proviennent de sources publiques tierces (ex. Open-Meteo, OpenWeather, Protection civile italienne). La position en arrière-plan n'est lue que si l'option du widget est activée.",
    },
    es: {
      name: "FDC Meteo Hub para Android",
      status: "Disponible",
      updatedAt: "Enero 2027",
      platformLabel: "Android (APK)",
      shortDescription:
        "Pronósticos detallados con recuadro animado, sensación térmica, lluvia a corto plazo (4h en pasos de 15 min), previsión de 7 días, nuevo widget animado y avisos de Protección Civil.",
      features: [
        "Escena meteorológica animada (sol, luna, lluvia, nieve, niebla, rayos, viento) y colores de amanecer/atardecer",
        "Sensación térmica, gráfico de lluvia 4h (15 min), tendencia 1h/3h y lista de 7 días",
        "Nuevo widget animado con opción para seguir la ubicación del dispositivo",
        "Notificaciones de cambios bruscos con umbrales, resumen matinal y alertas de Protección Civil",
      ],
      screenshotAlts: [
        "FDC Meteo Hub: pantalla principal con temperatura actual, resumen rápido y gráfico térmico",
        "FDC Meteo Hub: radar meteorológico en vivo y pestañas de meteo, radar, rayos y astronomía",
        "FDC Meteo Hub: pronóstico de próximos días, aviso de Protección Civil y consejos de conducción",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. App gratuita AS-IS, sin garantías. Los datos meteorológicos proceden de fuentes públicas externas (p. ej. Open-Meteo, OpenWeather, Protección Civil italiana). La ubicación en segundo plano solo se lee si activas la opción del widget.",
    },
    de: {
      name: "FDC Meteo Hub für Android",
      status: "Verfügbar",
      updatedAt: "Januar 2027",
      platformLabel: "Android (APK)",
      shortDescription:
        "Detaillierte Wettervorhersagen mit animierter Szene, gefühlter Temperatur, Kurzfrist-Regen (4h in 15-Min.-Schritten), 7-Tage-Vorschau, neuem Widget und Zivilschutz-Warnungen.",
      features: [
        "Animierte Wetterszene (Sonne, Mond, Regen, Schnee, Nebel, Blitze, Wind) mit Morgen-/Abendrot",
        "Gefühlte Temperatur, 4h-Regengrafik (15 Min.), 1h/3h-Trend und 7-Tage-Übersicht",
        "Neues animiertes Widget mit optionaler Standortverfolgung",
        "Warnungen bei Wetterumschwung mit Schwellenwerten, Morgenzusammenfassung und Zivilschutz-Meldungen",
      ],
      screenshotAlts: [
        "FDC Meteo Hub: Hauptbildschirm mit aktueller Temperatur, Kurzübersicht und Temperaturgrafik",
        "FDC Meteo Hub: Live-Wetterradar und Themen-Tabs für Wetter, Radar, Blitze und Astronomie",
        "FDC Meteo Hub: Mehrtagesvorhersage, Zivilschutz-Warnung und Fahrtipps",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-App ohne Gewährleistung. Wetterdaten stammen aus öffentlichen Drittquellen (z. B. Open-Meteo, OpenWeather, Zivilschutz). Der Hintergrundstandort wird nur bei aktivierter Widget-Option gelesen.",
    },
  },
  "fdc-meteo-hub-windows": {
    en: {
      name: "FDC Meteo Hub for Windows",
      status: "Available",
      updatedAt: "December 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Download Installer",
      shortDescription:
        "Windows edition of FDC Meteo Hub with model agreement, hourly trends, thermal charts, Civil Protection alerts, live radar, and marine forecast.",
      features: [
        "Quick summary with model agreement, hourly trends, and 24h thermal charts",
        "Official Civil Protection alerts and road safety indicators",
        "Live precipitation/cloud radar map with dBZ scale",
        "Themed tabs (Weather, Radar, Lightning, Hail, Marine, Pollen, Astronomy) and favorites",
      ],
      screenshotAlts: [
        "FDC Meteo Hub for Windows: Weather tab with model agreement, hourly trend, alerts, road safety, and thermal charts",
        "FDC Meteo Hub for Windows: Radar tab with live precipitation and cloud map and dBZ scale",
        "FDC Meteo Hub for Windows: Marine tab with sea state, waves, wind, visibility, favorites, and themed tabs",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS app with no warranty. Weather, radar, and alert data come from public third-party sources (e.g. Open-Meteo, Italian Civil Protection, Windy) and do not replace official bulletins.",
    },
    fr: {
      name: "FDC Meteo Hub pour Windows",
      status: "Disponible",
      updatedAt: "Décembre 2026",
      platformLabel: "Windows (Installateur)",
      downloadLabel: "Télécharger l'installateur",
      shortDescription:
        "Version Windows avec accord des modèles, tendances horaires, graphiques thermiques, alertes, radar en direct et bulletin marin.",
      features: [
        "Synthèse avec accord des modèles, tendances et graphiques thermiques",
        "Alertes officielles et indicateurs de sécurité routière",
        "Radar précipitations/nuages en direct avec échelle dBZ",
        "Onglets thématiques (Météo, Radar, Marine, Astronomie) et favoris",
      ],
      screenshotAlts: [
        "FDC Meteo Hub pour Windows : onglet Météo avec accord des modèles, tendance horaire, alertes et graphiques",
        "FDC Meteo Hub pour Windows : onglet Radar avec carte des précipitations et nuages en direct et échelle dBZ",
        "FDC Meteo Hub pour Windows : onglet Marine avec état de la mer, vagues, vent, visibilité et favoris",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Application gratuite AS-IS, sans garantie. Les données météo, radar et d'alerte proviennent de sources publiques tierces (ex. Open-Meteo, Protection civile, Windy) et ne remplacent pas les bulletins officiels.",
    },
    es: {
      name: "FDC Meteo Hub para Windows",
      status: "Disponible",
      updatedAt: "Diciembre 2026",
      platformLabel: "Windows (Instalador)",
      downloadLabel: "Descargar instalador",
      shortDescription:
        "Versión para Windows con consenso de modelos, tendencia horaria, gráficos térmicos, alertas, radar en vivo y boletín marítimo.",
      features: [
        "Resumen con consenso de modelos, tendencia y gráficos térmicos",
        "Alertas oficiales e indicadores de seguridad vial",
        "Radar de lluvia/nubes en tiempo real con escala dBZ",
        "Pestañas temáticas y favoritos rápidos",
      ],
      screenshotAlts: [
        "FDC Meteo Hub para Windows: pestaña Meteo con consenso de modelos, tendencia horaria, alertas y gráficos",
        "FDC Meteo Hub para Windows: pestaña Radar con mapa de precipitaciones y nubes en vivo y escala dBZ",
        "FDC Meteo Hub para Windows: pestaña Náutica con estado del mar, olas, viento, visibilidad y favoritos",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. App gratuita AS-IS, sin garantías. Los datos meteorológicos, de radar y de avisos proceden de fuentes públicas externas (p. ej. Open-Meteo, Protección Civil, Windy) y no sustituyen los boletines oficiales.",
    },
    de: {
      name: "FDC Meteo Hub für Windows",
      status: "Verfügbar",
      updatedAt: "Dezember 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Installer herunterladen",
      shortDescription:
        "Windows-Version mit Modellübereinstimmung, Stundentrends, Temperaturgrafiken, Warnungen, Live-Radar und Seewetter.",
      features: [
        "Kurzübersicht mit Modellvergleich, Trends und 24h-Grafiken",
        "Offizielle Warnungen und Straßensicherheits-Indikatoren",
        "Live-Radar für Niederschlag und Wolken mit dBZ-Skala",
        "Themen-Tabs (Wetter, Radar, Marine, Astronomie) und Favoriten",
      ],
      screenshotAlts: [
        "FDC Meteo Hub für Windows: Wetter-Tab mit Modellvergleich, Stundentrend, Warnungen und Temperaturgrafiken",
        "FDC Meteo Hub für Windows: Radar-Tab mit Live-Niederschlags- und Wolkenkarte sowie dBZ-Skala",
        "FDC Meteo Hub für Windows: Marine-Tab mit Seegang, Wellen, Wind, Sichtweite und Favoriten",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-App ohne Gewährleistung. Wetter-, Radar- und Warndaten stammen aus öffentlichen Drittquellen (z. B. Open-Meteo, Zivilschutz, Windy) und ersetzen keine amtlichen Bulletins.",
    },
  },
  "fdc-scanner": {
    en: {
      name: "FDC Scanner for Android",
      status: "Available",
      updatedAt: "December 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Portable document scanner: capture, auto-crop edges, run offline OCR, and export multi-page PDFs or high-quality images.",
      features: [
        "Automatic edge detection and perspective correction",
        "Multi-page PDF creation and JPG/PNG export",
        "Built-in offline OCR with no internet required",
        "100% local: no documents are ever uploaded",
      ],
      screenshotAlts: [
        "FDC Scanner: document capture screen with file import, OCR, and page preview",
        "FDC Scanner: PDF editing tools to merge, extract pages, rotate, or compress",
        "FDC Scanner: local archive of saved PDFs with search, preview, and sharing",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS app with no warranty. All image processing, OCR, and PDF generation run exclusively locally on your device. No files are collected or transmitted.",
    },
    fr: {
      name: "FDC Scanner pour Android",
      status: "Disponible",
      updatedAt: "Décembre 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Scanner mobile : capture, recadrage auto, OCR hors ligne et export PDF multi-pages ou images.",
      features: [
        "Détection automatique des bords et correction de perspective",
        "Création de PDF multi-pages et export JPG/PNG",
        "OCR hors ligne intégré sans connexion",
        "100 % local : aucun document envoyé vers des serveurs",
      ],
      screenshotAlts: [
        "FDC Scanner : écran de capture de documents avec import, OCR et aperçu",
        "FDC Scanner : outils d'édition PDF pour fusionner, extraire, pivoter ou compresser",
        "FDC Scanner : archive locale des PDF enregistrés avec recherche, aperçu et partage",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Application gratuite AS-IS, sans garantie. Tout le traitement d'image, l'OCR et la génération PDF s'effectuent localement sur votre appareil.",
    },
    es: {
      name: "FDC Scanner para Android",
      status: "Disponible",
      updatedAt: "Diciembre 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Escáner portátil: captura, recorte automático, OCR sin conexión y exportación a PDF multipágina o imágenes.",
      features: [
        "Detección automática de bordes y corrección de perspectiva",
        "PDF multipágina y exportación JPG/PNG",
        "OCR local integrado sin internet",
        "100 % local: ningún documento sale del dispositivo",
      ],
      screenshotAlts: [
        "FDC Scanner: pantalla de captura de documentos con importación, OCR y vista previa",
        "FDC Scanner: herramientas de edición PDF para unir, extraer páginas, rotar o comprimir",
        "FDC Scanner: archivo local de PDF guardados con búsqueda, vista previa y uso compartido",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. App gratuita AS-IS, sin garantías. Todo el procesamiento de imágenes, OCR y generación de PDF se realiza localmente en tu dispositivo.",
    },
    de: {
      name: "FDC Scanner für Android",
      status: "Verfügbar",
      updatedAt: "Dezember 2026",
      platformLabel: "Android (APK)",
      shortDescription:
        "Mobiler Scanner: Erfassen, automatisches Zuschneiden, Offline-OCR und Export als PDF oder Bild.",
      features: [
        "Automatische Kantenerkennung und Perspektivkorrektur",
        "Mehrseitige PDFs und JPG/PNG-Export",
        "Integrierte Offline-OCR ohne Internet",
        "100 % lokal: keine Uploads auf externe Server",
      ],
      screenshotAlts: [
        "FDC Scanner: Erfassungsbildschirm mit Dateiimport, OCR und Seitenvorschau",
        "FDC Scanner: PDF-Werkzeuge zum Zusammenführen, Extrahieren, Drehen oder Komprimieren",
        "FDC Scanner: lokales Archiv gespeicherter PDFs mit Suche, Vorschau und Teilen",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-App ohne Gewährleistung. Alle Bildverarbeitungs-, OCR- und PDF-Vorgänge erfolgen ausschließlich lokal auf deinem Gerät.",
    },
  },
  "fdc-awake": {
    en: {
      name: "FDC Awake for Windows",
      status: "Available",
      updatedAt: "November 2026",
      platformLabel: "Windows (.exe)",
      downloadLabel: "Download EXE",
      shortDescription:
        "Lightweight system-tray utility that keeps your PC and display awake during presentations, meetings, reading, or downloads.",
      features: [
        "System-tray placement with no cluttered windows",
        "Quick toggle between Active and Paused states",
        "Built-in Info & Privacy dialog with Win + L lock reminder",
        "100% local execution with no telemetry",
      ],
      screenshotAlts: [
        "FDC Awake: active state in the Windows system tray",
        "FDC Awake: paused state in the Windows system tray",
        "FDC Awake: Info and Privacy window",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS utility with no warranty. If used on a corporate PC, follow internal IT policies; use Win + L to lock your screen when stepping away.",
    },
    fr: {
      name: "FDC Awake pour Windows",
      status: "Disponible",
      updatedAt: "Novembre 2026",
      platformLabel: "Windows (.exe)",
      downloadLabel: "Télécharger EXE",
      shortDescription:
        "Utilitaire discret dans la barre système pour garder le PC et l'écran actifs lors de présentations ou téléchargements.",
      features: [
        "Intégration dans la barre système sans fenêtre intrusive",
        "Bascule rapide Actif / En pause",
        "Fenêtre Infos & Confidentialité avec rappel Win + L",
        "100 % local sans collecte de données",
      ],
      screenshotAlts: [
        "FDC Awake : état actif dans la barre système Windows",
        "FDC Awake : état en pause dans la barre système Windows",
        "FDC Awake : fenêtre Infos et Confidentialité",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Utilitaire gratuit AS-IS, sans garantie. Sur un PC professionnel, respectez les politiques internes et verrouillez avec Win + L en cas d'absence.",
    },
    es: {
      name: "FDC Awake para Windows",
      status: "Disponible",
      updatedAt: "Noviembre 2026",
      platformLabel: "Windows (.exe)",
      downloadLabel: "Descargar EXE",
      shortDescription:
        "Utilidad discreta en la bandeja del sistema para mantener el PC y la pantalla activos en presentaciones o descargas.",
      features: [
        "En la bandeja del sistema sin ventanas molestas",
        "Cambio rápido entre Activo y En pausa",
        "Ventana Info y Privacidad con recordatorio Win + L",
        "100 % local sin telemetría",
      ],
      screenshotAlts: [
        "FDC Awake: estado activo en la bandeja del sistema de Windows",
        "FDC Awake: estado en pausa en la bandeja del sistema de Windows",
        "FDC Awake: ventana de Info y Privacidad",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Utilidad gratuita AS-IS, sin garantías. En equipos de empresa, respeta las políticas internas y bloquea con Win + L al ausentarte.",
    },
    de: {
      name: "FDC Awake für Windows",
      status: "Verfügbar",
      updatedAt: "November 2026",
      platformLabel: "Windows (.exe)",
      downloadLabel: "EXE herunterladen",
      shortDescription:
        "Schlankes Tray-Tool, das PC und Display bei Präsentationen, Meetings, Lesen oder Downloads wach hält.",
      features: [
        "Direkt im Infobereich ohne störende Fenster",
        "Schneller Wechsel zwischen Aktiv und Pausiert",
        "Info- & Datenschutz-Dialog mit Win + L-Hinweis",
        "100 % lokal ohne Datenerfassung",
      ],
      screenshotAlts: [
        "FDC Awake: aktiver Zustand im Windows-Infobereich",
        "FDC Awake: pausierter Zustand im Windows-Infobereich",
        "FDC Awake: Info- und Datenschutzfenster",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenloses AS-IS-Tool ohne Gewährleistung. Auf Firmen-PCs interne Richtlinien beachten und beim Verlassen mit Win + L sperren.",
    },
  },
  "fdc-pdf-utility": {
    en: {
      name: "FDC PDF Utility for Windows",
      status: "Available",
      updatedAt: "December 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Download Installer",
      shortDescription:
        "Free local Windows PDF suite: merge, split, compress, Word/image conversion, password protection/unlock, OCR, page numbering, and offline translation (IT/EN/FR/ES/RU).",
      features: [
        "Merge, split, compress, and convert PDFs to/from Word or images",
        "Password protect/unlock, page numbering, and offline OCR",
        "Offline translator for Italian, English, French, Spanish, and Russian",
        "Light, dark, and high-contrast themes • GNU AGPL-3.0 license",
      ],
      screenshotAlts: [
        "FDC PDF Utility v2.1: main screen with work tabs and document preview",
        "FDC PDF Utility v2.1: split/pages, compression, and PDF/image conversion tools",
        "FDC PDF Utility v2.1: password protect/unlock, OCR, page numbering, and translator",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Free AS-IS software under GNU AGPL-3.0 (source: https://github.com/fdcsviluppo/FDC-PDF-Utility). Files are processed locally; only the translator downloads language models on first use. Verify automated outputs and keep backups of originals.",
    },
    fr: {
      name: "FDC PDF Utility pour Windows",
      status: "Disponible",
      updatedAt: "Décembre 2026",
      platformLabel: "Windows (Installateur)",
      downloadLabel: "Télécharger l'installateur",
      shortDescription:
        "Suite PDF locale gratuite pour Windows : fusion, division, compression, conversion Word/images, mot de passe, OCR et traduction hors ligne (IT/EN/FR/ES/RU).",
      features: [
        "Fusion, division, compression et conversion Word/images",
        "Protection/déverrouillage, numérotation et OCR hors ligne",
        "Traducteur hors ligne IT/EN/FR/ES/RU",
        "Thèmes clair, sombre et contraste élevé • Licence GNU AGPL-3.0",
      ],
      screenshotAlts: [
        "FDC PDF Utility v2.1 : écran principal avec onglets de travail et aperçu du document",
        "FDC PDF Utility v2.1 : outils de division/pages, compression et conversion PDF/images",
        "FDC PDF Utility v2.1 : protection/déverrouillage, OCR, numérotation et traducteur",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Logiciel gratuit AS-IS sous licence GNU AGPL-3.0 (source : https://github.com/fdcsviluppo/FDC-PDF-Utility). Traitement local sur PC ; vérifiez les résultats automatiques et conservez vos originaux.",
    },
    es: {
      name: "FDC PDF Utility para Windows",
      status: "Disponible",
      updatedAt: "Diciembre 2026",
      platformLabel: "Windows (Instalador)",
      downloadLabel: "Descargar instalador",
      shortDescription:
        "Suite PDF local gratuita para Windows: unir, dividir, comprimir, convertir Word/imágenes, contraseña, OCR y traducción sin conexión (IT/EN/FR/ES/RU).",
      features: [
        "Unir, dividir, comprimir y convertir Word/imágenes",
        "Proteger/desbloquear, numeración y OCR sin conexión",
        "Traductor sin conexión IT/EN/FR/ES/RU",
        "Temas claro, oscuro y alto contraste • Licencia GNU AGPL-3.0",
      ],
      screenshotAlts: [
        "FDC PDF Utility v2.1: pantalla principal con pestañas y vista previa del documento",
        "FDC PDF Utility v2.1: división/páginas, compresión y conversión PDF/imágenes",
        "FDC PDF Utility v2.1: protección/desbloqueo, OCR, numeración y traductor",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Programa gratuito AS-IS bajo licencia GNU AGPL-3.0 (código: https://github.com/fdcsviluppo/FDC-PDF-Utility). Procesamiento local en PC; verifica siempre los resultados automáticos y guarda los originales.",
    },
    de: {
      name: "FDC PDF Utility für Windows",
      status: "Verfügbar",
      updatedAt: "Dezember 2026",
      platformLabel: "Windows (Installer)",
      downloadLabel: "Installer herunterladen",
      shortDescription:
        "Kostenlose lokale Windows-PDF-Suite: Zusammenführen, Teilen, Komprimieren, Word/Bild-Konvertierung, Passwort, OCR und Offline-Übersetzung (IT/EN/FR/ES/RU).",
      features: [
        "Zusammenführen, Teilen, Komprimieren und Word/Bild-Konvertierung",
        "Passwortschutz/-entfernung, Seitenzahlen und Offline-OCR",
        "Offline-Übersetzer für IT/EN/FR/ES/RU",
        "Helle, dunkle und Kontrast-Themes • GNU AGPL-3.0",
      ],
      screenshotAlts: [
        "FDC PDF Utility v2.1: Hauptbildschirm mit Arbeits-Tabs und Dokumentvorschau",
        "FDC PDF Utility v2.1: Teilen/Seiten, Komprimierung und PDF/Bild-Konvertierung",
        "FDC PDF Utility v2.1: Passwortschutz/-entfernung, OCR, Seitenzahlen und Übersetzer",
      ],
      legalNote:
        "© 2026 FDC Sviluppo. Kostenlose AS-IS-Software unter GNU AGPL-3.0 (Quellcode: https://github.com/fdcsviluppo/FDC-PDF-Utility). Dateien werden lokal verarbeitet; nur der Übersetzer lädt Sprachmodelle beim ersten Gebrauch herunter.",
    },
  },
};
