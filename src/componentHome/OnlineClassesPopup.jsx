import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import poster from "../assets/popup/onlineclasses.jpeg";
import { useLang } from "../i18n/LanguageContext";

const SEEN_KEY = "online_classes_popup_seen";
const WHATSAPP_TEXT = {
  en: "Assalam-o-Alaikum Fahmul Uloom Academy! I want to register for Online Quran Classes.",
  ur: "السلام علیکم فہم العلوم اکیڈمی! میں آن لائن قرآن کلاسز میں داخلہ لینا چاہتا/چاہتی ہوں۔",
};
const HIGHLIGHTS = [
  { en: "One-on-One Online Classes", ur: "ون آن ون آن لائن کلاسز" },
  { en: "Male & Female Teachers", ur: "مرد و خواتین اساتذہ" },
  { en: "Flexible Timings", ur: "اوقات میں سہولت" },
  { en: "For Adults & Children", ur: "بچوں اور بڑوں کے لیے" },
];

// Home page popup for Online Quran Classes. Poster + a registration CTA that
// opens the short enrollment form.
function OnlineClassesPopup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const { t, root } = useLang();
  const whatsappUrl = `https://wa.me/923009214180?text=${encodeURIComponent(t(WHATSAPP_TEXT))}`;

  useEffect(() => {
    // Don't fight with the class-invite popup (?join=1 from invitation emails)
    if (searchParams.get("join") === "1") return;
    // Show only once per browser session so it doesn't annoy on every visit
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const dismiss = useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  const register = () => {
    dismiss();
    navigate("/enroll");
  };

  if (!open) return null;

  return (
    <div
      {...root}
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70 backdrop-blur-sm px-3 py-4"
      onClick={dismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t({ en: "Online Quran Classes", ur: "آن لائن قرآن کلاسز" })}
        onClick={(e) => e.stopPropagation()}
        // Phone: poster stacked above the buttons, sized so both fit on screen.
        // Desktop: poster on one side, details + buttons on the other.
        className="relative flex flex-col md:flex-row bg-[#0f1f45] rounded-2xl shadow-2xl ring-2 ring-[#c9a54c] overflow-hidden w-[min(92vw,calc((92vh_-_11rem)*0.5625))] md:w-auto"
      >
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full w-9 h-9 text-2xl leading-none shadow-lg"
          aria-label={t({ en: "Close", ur: "بند کریں" })}
        >
          &times;
        </button>

        <a
          href={poster}
          target="_blank"
          rel="noopener noreferrer"
          title="Open full-size poster"
          className="block shrink-0"
        >
          <img
            src={poster}
            alt="Online Quran Classes for Adults & Children — Fahmul Uloom Academy"
            className="block w-full h-auto md:w-auto md:h-[min(88vh,720px)]"
          />
        </a>

        <div className="flex flex-col justify-center p-3 sm:p-4 md:p-7 md:w-80 text-center md:text-start">
          {/* Desktop-only details; on phones the poster already says this */}
          <div className="hidden md:block">
            <p className="text-[#c9a54c] text-xs font-bold uppercase tracking-[0.2em]">
              {t({ en: "Admissions Open", ur: "داخلے جاری ہیں" })}
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-white leading-tight">
              {t({ en: "Online Quran Classes", ur: "آن لائن قرآن کلاسز" })}
            </h2>
            <p className="mt-2 text-gray-300">
              {t({
                en: "Stay at home & learn the Quran — Qaida, Nazra, Tafseer, Namaz and Farz Uloom courses.",
                ur: "گھر بیٹھے قرآن سیکھیں — قاعدہ، ناظرہ، تفسیر، نماز اور فرض علوم کے کورسز۔",
              })}
            </p>
            <ul className="mt-5 space-y-2">
              {HIGHLIGHTS.map((h) => (
                <li key={h.en} className="flex items-center gap-2 text-gray-100">
                  <FaCheckCircle className="text-[#c9a54c] shrink-0" /> {t(h)}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:mt-7">
            <p className="mb-2 inline-block rounded-full bg-[#c9a54c]/15 border border-[#c9a54c]/60 text-[#f1d68a] text-xs sm:text-sm font-semibold px-3 py-1 animate-pulse">
              ★ {t({ en: "Book a FREE Trial Class Today!", ur: "آج ہی مفت آزمائشی کلاس بُک کریں!" })}
            </p>
            <button
              onClick={register}
              className="w-full bg-gradient-to-r from-[#d9b75e] to-[#c9a54c] hover:from-[#c9a54c] hover:to-[#b8933c] text-[#0f1f45] font-extrabold py-3 rounded-lg shadow-lg transition text-base sm:text-lg"
            >
              {t({ en: "Click Here for Registration", ur: "رجسٹریشن کے لیے یہاں کلک کریں" })}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition text-sm sm:text-base"
            >
              <FaWhatsapp className="text-lg" /> {t({ en: "Ask on WhatsApp", ur: "واٹس ایپ پر پوچھیں" })}
            </a>
            <button
              onClick={dismiss}
              className="mt-1 w-full text-gray-300 hover:text-white text-xs sm:text-sm py-1"
            >
              {t({ en: "Maybe later", ur: "بعد میں" })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnlineClassesPopup;
