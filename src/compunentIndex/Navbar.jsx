import React from "react";
import { Link } from "react-router-dom";
import { FaPhone, FaLock } from "react-icons/fa6";
import { useLang, LanguageToggle } from "../i18n/LanguageContext";

const RESOURCES = [
  { label: { en: "Quran", ur: "قرآن" }, href: "https://quran.com/1" },
  { label: { en: "Hadith", ur: "حدیث" }, href: "https://sunnah.com/bukhari" },
  { label: { en: "Books", ur: "کتب" }, href: "https://www.dawateislami.net/bookslibrary/" },
];

// Slim top bar shown above the main header on every page:
// quick Islamic resources, Bismillah, phone, admin link and the language switch.
export default function TopBar() {
  const { t, root } = useLang();
  return (
    <div {...root} className="bg-navy text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-4">
        <nav className="hidden md:flex items-center gap-5 text-white/70">
          {RESOURCES.map((r) => (
            <a
              key={r.href}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition"
            >
              {t(r.label)}
            </a>
          ))}
          <Link to="/fatwa" className="hover:text-gold-light transition">
            {t({ en: "Ask Mufti", ur: "مفتی سے پوچھیں" })}
          </Link>
        </nav>

        <p lang="ar" className="font-arabic text-base sm:text-lg text-gold-light leading-none" dir="rtl">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        <div className="flex items-center gap-5 text-white/70">
          <a href="tel:+923009214180" dir="ltr" className="hidden md:flex items-center gap-2 hover:text-gold-light transition">
            <FaPhone className="text-[11px]" /> +92 300 9214180
          </a>
          <Link
            to="/meeting-management"
            className="hidden md:flex items-center gap-1.5 hover:text-gold-light transition"
          >
            <FaLock className="text-[10px]" /> {t({ en: "Admin", ur: "ایڈمن" })}
          </Link>
          <LanguageToggle variant="dark" />
        </div>
      </div>
    </div>
  );
}
