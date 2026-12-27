import React, { useState } from "react";
import {
  Smartphone,
  Monitor,
  Download,
  ShieldCheck,
  Coffee,
  CheckCircle2,
  HelpCircle,
  Scale,
  Sparkles,
  ExternalLink,
  AlertTriangle,
  FileText,
  CloudSun,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  X,
  Menu,
  Sun,
  Moon,
  Mail,
  MessageSquarePlus,
  Copy,
  Check,
  Share2,
  PlayCircle,
} from "lucide-react";
import { SITE_CONFIG, APPS_CATALOG } from "./data/apps";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hasWindowsApps = APPS_CATALOG.some((app) => app.category === "windows");

  const filteredApps =
    selectedCategory === "all"
      ? APPS_CATALOG
      : APPS_CATALOG.filter((app) => app.category === selectedCategory);

  const handleCopyEmail = async () => {
    if (!SITE_CONFIG.contactEmail) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const navLinks = [
    { href: "#applicazioni", label: "Applicazioni" },
    { href: "#come-installare", label: "Come installare" },
    { href: "#contatti", label: "Segnalazioni" },
    { href: "#note-legali", label: "Note Legali & Privacy" },
  ];

  const installSteps = [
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
  ];

  const getFallbackIcon = (app) => {
    if (app.category === "windows" || app.id.includes("awake")) {
      return <Monitor className={`w-7 h-7 ${darkMode ? "text-sky-400" : "text-sky-700"}`} />;
    }
    if (app.id.includes("meteo")) {
      return <CloudSun className={`w-7 h-7 ${darkMode ? "text-sky-400" : "text-sky-700"}`} />;
    }
    if (app.id.includes("scanner")) {
      return <FileText className={`w-7 h-7 ${darkMode ? "text-emerald-400" : "text-emerald-700"}`} />;
    }
    return <Smartphone className={`w-7 h-7 ${darkMode ? "text-indigo-400" : "text-indigo-700"}`} />;
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors ${
        darkMode
          ? "bg-slate-950 text-slate-100 selection:bg-sky-500/30"
          : "bg-slate-50 text-slate-900 selection:bg-sky-200"
      }`}
    >
      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md ${
          darkMode
            ? "border-slate-800 bg-slate-950/90"
            : "border-slate-200 bg-white/95"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <img
              src="./logo-fdc.jpg"
              alt={`Logo di ${SITE_CONFIG.brandName}`}
              className="h-12 sm:h-16 w-auto max-w-[260px] rounded-xl object-contain shrink-0 brightness-75 contrast-110"
            />
          </a>

          <nav aria-label="Navigazione principale" className="hidden md:flex items-center gap-6 text-[17px] font-medium">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={darkMode ? "text-slate-200 hover:text-sky-400" : "text-slate-700 hover:text-sky-700"}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? "Passa al tema chiaro" : "Passa al tema scuro"}
              title={darkMode ? "Passa al tema chiaro" : "Passa al tema scuro"}
              className={`p-2 rounded-xl border transition ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#supporta-progetto"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-semibold transition ${
                darkMode
                  ? "bg-amber-500/15 text-amber-200 border-amber-500/35 hover:bg-amber-500/25"
                  : "bg-amber-100 text-amber-950 border-amber-300 hover:bg-amber-200"
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>Supporta il progetto</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Apri menu di navigazione"
              title="Menu"
              className={`md:hidden p-2 rounded-xl border transition ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-100 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* SIDEBAR A SCOMPARSA SOLO SMARTPHONE (< 768px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu laterale"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-50 md:hidden bg-black/70 backdrop-blur-xs flex justify-end"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className={`w-72 max-w-[85vw] h-full border-l p-5 flex flex-col justify-between shadow-2xl ${
              darkMode
                ? "bg-slate-950 border-slate-800 text-slate-100"
                : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/40">
                <span className="font-bold text-base">{SITE_CONFIG.brandName}</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Chiudi menu"
                  className={`p-2 rounded-xl border ${
                    darkMode
                      ? "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                      : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label="Menu mobile" className="mt-4 flex flex-col gap-1.5">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                      darkMode
                        ? "text-slate-200 hover:bg-slate-900 hover:text-sky-400"
                        : "text-slate-700 hover:bg-slate-100 hover:text-sky-700"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-800/40">
              <a
                href="#supporta-progetto"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition ${
                  darkMode
                    ? "bg-amber-500/15 text-amber-200 border-amber-500/35 hover:bg-amber-500/25"
                    : "bg-amber-100 text-amber-950 border-amber-300 hover:bg-amber-200"
                }`}
              >
                <Coffee className="w-4 h-4" />
                <span>Supporta il progetto</span>
              </a>
            </div>
          </aside>
        </div>
      )}

      <main id="contenuto-principale">
        {/* HERO SECTION */}
        <section
          className={`relative overflow-hidden border-b ${
            darkMode ? "border-slate-800" : "border-slate-200 bg-white"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium mb-6 ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-sky-300"
                  : "bg-sky-50 border-sky-200 text-sky-900"
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-lg">Progetti indipendenti • 100% Gratuiti • Zero Pubblicità</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Strumenti pratici per il quotidiano, creati per passione.
            </h1>

            <p
              className={`mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {SITE_CONFIG.tagline} Scarica direttamente le ultime versioni di{" "}
              <strong>FDC Wallet</strong>, <strong>FDC Meteo Hub</strong>,{" "}
              <strong>FDC Scanner</strong>, <strong>FDC Awake</strong> e{" "}
              <strong>FDC PDF Utility</strong>, scopri le funzionalità e resta aggiornato sulle nuove
              uscite.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#applicazioni"
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition shadow-sm"
              >
                Esplora le App
              </a>
              <a
                href="#come-installare"
                className={`px-6 py-3 rounded-xl border font-semibold transition ${
                  darkMode
                    ? "bg-slate-900 hover:bg-slate-800 text-slate-100 border-slate-700"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300"
                }`}
              >
                Guida all&apos;installazione
              </a>
            </div>
          </div>
        </section>

        {/* SEZIONE APPLICAZIONI */}
        <section id="applicazioni" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Le mie Applicazioni</h2>
              <p className={`mt-1 text-sm sm:text-base ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                Sviluppate a titolo amatoriale, senza tracciamento e con aggiornamenti diretti.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtra applicazioni per piattaforma"
              className={`inline-flex p-1 rounded-xl border self-start ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-300"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  selectedCategory === "all"
                    ? darkMode
                      ? "bg-sky-600 text-white"
                      : "bg-slate-900 text-white"
                    : darkMode
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                Tutte ({APPS_CATALOG.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("android")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  selectedCategory === "android"
                    ? darkMode
                      ? "bg-sky-600 text-white"
                      : "bg-slate-900 text-white"
                    : darkMode
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                <Smartphone className="w-4 h-4" />
                Android
              </button>
              {hasWindowsApps ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("windows")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                    selectedCategory === "windows"
                      ? darkMode
                        ? "bg-sky-600 text-white"
                        : "bg-slate-900 text-white"
                      : darkMode
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  PC Windows
                </button>
              ) : (
                <span
                  aria-disabled="true"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  PC (In arrivo)
                </span>
              )}
            </div>
          </div>

          {/* GRIGLIA SCHEDE APP (3 COLONNE SU DESKTOP LARGO) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredApps.map((app) => {
              const isWindowsApp = app.category === "windows";
              return (
                <article
                  key={app.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between transition ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 hover:border-slate-700"
                      : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-2xl border overflow-hidden flex items-center justify-center shrink-0 ${
                            darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-100 border-slate-200"
                          }`}
                        >
                          {app.iconUrl ? (
                            <img
                              src={app.iconUrl}
                              alt={app.iconAlt || `Icona di ${app.name}`}
                              onClick={() =>
                                setLightboxImage({
                                  src: app.iconUrl,
                                  alt: app.iconAlt || `Icona di ${app.name}`,
                                  isWide: false,
                                })
                              }
                              className={`w-full h-full cursor-pointer hover:scale-105 transition duration-200 ${
                                isWindowsApp ? "object-contain p-1" : "object-cover"
                              }`}
                            />
                          ) : (
                            getFallbackIcon(app)
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold leading-snug">{app.name}</h3>
                          <div
                            className={`flex flex-wrap items-center gap-1.5 mt-1 text-xs ${
                              darkMode ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            <span
                              className={`px-2 py-0.5 rounded-md border font-semibold ${
                                darkMode
                                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                  : "bg-emerald-100 text-emerald-900 border-emerald-300"
                              }`}
                            >
                              {app.status}
                            </span>
                            <span>v{app.version}</span>
                            <span>•</span>
                            <span>{app.platformLabel}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p
                      className={`mt-3.5 text-sm leading-relaxed ${
                        darkMode ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      {app.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {app.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2 text-xs sm:text-sm leading-snug ${
                            darkMode ? "text-slate-200" : "text-slate-800"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              darkMode ? "text-sky-400" : "text-sky-700"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* ANTEPRIMA SCREENSHOT */}
                    {app.screenshots && app.screenshots.length > 0 ? (
                      <div className="mt-4">
                        <div className="grid grid-cols-3 gap-2">
                          {app.screenshots.map((shot, idx) => {
                            const src = typeof shot === "string" ? shot : shot.src;
                            const alt =
                              typeof shot === "string"
                                ? `${app.name} - Schermata ${idx + 1}`
                                : shot.alt;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setLightboxImage({
                                    src,
                                    alt,
                                    isWide: isWindowsApp,
                                  })
                                }
                                className={`group relative rounded-xl border overflow-hidden ${
                                  isWindowsApp ? "aspect-[4/3] p-1" : "aspect-[9/19]"
                                } ${
                                  darkMode
                                    ? "border-slate-700 bg-slate-950"
                                    : "border-slate-300 bg-slate-100"
                                }`}
                                title="Clicca per ingrandire"
                              >
                                <img
                                  src={src}
                                  alt={alt}
                                  className={`w-full h-full group-hover:scale-[1.03] transition duration-200 ${
                                    isWindowsApp ? "object-contain" : "object-cover object-top"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <p
                          className={`mt-1.5 text-[11px] text-center ${
                            darkMode ? "text-slate-300" : "text-slate-600"
                          }`}
                        >
                          Clicca su una schermata per ingrandirla
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`mt-4 rounded-xl border border-dashed p-3 flex items-center gap-2.5 text-xs ${
                          darkMode
                            ? "border-slate-700 bg-slate-950/50 text-slate-300"
                            : "border-slate-300 bg-slate-50 text-slate-600"
                        }`}
                      >
                        <ImageIcon className="w-4 h-4 shrink-0" />
                        <span>Anteprime schermate disponibili a breve</span>
                      </div>
                    )}

                    {app.legalNote && (
                      <p
                        className={`mt-3.5 text-xs border rounded-xl p-3 leading-relaxed ${
                          darkMode
                            ? "text-slate-300 bg-slate-950/70 border-slate-800"
                            : "text-slate-700 bg-slate-50 border-slate-200"
                        }`}
                      >
                        {app.legalNote}
                      </p>
                    )}
                  </div>

                  <div
                    className={`mt-5 pt-3.5 border-t flex items-center justify-between gap-2.5 ${
                      darkMode ? "border-slate-800" : "border-slate-200"
                    }`}
                  >
                    <div className={`text-xs ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                      <div>Aggiornata: {app.updatedAt}</div>
                      <div>Dimensione: {app.size}</div>
                    </div>

                    <a
                      href={app.downloadUrl}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs sm:text-sm transition shadow-xs shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>{app.downloadLabel || "Scarica APK"}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* GUIDA INSTALLAZIONE */}
        <section
          id="come-installare"
          className={`border-t ${
            darkMode ? "border-slate-800 bg-slate-900/40" : "border-slate-200 bg-slate-100/80"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div
              className={`flex items-center gap-2 text-sm font-semibold mb-2 ${
                darkMode ? "text-sky-400" : "text-sky-800"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Guida rapida</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Come installare o avviare APK e file EXE
            </h2>
            <p
              className={`mt-1.5 text-sm sm:text-base max-w-2xl leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Poiché questi strumenti sono progetti hobbistici distribuiti direttamente, Android e
              Windows possono richiedere una semplice conferma manuale la prima volta.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {installSteps.map((step, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border p-5 ${
                    darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <h3 className="font-bold text-base">{step.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEGNALAZIONI, CONSIGLI E CONTATTI */}
        <section
          id="contatti"
          className={`border-t ${
            darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div
              className={`rounded-2xl border p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
                darkMode
                  ? "bg-slate-900 border-slate-800"
                  : "bg-slate-50 border-slate-200 shadow-xs"
              }`}
            >
              <div className="max-w-2xl">
                <div
                  className={`inline-flex items-center gap-2 text-sm font-semibold mb-1.5 ${
                    darkMode ? "text-sky-400" : "text-sky-800"
                  }`}
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Segnalazioni e consigli</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Hai trovato un bug o hai un suggerimento?
                </h2>
                <p
                  className={`mt-2 text-sm sm:text-base leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Scrivimi direttamente per segnalare malfunzionamenti, proporre nuove funzionalità o
                  condividere idee per migliorare le app. Per aiutarmi a risolvere più in fretta,
                  indica nell&apos;email il <strong>nome dell&apos;app</strong>, la{" "}
                  <strong>versione</strong> e il <strong>sistema/dispositivo</strong>.
                </p>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Seguimi sulla pagina <strong>Facebook</strong> e iscriviti al canale{" "}
                  <strong>YouTube</strong> per non perdere le nuove uscite, i video dimostrativi e
                  gli aggiornamenti dei programmi.
                </p>
                {SITE_CONFIG.contactEmail && (
                  <p
                    className={`mt-3 text-xs sm:text-sm font-medium ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Indirizzo diretto:{" "}
                    <span className="font-mono font-semibold">{SITE_CONFIG.contactEmail}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 shrink-0 w-full sm:w-[400px]">
                {SITE_CONFIG.contactEmail && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`mailto:${encodeURIComponent(
                        SITE_CONFIG.contactEmail
                      )}?subject=${encodeURIComponent("Segnalazione / Consiglio - FDC Sviluppo")}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition shadow-xs"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>Invia segnalazione</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition ${
                        darkMode
                          ? "bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-700"
                          : "bg-white hover:bg-slate-100 text-slate-900 border-slate-300"
                      }`}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                          <span>Copiata!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" />
                          <span>Copia email</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SITE_CONFIG.facebookUrl && (
                    <a
                      href={SITE_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm transition ${
                        darkMode
                          ? "bg-slate-800/80 hover:bg-slate-800 text-sky-300 border-sky-500/35"
                          : "bg-white hover:bg-sky-50 text-sky-900 border-sky-300"
                      }`}
                    >
                      <Share2 className="w-4 h-4 shrink-0" />
                      <span>Pagina Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    </a>
                  )}

                  {SITE_CONFIG.youtubeUrl && (
                    <a
                      href={SITE_CONFIG.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm transition ${
                        darkMode
                          ? "bg-slate-800/80 hover:bg-slate-800 text-rose-300 border-rose-500/35"
                          : "bg-white hover:bg-rose-50 text-rose-900 border-rose-300"
                      }`}
                    >
                      <PlayCircle className="w-4 h-4 shrink-0" />
                      <span>Canale YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOX SOSTEGNO / DONAZIONE VOLONTARIA */}
        <section id="supporta-progetto" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div
            className={`rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
              darkMode
                ? "bg-gradient-to-r from-amber-500/10 via-slate-900 to-sky-500/10 border-amber-500/30"
                : "bg-amber-50/90 border-amber-200"
            }`}
          >
            <div className="max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 font-semibold text-sm mb-1.5 ${
                  darkMode ? "text-amber-300" : "text-amber-900"
                }`}
              >
                <Coffee className="w-4 h-4" />
                <span>Supporta il progetto</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Ti è tornata utile una delle mie app?
              </h2>
              <p
                className={`mt-2 text-sm sm:text-base leading-relaxed ${
                  darkMode ? "text-slate-200" : "text-slate-800"
                }`}
              >
                Tutte le applicazioni su <strong>{SITE_CONFIG.brandName}</strong> sono sviluppate nel
                tempo libero, completamente gratuite e prive di pubblicità. Se vuoi offrire un
                caffè simbolico per sostenere lo sviluppo di nuove funzioni, puoi farlo su{" "}
                <strong>Ko-fi</strong> oppure tramite <strong>PayPal.me</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {SITE_CONFIG.kofiUrl && (
                <a
                  href={SITE_CONFIG.kofiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition shadow-xs"
                >
                  <Coffee className="w-4 h-4" />
                  <span>Supporta su Ko-fi</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {SITE_CONFIG.donateUrl && (
                <a
                  href={SITE_CONFIG.donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-xs"
                >
                  <Coffee className="w-4 h-4" />
                  <span>Dona con PayPal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* NOTE LEGALI, DISCLAIMER & PRIVACY */}
        <section
          id="note-legali"
          className={`border-t ${
            darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div
              className={`flex items-center gap-2 text-sm font-semibold mb-2 ${
                darkMode ? "text-sky-400" : "text-sky-800"
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Trasparenza e tutele</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">Note Legali, Disclaimer e Privacy</h2>

            <div className="mt-6 space-y-3">
              {/* 1. AS-IS */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 0}
                  onClick={() => setOpenFaq(openFaq === 0 ? -1 : 0)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <AlertTriangle
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-amber-400" : "text-amber-700"
                      }`}
                    />
                    <span>
                      1. Distribuzione amatoriale &quot;Così com&apos;è&quot; (As-Is) ed esclusione di responsabilità
                    </span>
                  </span>
                  {openFaq === 0 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 0 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      Tutti i software e le applicazioni presenti su questo sito sono progetti
                      amatoriali sviluppati a titolo personale e hobbistico, distribuiti
                      gratuitamente <strong>&quot;così come sono&quot; (AS-IS)</strong>, senza alcuna
                      garanzia esplicita o implicita di continuità del servizio, assenza di bug o
                      idoneità a scopi specifici.
                    </p>
                    <p>
                      L&apos;autore non potrà in alcun caso essere ritenuto responsabile per eventuali
                      danni diretti o indiretti, perdite di dati, malfunzionamenti del programma,
                      notifiche mancate o ritardate o decisioni assunte dall&apos;utente sulla base
                      delle informazioni o degli strumenti forniti.
                    </p>
                  </div>
                )}
              </div>

              {/* 2. FDC Meteo Hub */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 1}
                  onClick={() => setOpenFaq(openFaq === 1 ? -1 : 1)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <CloudSun
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-sky-400" : "text-sky-700"
                      }`}
                    />
                    <span>2. Avvertenze specifiche per FDC Meteo Hub e dati meteorologici</span>
                  </span>
                  {openFaq === 1 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 1 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      <strong>FDC Meteo Hub</strong> aggrega e visualizza dati provenienti da servizi
                      e modelli meteorologici esterni pubblici (tra cui Open-Meteo e i flussi
                      informativi del Dipartimento della Protezione Civile) sui quali l&apos;autore non
                      esercita alcun controllo.
                    </p>
                    <p>
                      Le previsioni, i modelli e gli indicatori di criticità hanno valore
                      esclusivamente consultivo e <strong>non sostituiscono in alcun modo i bollettini
                      ufficiali</strong> emanati dalle autorità competenti (Protezione Civile,
                      Aeronautica Militare, ARPA regionali). Non utilizzare l&apos;app per pianificare
                      attività critiche per la sicurezza personale, la navigazione o la protezione di
                      beni.
                    </p>
                    <p>
                      L&apos;autore non risponde in alcun modo di notifiche mancate, ritardate o
                      soppresse da impostazioni Android/Windows, ottimizzazioni batteria, permessi o
                      interruzioni di rete.
                    </p>
                  </div>
                )}
              </div>

              {/* 3. FDC Scanner e Privacy documenti/sito */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 2}
                  onClick={() => setOpenFaq(openFaq === 2 ? -1 : 2)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheck
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-emerald-400" : "text-emerald-700"
                      }`}
                    />
                    <span>3. Privacy dei documenti (FDC Scanner), elaborazione locale e Cookie Policy</span>
                  </span>
                  {openFaq === 2 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 2 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      <strong>Elaborazione locale su FDC Scanner:</strong> l&apos;acquisizione, il
                      ritaglio, l&apos;OCR offline e la generazione dei PDF avvengono interamente in
                      locale sul dispositivo Android. Nessun documento viene inviato a server esterni o
                      raccolto dall&apos;autore.
                    </p>
                    <p>
                      <strong>Privacy del sito web:</strong> questo sito è una vetrina statica che non
                      utilizza cookie di profilazione, non integra traccianti pubblicitari e non
                      raccoglie dati personali dei visitatori.
                    </p>
                  </div>
                )}
              </div>

              {/* 4. FDC PDF Utility */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 3}
                  onClick={() => setOpenFaq(openFaq === 3 ? -1 : 3)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-sky-400" : "text-sky-700"
                      }`}
                    />
                    <span>4. Avvertenze e licenza per FDC PDF Utility (GNU AGPL-3.0)</span>
                  </span>
                  {openFaq === 3 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 3 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      <strong>FDC PDF Utility</strong> è distribuito gratuitamente &quot;così
                      com&apos;è&quot; (AS-IS), senza garanzie di alcun tipo, sotto licenza{" "}
                      <strong>GNU AGPL-3.0</strong>. Il codice sorgente è disponibile su{" "}
                      <a
                        href="https://github.com/fdcsviluppo/FDC-PDF-Utility"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium"
                      >
                        https://github.com/fdcsviluppo/FDC-PDF-Utility
                      </a>
                      .
                    </p>
                    <p>
                      I file vengono elaborati localmente sul tuo PC; solo il traduttore scarica i
                      modelli linguistici la prima volta che usi una coppia di lingue. Verifica sempre
                      i risultati automatici (OCR, traduzioni, conversioni), conserva una copia degli
                      originali e ricorda che le password dei PDF non sono recuperabili.
                    </p>
                  </div>
                )}
              </div>

              {/* 5. FDC Awake */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 4}
                  onClick={() => setOpenFaq(openFaq === 4 ? -1 : 4)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <Monitor
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-indigo-400" : "text-indigo-700"
                      }`}
                    />
                    <span>5. Avvertenze per FDC Awake (mantenimento attivo e policy aziendali)</span>
                  </span>
                  {openFaq === 4 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 4 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      <strong>FDC Awake</strong> funziona interamente in locale senza raccolta dati.
                      Se lo utilizzi su un PC aziendale o di lavoro, attieniti sempre alle policy
                      interne; quando ti allontani dal computer, blocca manualmente lo schermo con{" "}
                      <strong>Win + L</strong> oppure metti l&apos;applicazione in pausa.
                    </p>
                  </div>
                )}
              </div>

              {/* 6. FDC Wallet */}
              <div
                className={`rounded-xl border overflow-hidden ${
                  darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === 5}
                  onClick={() => setOpenFaq(openFaq === 5 ? -1 : 5)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <Smartphone
                      className={`w-4 h-4 shrink-0 ${
                        darkMode ? "text-indigo-400" : "text-indigo-700"
                      }`}
                    />
                    <span>6. Privacy, sicurezza e notifiche per FDC Wallet (Android)</span>
                  </span>
                  {openFaq === 5 ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {openFaq === 5 && (
                  <div
                    className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                      darkMode
                        ? "text-slate-300 border-slate-800"
                        : "text-slate-700 border-slate-200"
                    }`}
                  >
                    <p>
                      <strong>FDC Wallet</strong> archivia tessere, documenti, PIN e backup cifrati
                      (<strong>.fdcw</strong>) esclusivamente in locale sul dispositivo, senza
                      account né invio a server esterni.
                    </p>
                    <p>
                      Il PIN a 6 cifre e le password dei backup non sono recuperabili; l&apos;autore
                      non è responsabile di perdite di dati dovute a dimenticanza delle credenziali o
                      a notifiche di scadenza mancate o ritardate dal sistema operativo.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className={`border-t py-8 text-xs sm:text-sm ${
          darkMode
            ? "border-slate-800 bg-slate-950 text-slate-300"
            : "border-slate-200 bg-slate-100 text-slate-700"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} — Progetto amatoriale indipendente.
            </p>
            <p>Nessun cookie di profilazione • Nessuna pubblicità</p>
          </div>

          <div
            className={`pt-3 border-t flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left ${
              darkMode ? "border-slate-800/80" : "border-slate-200"
            }`}
          >
            <p>
              Iscriviti alla pagina Facebook e segui il canale YouTube per non perdere le nuove uscite
              e gli aggiornamenti dei programmi.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0 font-medium">
              {SITE_CONFIG.facebookUrl && (
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 underline-offset-4 hover:underline ${
                    darkMode ? "text-sky-300 hover:text-sky-200" : "text-sky-800 hover:text-sky-950"
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
              )}
              {SITE_CONFIG.youtubeUrl && (
                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 underline-offset-4 hover:underline ${
                    darkMode ? "text-rose-300 hover:text-rose-200" : "text-rose-800 hover:text-rose-950"
                  }`}
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX INGRANDIMENTO SCREENSHOT */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full bg-slate-900 border border-slate-700 rounded-2xl p-3.5 shadow-2xl text-slate-100 ${
              lightboxImage.isWide ? "max-w-4xl" : "max-w-sm"
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white flex items-center justify-center shadow-lg"
              aria-label="Chiudi anteprima"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[82vh] object-contain rounded-xl"
            />
            <p className="mt-2.5 text-center text-xs sm:text-sm text-slate-300">{lightboxImage.alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}