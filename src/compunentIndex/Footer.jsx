import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import logoTwo from "../assets/logo/logoTwo.png";
import { useLang } from "../i18n/LanguageContext";

const WHATSAPP_URL = `https://wa.me/923009214180?text=${encodeURIComponent(
  "Hello, I would like to know more about your services."
)}`;

const COLUMNS = [
  {
    title: { en: "Courses", ur: "کورسز" },
    links: [
      { label: { en: "Short Courses", ur: "مختصر کورسز" }, to: "/courseone" },
      { label: { en: "Long Courses (Alim)", ur: "طویل کورسز (عالم کورس)" }, to: "/coursetwo" },
      { label: { en: "Fee Structure", ur: "فیس کی تفصیل" }, to: "/courseone" },
      { label: { en: "Free Trial Class", ur: "مفت آزمائشی کلاس" }, to: "/enroll" },
    ],
  },
  {
    title: { en: "Academy", ur: "ادارہ" },
    links: [
      { label: { en: "About Us", ur: "ہمارے بارے میں" }, to: "/about" },
      { label: { en: "Our Teachers", ur: "ہمارے اساتذہ" }, to: "/teachers" },
      { label: { en: "Ask Mufti", ur: "مفتی سے پوچھیں" }, to: "/fatwa" },
      { label: { en: "Donation", ur: "عطیات" }, to: "/donation" },
      { label: { en: "Contact", ur: "رابطہ" }, to: "/contact" },
    ],
  },
];

export default function Footer() {
  const { t, root } = useLang();
  return (
    <footer {...root} className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 pattern-stars opacity-50" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <img className="h-10 w-auto brightness-0 invert" src={logoTwo} alt="Fahm-ul-Uloom" />
            <p className="mt-4 text-white/60 leading-relaxed max-w-sm">
              {t({
                en: "Education at your doorstep — bringing authentic Quranic and Islamic education to homes around the world.",
                ur: "تعلیم آپ کی دہلیز پر — مستند قرآنی اور دینی تعلیم دنیا بھر کے گھروں تک۔",
              })}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition"
              >
                <FaWhatsapp />
              </a>
              <a
                href="mailto:fahmululoom@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title.en} className="lg:col-span-2">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-light">{t(col.title)}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label.en}>
                    <Link to={l.to} className="text-white/65 hover:text-white transition">
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-light">
              {t({ en: "Get in touch", ur: "رابطہ کریں" })}
            </p>
            <ul className="mt-4 space-y-3 text-white/65">
              <li>
                <a href="tel:+923009214180" className="flex items-center gap-3 hover:text-white transition">
                  <FaPhone className="text-gold" /> <span dir="ltr">+92 300 9214180</span>
                </a>
              </li>
              <li>
                <a href="tel:+923162331355" className="flex items-center gap-3 hover:text-white transition">
                  <FaPhone className="text-gold" /> <span dir="ltr">+92 316 2331355</span>
                </a>
              </li>
              <li>
                <a href="mailto:fahmululoom@gmail.com" className="flex items-center gap-3 hover:text-white transition break-all">
                  <FaEnvelope className="text-gold shrink-0" /> <span lang="en" dir="ltr">fahmululoom@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaLocationDot className="text-gold" /> {t({ en: "Karachi, Pakistan", ur: "کراچی، پاکستان" })}
              </li>
            </ul>
            <Link to="/enroll" className="btn-gold mt-6 !py-2.5 text-sm">
              {t({ en: "Book a Free Trial Class", ur: "مفت آزمائشی کلاس بُک کریں" })}
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()}{" "}
            {t({ en: "Fahm-ul-Uloom. All rights reserved.", ur: "فہم العلوم۔ جملہ حقوق محفوظ ہیں۔" })}
          </p>
          <Link to="/it" className="hover:text-white transition">
            {t({
              en: "Developed by the IT Department of Fahm-ul-Uloom",
              ur: "تیار کردہ: آئی ٹی ڈیپارٹمنٹ، فہم العلوم",
            })}
          </Link>
        </div>
      </div>
    </footer>
  );
}
