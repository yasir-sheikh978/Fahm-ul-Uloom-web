import React from "react";
import { useLang } from "../i18n/LanguageContext";

// Course names alternate with Arabic/Urdu words shown in gold
const COURSES = [
  { en: "Norani Qaida", ur: "نورانی قاعدہ" },
  { en: "Nazra Quran", ur: "ناظرہ قرآن" },
  { en: "Tafseer-e-Quran", ur: "تفسیرِ قرآن" },
  { en: "Namaz Course", ur: "نماز کورس" },
  { en: "Farz Uloom", ur: "فرض علوم" },
  { en: "Alim Course", ur: "عالم کورس" },
];
const WORDS = ["قرآن", "تجوید", "نماز", "فقہ", "حدیث", "عالم"];

function Row({ lang }) {
  const items = COURSES.flatMap((c, i) => [
    { text: c[lang] ?? c.en, gold: false },
    { text: WORDS[i], gold: true },
  ]);
  // Content is duplicated so the -50% translate loops seamlessly
  const list = [...items, ...items];
  return (
    <div dir="ltr" className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
      {list.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            lang={item.gold ? "ar" : lang}
            dir={item.gold || lang === "ur" ? "rtl" : "ltr"}
            className={
              item.gold
                ? "font-quran text-3xl md:text-4xl text-gold-light px-8"
                : lang === "ur"
                ? "font-urdu text-2xl md:text-3xl text-white px-8 whitespace-nowrap"
                : "font-display italic text-2xl md:text-3xl text-white px-8 whitespace-nowrap"
            }
          >
            {item.text}
          </span>
          <span className="text-gold text-lg" aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  );
}

// Slow scrolling band of course names under the hero
export default function Marquee() {
  const { lang, t } = useLang();
  return (
    <div
      className="group relative overflow-hidden bg-navy py-6 border-y border-gold/30"
      aria-label={t({ en: "Courses we teach", ur: "ہمارے کورسز" })}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy to-transparent z-10" />
      <Row lang={lang} />
    </div>
  );
}
