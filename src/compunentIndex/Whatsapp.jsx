import React from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { useLang } from "../i18n/LanguageContext";

// Floating WhatsApp button (bottom-right on every page)
export default function Whatsapp() {
  const { t, root } = useLang();
  const url = `https://wa.me/923009214180?text=${encodeURIComponent(
    t({
      en: "Hello, I would like to know more about your services.",
      ur: "السلام علیکم! میں آپ کے کورسز کے بارے میں معلومات چاہتا/چاہتی ہوں۔",
    })
  )}`;
  return (
    <a
      // Keep left-to-right so the tooltip always opens to the left of the button
      lang={root.lang}
      dir="ltr"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t({ en: "Chat with us on WhatsApp", ur: "واٹس ایپ پر رابطہ کریں" })}
      className="group fixed bottom-5 right-5 z-40 flex flex-row-reverse items-center gap-3"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 ring-4 ring-[#25D366]/20 transition group-hover:scale-105">
        <FaWhatsapp className="text-3xl" />
      </span>
      <span className="hidden sm:block rounded-full bg-white text-navy text-sm font-semibold px-4 py-2 shadow-soft opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">
        {t({ en: "How can we help you?", ur: "ہم آپ کی کیا مدد کر سکتے ہیں؟" })}
      </span>
    </a>
  );
}
