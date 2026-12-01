import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import poster from "../assets/popup/onlineclasses.jpeg";

const SEEN_KEY = "online_classes_popup_seen";
const WHATSAPP_URL = `https://wa.me/923009214180?text=${encodeURIComponent(
  "Assalam-o-Alaikum Fahmul Uloom Academy! I want to register for Online Quran Classes."
)}`;
const HIGHLIGHTS = [
  "One-on-One Online Classes",
  "Male & Female Teachers",
  "Flexible Timings",
  "For Adults & Children",
];

// Home page popup for Online Quran Classes. Poster + a registration CTA that
// opens the short enrollment form.
function OnlineClassesPopup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [open, setOpen] = useState(false);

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
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70 backdrop-blur-sm px-3 py-4"
      onClick={dismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Online Quran Classes"
        onClick={(e) => e.stopPropagation()}
        // Phone: poster stacked above the buttons, sized so both fit on screen.
        // Desktop: poster on the left, details + buttons on the right.
        className="relative flex flex-col md:flex-row bg-[#0f1f45] rounded-2xl shadow-2xl ring-2 ring-[#c9a54c] overflow-hidden w-[min(92vw,calc((92vh_-_11rem)*0.5625))] md:w-auto"
      >
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full w-9 h-9 text-2xl leading-none shadow-lg"
          aria-label="Close"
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

        <div className="flex flex-col justify-center p-3 sm:p-4 md:p-7 md:w-80 text-center md:text-left">
          {/* Desktop-only details; on phones the poster already says this */}
          <div className="hidden md:block">
            <p className="text-[#c9a54c] text-xs font-bold uppercase tracking-[0.2em]">
              Admissions Open
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-white leading-tight">
              Online Quran Classes
            </h2>
            <p className="mt-2 text-gray-300">
              Stay at home &amp; learn the Quran — Qaida, Nazra, Tafseer, Namaz
              and Farz Uloom courses.
            </p>
            <ul className="mt-5 space-y-2">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-2 text-gray-100">
                  <FaCheckCircle className="text-[#c9a54c] shrink-0" /> {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:mt-7">
            <p className="mb-2 inline-block rounded-full bg-[#c9a54c]/15 border border-[#c9a54c]/60 text-[#f1d68a] text-xs sm:text-sm font-semibold px-3 py-1 animate-pulse">
              ★ Book a FREE Trial Class Today!
            </p>
            <button
              onClick={register}
              className="w-full bg-gradient-to-r from-[#d9b75e] to-[#c9a54c] hover:from-[#c9a54c] hover:to-[#b8933c] text-[#0f1f45] font-extrabold py-3 rounded-lg shadow-lg transition text-base sm:text-lg"
            >
              Click Here for Registration
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition text-sm sm:text-base"
            >
              <FaWhatsapp className="text-lg" /> Ask on WhatsApp
            </a>
            <button
              onClick={dismiss}
              className="mt-1 w-full text-gray-300 hover:text-white text-xs sm:text-sm py-1"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnlineClassesPopup;
