import React from "react";

const ITEMS = [
  "Norani Qaida",
  "قرآن",
  "Nazra Quran",
  "تجوید",
  "Tafseer-e-Quran",
  "نماز",
  "Namaz Course",
  "فقہ",
  "Farz Uloom",
  "حدیث",
  "Alim Course",
  "عالم",
];

function Row({ reverse = false }) {
  // Content is duplicated so the -50% translate loops seamlessly
  const list = [...ITEMS, ...ITEMS];
  return (
    <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}>
      {list.map((t, i) => {
        const arabic = /[؀-ۿ]/.test(t);
        return (
          <span key={i} className="flex items-center">
            <span
              className={
                arabic
                  ? "font-quran text-3xl md:text-4xl text-gold-light px-8"
                  : "font-display italic text-2xl md:text-3xl text-white px-8 whitespace-nowrap"
              }
              dir={arabic ? "rtl" : undefined}
            >
              {t}
            </span>
            <span className="text-gold text-lg" aria-hidden="true">✦</span>
          </span>
        );
      })}
    </div>
  );
}

// Slow scrolling band of course names (English + Arabic/Urdu) under the hero
export default function Marquee() {
  return (
    <div className="group relative overflow-hidden bg-navy py-6 border-y border-gold/30" aria-label="Courses we teach">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy to-transparent z-10" />
      <Row />
    </div>
  );
}
