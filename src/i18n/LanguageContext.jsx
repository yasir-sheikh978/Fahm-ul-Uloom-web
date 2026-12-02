import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

// Site language: "en" (default) or "ur". The choice is remembered in the browser.
// Translated sections put `lang` + `dir` on their root element (see useLang().root),
// so pages that are not translated yet keep rendering left-to-right in English.
const STORAGE_KEY = "site_lang";
const LanguageContext = createContext({ lang: "en", setLang: () => {} });

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage blocked — the choice just won't be remembered */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(LanguageContext);
  const isUr = lang === "ur";
  return {
    lang,
    isUr,
    dir: isUr ? "rtl" : "ltr",
    // Spread on the root element of a translated section: <section {...root}>
    root: { lang, dir: isUr ? "rtl" : "ltr" },
    setLang,
    toggle: () => setLang(isUr ? "en" : "ur"),
    // t({ en: "Hello", ur: "سلام" }) → text for the current language (falls back to English)
    t: (pair) => (pair && pair[lang]) ?? pair?.en ?? "",
  };
}

// Small English | اردو switch used in the header and top bar
export function LanguageToggle({ className = "", variant = "light" }) {
  const { lang, setLang } = useLang();
  const base = "px-2.5 py-1 rounded-full text-xs font-semibold transition";
  const on = variant === "dark" ? "bg-gold text-navy" : "bg-navy text-white";
  const off = variant === "dark" ? "text-white/70 hover:text-white" : "text-slate-600 hover:text-navy";
  return (
    <div
      role="group"
      aria-label="Language"
      dir="ltr"
      className={`inline-flex items-center gap-0.5 rounded-full p-0.5 ${
        variant === "dark" ? "bg-white/10" : "bg-navy/5"
      } ${className}`}
    >
      <button type="button" lang="en" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={`${base} ${lang === "en" ? on : off}`}>
        English
      </button>
      <button type="button" lang="ur" onClick={() => setLang("ur")} aria-pressed={lang === "ur"} className={`${base} font-urdu ${lang === "ur" ? on : off}`}>
        اردو
      </button>
    </div>
  );
}
