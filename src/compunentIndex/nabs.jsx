import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaXmark, FaChevronDown, FaHeart } from "react-icons/fa6";
import logo from "../assets/logo/logoOne.png";
import { useLang } from "../i18n/LanguageContext";

const NAV = [
  { label: { en: "Home", ur: "ہوم" }, to: "/" },
  { label: { en: "About", ur: "ہمارے بارے میں" }, to: "/about" },
  {
    label: { en: "Courses", ur: "کورسز" },
    children: [
      {
        label: { en: "Short Courses", ur: "مختصر کورسز" },
        to: "/courseone",
        note: { en: "Qaida, Nazra, Tajweed, Namaz & more", ur: "قاعدہ، ناظرہ، تجوید، نماز اور مزید" },
      },
      {
        label: { en: "Long Courses", ur: "طویل کورسز" },
        to: "/coursetwo",
        note: { en: "Dars-e-Nizami & Alim Diploma", ur: "درسِ نظامی اور عالم ڈپلومہ" },
      },
    ],
  },
  { label: { en: "Ask Mufti", ur: "مفتی سے پوچھیں" }, to: "/fatwa" },
  {
    label: { en: "Our Team", ur: "ہماری ٹیم" },
    children: [
      {
        label: { en: "Our Teachers", ur: "ہمارے اساتذہ" },
        to: "/teachers",
        note: { en: "Ulama & Quran teachers", ur: "علمائے کرام اور قرآن کے اساتذہ" },
      },
      {
        label: { en: "IT Team", ur: "آئی ٹی ٹیم" },
        to: "/it",
        note: { en: "The people behind the website", ur: "ویب سائٹ بنانے والی ٹیم" },
      },
    ],
  },
  { label: { en: "Contact", ur: "رابطہ" }, to: "/contact" },
];

// Underline grows from the start edge on hover / stays for the active page
const linkBase =
  "relative px-3 py-2 text-[15px] font-semibold transition-colors hover:text-navy after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold after:origin-left rtl:after:origin-right after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100";

function Dropdown({ item, t }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();
  const active = item.children.some((c) => location.pathname === c.to);

  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`${linkBase} inline-flex items-center gap-1.5 ${active ? "text-navy" : "text-slate-600"}`}
      >
        {t(item.label)}
        <FaChevronDown className={`text-[10px] transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 z-50">
          <div className="card p-2">
            {item.children.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 hover:bg-cream transition"
              >
                <span className="block font-semibold text-navy">{t(c.label)}</span>
                <span className="block text-sm text-slate-500">{t(c.note)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Main site header (sticky). Used on every page as <Nab />.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, root } = useLang();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      {...root}
      className={`sticky top-0 z-40 bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-soft" : "border-b border-navy/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Fahm-ul-Uloom home" className="shrink-0">
          <img src={logo} alt="Fahm-ul-Uloom Academy" className="h-7 sm:h-9 md:h-11 w-auto" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.children ? (
              <Dropdown key={item.label.en} item={item} t={t} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? "text-navy after:scale-x-100" : "text-slate-600"}`
                }
              >
                {t(item.label)}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/donation" className="hidden sm:inline-flex btn-outline !px-4 !py-2.5 text-sm">
            <FaHeart className="text-gold-dark" /> {t({ en: "Donate", ur: "عطیہ دیں" })}
          </Link>
          <Link to="/enroll" className="btn-gold !px-4 sm:!px-5 !py-2 sm:!py-2.5 text-sm whitespace-nowrap">
            <span className="sm:hidden">{t({ en: "Free Trial", ur: "مفت کلاس" })}</span>
            <span className="hidden sm:inline">{t({ en: "Free Trial Class", ur: "مفت آزمائشی کلاس" })}</span>
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden w-10 h-10 -me-2 inline-flex items-center justify-center rounded-lg text-navy hover:bg-navy/5"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaXmark className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="lg:hidden border-t border-navy/5 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label.en} className="py-2">
                  <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t(item.label)}
                  </p>
                  {item.children.map((c) => (
                    <NavLink
                      key={c.to}
                      to={c.to}
                      className={({ isActive }) =>
                        `block px-3 py-2.5 rounded-lg font-semibold ${isActive ? "bg-cream text-navy" : "text-slate-700"}`
                      }
                    >
                      {t(c.label)}
                    </NavLink>
                  ))}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg font-semibold ${isActive ? "bg-cream text-navy" : "text-slate-700"}`
                  }
                >
                  {t(item.label)}
                </NavLink>
              )
            )}
            <div className="grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-navy/5">
              <Link to="/donation" className="btn-outline !py-2.5 text-sm">
                <FaHeart className="text-gold-dark" /> {t({ en: "Donate", ur: "عطیہ دیں" })}
              </Link>
              <Link to="/meeting-management" className="btn-outline !py-2.5 text-sm">
                {t({ en: "Admin", ur: "ایڈمن" })}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
