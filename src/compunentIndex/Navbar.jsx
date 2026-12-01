import React from "react";
import { Link } from "react-router-dom";
import { FaPhone, FaLock } from "react-icons/fa6";

const RESOURCES = [
  { label: "Quran", href: "https://quran.com/1" },
  { label: "Hadith", href: "https://sunnah.com/bukhari" },
  { label: "Books", href: "https://www.dawateislami.net/bookslibrary/" },
];

// Slim top bar shown above the main header on every page:
// Bismillah, quick Islamic resources, phone and the admin link.
export default function TopBar() {
  return (
    <div className="bg-navy text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
        <nav className="hidden md:flex items-center gap-5 text-white/70">
          {RESOURCES.map((r) => (
            <a
              key={r.label}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition"
            >
              {r.label}
            </a>
          ))}
          <Link to="/fatwa" className="hover:text-gold-light transition">
            Ask Mufti
          </Link>
        </nav>

        <p className="font-arabic text-base sm:text-lg text-gold-light leading-none mx-auto md:mx-0" dir="rtl">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        <div className="hidden md:flex items-center gap-5 text-white/70">
          <a href="tel:+923009214180" className="flex items-center gap-2 hover:text-gold-light transition">
            <FaPhone className="text-[11px]" /> +92 300 9214180
          </a>
          <Link
            to="/meeting-management"
            className="flex items-center gap-1.5 hover:text-gold-light transition"
          >
            <FaLock className="text-[10px]" /> Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
