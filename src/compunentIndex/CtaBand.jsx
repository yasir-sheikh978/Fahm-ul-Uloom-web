import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { Reveal, Star } from "./motion";
import { useLang } from "../i18n/LanguageContext";

// Closing call-to-action shown above the footer on most pages
export default function CtaBand() {
  const { t, root } = useLang();
  const whatsapp = `https://wa.me/923009214180?text=${encodeURIComponent(
    t({
      en: "Assalam-o-Alaikum! I would like to know more about your online classes.",
      ur: "السلام علیکم! میں آپ کی آن لائن کلاسز کے بارے میں معلومات چاہتا/چاہتی ہوں۔",
    })
  )}`;

  return (
    <section {...root} className="paper px-5 sm:px-6 py-20 md:py-24">
      <Reveal className="relative overflow-hidden max-w-6xl mx-auto rounded-[2rem] bg-navy px-7 py-14 md:px-16 md:py-20 text-white">
        <div className="absolute inset-0 pattern-stars" aria-hidden="true" />
        <Star className="absolute -right-24 -bottom-24 w-96 h-96 text-gold/30 animate-spin-slow" strokeWidth={0.5} />
        <Star className="absolute -left-10 -top-10 w-40 h-40 text-gold/20 animate-spin-slower" strokeWidth={0.8} />
        <div className="relative max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            {t({ en: "Your journey of knowledge", ur: "علم کا سفر" })}{" "}
            <em className="italic font-normal text-gold-light">
              {t({ en: "begins today.", ur: "آج ہی شروع کریں۔" })}
            </em>
          </h2>
          <p className="mt-5 text-white/70 text-lg max-w-xl">
            {t({
              en: "Book a free trial class — we'll contact you on WhatsApp and match you with the right teacher.",
              ur: "مفت آزمائشی کلاس بُک کریں — ہم واٹس ایپ پر آپ سے رابطہ کر کے آپ کے لیے موزوں استاد کا انتخاب کریں گے۔",
            })}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link to="/enroll" className="btn-gold !px-8 !py-4 text-base">
              {t({ en: "Book a free trial", ur: "مفت کلاس بُک کریں" })} <FaArrowRight className="rtl:-scale-x-100" />
            </Link>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost-light !px-8 !py-4 text-base">
              <FaWhatsapp className="text-lg" /> {t({ en: "WhatsApp us", ur: "واٹس ایپ کریں" })}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
