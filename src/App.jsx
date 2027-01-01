import React, { useState, useEffect } from "react";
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
  MessageSquare,
  MessageSquarePlus,
  Copy,
  Check,
  Share2,
  PlayCircle,
  Globe,
} from "lucide-react";
import { SITE_CONFIG, APPS_CATALOG } from "./data/apps";
import {
  SUPPORTED_LANGUAGES,
  detectInitialLanguage,
  UI_TRANSLATIONS,
  APP_TRANSLATIONS,
} from "./data/translations";

const NEW_BADGE_DAYS = 10;

function parseIsoDateUtc(value) {
  if (!value) return null;
  const match = String(value).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt.getTime();
}

function formatReleaseDate(value, locale = "it-IT") {
  const ts = parseIsoDateUtc(value);
  if (ts === null) return value || "";
  try {
    return new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(ts));
  } catch {
    return String(value);
  }
}

function isNewRelease(publishedAt, days = NEW_BADGE_DAYS) {
  const publishedUtc = parseIsoDateUtc(publishedAt);
  if (publishedUtc === null) return false;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diffDays = (todayUtc - publishedUtc) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= days;
}

function compareSemver(a, b) {
  const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const da = pa[i] ?? 0;
    const db = pb[i] ?? 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

export default function App() {
  const [lang, setLang] = useState(() => detectInitialLanguage());
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [remoteVersions, setRemoteVersions] = useState({});

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.it;

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    try {
      window.localStorage.setItem("fdc_lang", lang);
    } catch {
      // Ignora errori di accesso a localStorage
    }
  }, [lang, t.htmlLang]);

  useEffect(() => {
    let active = true;
    const cacheKey = "fdc_remote_versions_v1";
    try {
      const cached = window.sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object" && active) {
          setRemoteVersions(parsed);
        }
      }
    } catch {
      // Ignora errori sessionStorage
    }

    const targets = APPS_CATALOG.filter((a) => a.versionJsonUrl);
    if (!targets.length) return;

    Promise.all(
      targets.map(async (a) => {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3500);
        try {
          const res = await fetch(a.versionJsonUrl, {
            cache: "no-cache",
            signal: ctrl.signal,
          });
          if (!res.ok) return null;
          const json = await res.json();
          return [a.id, json];
        } catch {
          return null;
        } finally {
          clearTimeout(timer);
        }
      })
    ).then((entries) => {
      if (!active) return;
      const next = {};
      for (const item of entries) {
        if (item && item[0] && item[1]) {
          next[item[0]] = item[1];
        }
      }
      if (Object.keys(next).length) {
        setRemoteVersions((prev) => {
          const merged = { ...prev, ...next };
          try {
            window.sessionStorage.setItem(cacheKey, JSON.stringify(merged));
          } catch {
            // Ignora errori sessionStorage
          }
          return merged;
        });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const androidCount = APPS_CATALOG.filter((app) => app.category === "android").length;
  const windowsCount = APPS_CATALOG.filter((app) => app.category === "windows").length;
  const hasWindowsApps = windowsCount > 0;

  const localizedApps = APPS_CATALOG.map((app) => {
    const tr = lang === "it" ? null : APP_TRANSLATIONS[app.id]?.[lang];
    if (!tr) return app;
    const translatedScreenshots = app.screenshots?.map((shot, idx) => {
      const baseShot =
        typeof shot === "string" ? { src: shot, alt: `${app.name} - ${idx + 1}` } : shot;
      const alt = tr.screenshotAlts?.[idx] || baseShot.alt;
      return { ...baseShot, alt };
    });
    return {
      ...app,
      ...tr,
      ...(translatedScreenshots ? { screenshots: translatedScreenshots } : {}),
    };
  });

  const filteredApps =
    selectedCategory === "all"
      ? localizedApps
      : localizedApps.filter((app) => app.category === selectedCategory);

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
    { href: "#applicazioni", label: t.nav.apps },
    { href: "#come-installare", label: t.nav.install },
    { href: "#contatti", label: t.nav.contact },
    { href: "#note-legali", label: t.nav.legal },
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

  const faqIcons = [
    <AlertTriangle key="0" className={`w-4 h-4 shrink-0 ${darkMode ? "text-amber-400" : "text-amber-700"}`} />,
    <CloudSun key="1" className={`w-4 h-4 shrink-0 ${darkMode ? "text-sky-400" : "text-sky-700"}`} />,
    <ShieldCheck key="2" className={`w-4 h-4 shrink-0 ${darkMode ? "text-emerald-400" : "text-emerald-700"}`} />,
    <FileText key="3" className={`w-4 h-4 shrink-0 ${darkMode ? "text-sky-400" : "text-sky-700"}`} />,
    <Monitor key="4" className={`w-4 h-4 shrink-0 ${darkMode ? "text-indigo-400" : "text-indigo-700"}`} />,
    <Smartphone key="5" className={`w-4 h-4 shrink-0 ${darkMode ? "text-indigo-400" : "text-indigo-700"}`} />,
    <Sparkles key="6" className={`w-4 h-4 shrink-0 ${darkMode ? "text-sky-400" : "text-sky-700"}`} />,
  ];

  return (
    <div
      className={`min-h-screen font-sans transition-colors ${
        darkMode
          ? "bg-slate-950 text-slate-100 selection:bg-sky-500/30"
          : "bg-slate-50 text-slate-900 selection:bg-sky-200"
      }`}
    >
      <style>{`
        @keyframes fdc-star-blink {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 0 rgba(250, 204, 21, 0));
          }
          50% {
            transform: scale(1.1);
            filter: drop-shadow(0 0 10px rgba(250, 204, 21, 0.85));
          }
        }
        .fdc-new-star {
          animation: fdc-star-blink 1.4s ease-in-out infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .fdc-new-star, .fdc-update-blink { animation: none; }
        }
        @keyframes fdc-update-pulse {
          0%, 100% {
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(56, 189, 248, 0);
          }
          50% {
            opacity: 0.62;
            box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
          }
        }
        .fdc-update-blink {
          animation: fdc-update-pulse 2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fdc-update-blink { animation: none; }
        }
      `}</style>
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

          <nav aria-label={t.nav.mainNavLabel} className="hidden md:flex items-center gap-6 text-[17px] font-medium">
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
            <label className="sr-only" htmlFor="lang-select">
              {t.nav.langLabel}
            </label>
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-100"
                  : "bg-slate-100 border-slate-300 text-slate-900"
              }`}
            >
              <Globe className="w-4 h-4 shrink-0 opacity-80" />
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label={t.nav.langLabel}
                className="bg-transparent focus:outline-none cursor-pointer font-semibold"
              >
                {SUPPORTED_LANGUAGES.map((item) => (
                  <option
                    key={item.code}
                    value={item.code}
                    className={darkMode ? "bg-slate-900 text-slate-100" : "bg-white text-slate-900"}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? t.nav.themeLight : t.nav.themeDark}
              title={darkMode ? t.nav.themeLight : t.nav.themeDark}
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
              className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-semibold transition ${
                darkMode
                  ? "bg-amber-500/15 text-amber-200 border-amber-500/35 hover:bg-amber-500/25"
                  : "bg-amber-100 text-amber-950 border-amber-300 hover:bg-amber-200"
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>{t.nav.support}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.menuOpen}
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
          aria-label={t.nav.mobileMenuLabel}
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
                  aria-label={t.nav.menuClose}
                  className={`p-2 rounded-xl border ${
                    darkMode
                      ? "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                      : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label={t.nav.mobileNavLabel} className="mt-4 flex flex-col gap-1.5">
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
                <span>{t.nav.support}</span>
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
              <span className="text-lg">{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              {t.hero.title}
            </h1>

            <p
              className={`mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {t.hero.tagline} {t.hero.leadBefore} <strong>FDC Media Studio</strong>,{" "}
              <strong>FDC Wallet</strong>, <strong>FDC Meteo Hub</strong>,{" "}
              <strong>FDC Scanner</strong>, <strong>FDC Awake</strong> e{" "}
              <strong>FDC PDF Utility</strong>
              {t.hero.leadAfter}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#applicazioni"
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition shadow-sm"
              >
                {t.hero.ctaApps}
              </a>
              <a
                href="#come-installare"
                className={`px-6 py-3 rounded-xl border font-semibold transition ${
                  darkMode
                    ? "bg-slate-900 hover:bg-slate-800 text-slate-100 border-slate-700"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300"
                }`}
              >
                {t.hero.ctaInstall}
              </a>
            </div>
          </div>
        </section>

        {/* SEZIONE APPLICAZIONI */}
        <section id="applicazioni" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">{t.appsSection.title}</h2>
              <p className={`mt-1 text-sm sm:text-base ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                {t.appsSection.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label={t.appsSection.filterLabel}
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
                {t.appsSection.all} ({APPS_CATALOG.length})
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
                {t.appsSection.android} ({androidCount})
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
                  {t.appsSection.windows} ({windowsCount})
                </button>
              ) : (
                <span
                  aria-disabled="true"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  {t.appsSection.windowsComingSoon}
                </span>
              )}
            </div>
          </div>

          {/* GRIGLIA SCHEDE APP */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredApps.map((app) => {
              const isWindowsApp = app.category === "windows";
              const remote = remoteVersions[app.id];
              const hasRemoteUpdate =
                remote?.version && compareSemver(remote.version, app.version) > 0;
              const effectiveVersion = hasRemoteUpdate ? remote.version : app.version;
              const effectiveDownloadUrl =
                hasRemoteUpdate && remote?.downloadUrl ? remote.downloadUrl : app.downloadUrl;
              const rawDate =
                (hasRemoteUpdate && remote?.releaseDate) ||
                app.updatedAt ||
                remote?.releaseDate ||
                app.publishedAt ||
                "";
              const formattedDate = formatReleaseDate(rawDate, t.htmlLang || "it");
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
                              alt={app.iconAlt || app.name}
                              onClick={() =>
                                setLightboxImage({
                                  src: app.iconUrl,
                                  alt: app.iconAlt || app.name,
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
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-bold leading-snug break-words">{app.name}</h3>
                          <div className="mt-1 flex flex-col gap-1 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-md border font-semibold whitespace-nowrap ${
                                  darkMode
                                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                    : "bg-emerald-100 text-emerald-900 border-emerald-300"
                                }`}
                              >
                                {app.status}
                              </span>
                              <span
                                className={`whitespace-nowrap font-medium ${
                                  darkMode ? "text-slate-200" : "text-slate-700"
                                }`}
                              >
                                v{effectiveVersion}
                              </span>
                              {hasRemoteUpdate && (
                                <span
                                  className={`fdc-update-blink px-1.5 py-0.5 rounded-md border font-semibold whitespace-nowrap ${
                                    darkMode
                                      ? "bg-sky-500/15 text-sky-300 border-sky-500/30"
                                      : "bg-sky-100 text-sky-900 border-sky-300"
                                  }`}
                                >
                                  {t.appsSection?.updateBadge || "Aggiornamento"}
                                </span>
                              )}
                            </div>
                            <div className={darkMode ? "text-slate-300" : "text-slate-600"}>
                              {app.platformLabel}
                            </div>
                          </div>
                        </div>
                      </div>

                      {isNewRelease(remote?.releaseDate || app.publishedAt) && (
                        <span
                          className="fdc-new-star relative inline-flex items-center justify-center w-12 h-12 shrink-0 select-none"
                          title={t.appsSection?.newBadgeTitle || "Novità (pubblicata da meno di 10 giorni)"}
                          aria-label={t.appsSection?.newBadgeTitle || "Novità (pubblicata da meno di 10 giorni)"}
                        >
                          <svg
                            viewBox="0 0 64 64"
                            className="w-full h-full drop-shadow-sm"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient
                                id={`fdcNewStar-${app.id}`}
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="100%"
                              >
                                <stop offset="0%" stopColor="#ef4444" />
                                <stop offset="100%" stopColor="#facc15" />
                              </linearGradient>
                            </defs>
                            <polygon
                              fill={`url(#fdcNewStar-${app.id})`}
                              stroke="#fef08a"
                              strokeWidth="2.5"
                              points="32,2 39,13 52,9 51,22 62,29 53,39 58,52 45,52 39,63 32,54 25,63 19,52 6,52 11,39 2,29 13,22 12,9 25,13"
                            />
                          </svg>
                          <span className="absolute text-[10px] font-black tracking-tight text-slate-950 -rotate-6">
                            NEW
                          </span>
                        </span>
                      )}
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

                    {app.screenshots && app.screenshots.length > 0 ? (
                      <div className="mt-4">
                        <div className="grid grid-cols-3 gap-2">
                          {app.screenshots.map((shot, idx) => {
                            const src = typeof shot === "string" ? shot : shot.src;
                            const alt =
                              typeof shot === "string" ? `${app.name} - ${idx + 1}` : shot.alt;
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
                                title={t.appsSection.zoomTitle}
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
                          {t.appsSection.clickToZoom}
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
                        <span>{t.appsSection.shotsSoon}</span>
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
                      <div>
                        {t.appsSection.updatedLabel}: {formattedDate}
                      </div>
                      <div>
                        {t.appsSection.sizeLabel}: {app.size}
                      </div>
                    </div>

                    <a
                      href={effectiveDownloadUrl}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs sm:text-sm transition shadow-xs shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>{app.downloadLabel || t.appsSection.defaultDownload}</span>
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
              <span>{t.install.eyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.install.title}</h2>
            <p
              className={`mt-1.5 text-sm sm:text-base max-w-2xl leading-relaxed ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {t.install.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {t.install.steps.map((step, index) => (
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
                  <span>{t.contact.eyebrow}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold">{t.contact.title}</h2>
                <p
                  className={`mt-2 text-sm sm:text-base leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {t.contact.body1Before}
                  <strong>{t.contact.appName}</strong>
                  {t.contact.mid}
                  <strong>{t.contact.version}</strong>
                  {t.contact.end}
                  <strong>{t.contact.device}</strong>.
                </p>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {t.contact.body2Before}
                  <strong>Facebook</strong>
                  {t.contact.body2Mid}
                  <strong>YouTube</strong>
                  {t.contact.body2End}
                </p>
                {SITE_CONFIG.contactEmail && (
                  <p
                    className={`mt-3 text-xs sm:text-sm font-medium ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {t.contact.directEmail}{" "}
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
                      )}?subject=${encodeURIComponent(t.contact.mailSubject)}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition shadow-xs"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{t.contact.sendReport}</span>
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
                          <span>{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" />
                          <span>{t.contact.copyEmail}</span>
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
                      <span>{t.contact.facebook}</span>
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
                      <span>{t.contact.youtube}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    </a>
                  )}

                  {SITE_CONFIG.redditUrl && (
                    <a
                      href={SITE_CONFIG.redditUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`sm:col-span-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm transition ${
                        darkMode
                          ? "bg-slate-800/80 hover:bg-slate-800 text-orange-300 border-orange-500/35"
                          : "bg-white hover:bg-orange-50 text-orange-900 border-orange-300"
                      }`}
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>{t.contact.reddit || "Reddit"}</span>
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
                <span>{t.support.eyebrow}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">{t.support.title}</h2>
              <p
                className={`mt-2 text-sm sm:text-base leading-relaxed ${
                  darkMode ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {t.support.bodyBefore}
                <strong>{SITE_CONFIG.brandName}</strong>
                {t.support.bodyMid}
                <strong>Ko-fi</strong>
                {t.support.bodyEnd}
                <strong>PayPal.me</strong>.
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
                  <span>{t.support.kofi}</span>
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
                  <span>{t.support.paypal}</span>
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
              <span>{t.legal.eyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.legal.title}</h2>

            <div className="mt-6 space-y-3">
              {t.legal.items.map((item, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border overflow-hidden ${
                    darkMode ? "border-slate-800 bg-slate-900/60" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={openFaq === idx}
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base"
                  >
                    <span className="flex items-center gap-2.5">
                      {faqIcons[idx]}
                      <span>{item.title}</span>
                    </span>
                    {openFaq === idx ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>
                  {openFaq === idx && (
                    <div
                      className={`px-5 pb-4 text-sm leading-relaxed space-y-2 border-t pt-3 ${
                        darkMode
                          ? "text-slate-300 border-slate-800"
                          : "text-slate-700 border-slate-200"
                      }`}
                    >
                      {item.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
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
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {t.footer.rights}
            </p>
            <p>{t.footer.privacy}</p>
          </div>

          {t.footer.about && (
            <div
              className={`pt-3 border-t text-center sm:text-left leading-relaxed ${
                darkMode ? "border-slate-800/80 text-slate-300" : "border-slate-200 text-slate-700"
              }`}
            >
              <p>{t.footer.about}</p>
            </div>
          )}

          <div
            className={`pt-3 border-t flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left ${
              darkMode ? "border-slate-800/80" : "border-slate-200"
            }`}
          >
            <p>{t.footer.follow}</p>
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
              {SITE_CONFIG.redditUrl && (
                <a
                  href={SITE_CONFIG.redditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 underline-offset-4 hover:underline ${
                    darkMode ? "text-orange-300 hover:text-orange-200" : "text-orange-800 hover:text-orange-950"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reddit</span>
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
              aria-label={t.appsSection.closePreview}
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
