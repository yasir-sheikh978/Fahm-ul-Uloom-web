import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import classImg from "../assets/home/Donation.jpg";
import { Reveal, ArchReveal } from "../compunentIndex/motion";
import { useLang } from "../i18n/LanguageContext";

// `course` is the English name sent to the enrollment form (keeps the data in English)
const COURSES = [
  {
    course: "Qaida Classes for Beginners",
    title: { en: "Qaida Classes for Beginners", ur: "ابتدائی قاعدہ کلاسز" },
    text: {
      en: "The Arabic alphabet, correct pronunciation and the first rules of Tajweed.",
      ur: "عربی حروفِ تہجی، درست تلفظ اور تجوید کے ابتدائی قواعد۔",
    },
    tag: { en: "Beginners", ur: "ابتدائی" },
  },
  {
    course: "Quran Reading (Nazra Quran)",
    title: { en: "Quran Reading (Nazra Quran)", ur: "ناظرہ قرآن" },
    text: {
      en: "Recite the complete Quran fluently, with proper Tajweed and discipline.",
      ur: "تجوید کے ساتھ روانی سے مکمل قرآنِ پاک کی تلاوت سیکھیں۔",
    },
    tag: { en: "Kids & adults", ur: "بچے اور بڑے" },
  },
  {
    course: "Tafseer-e-Quran Course",
    title: { en: "Tafseer-e-Quran Course", ur: "تفسیرِ قرآن کورس" },
    text: {
      en: "Understand the meaning and message of the Quran — complete and selected Surahs.",
      ur: "قرآن کے معانی اور پیغام کو سمجھیں — مکمل اور منتخب سورتیں۔",
    },
    tag: { en: "Adults", ur: "بالغان" },
  },
  {
    course: "Namaz Course",
    title: { en: "Namaz Course", ur: "نماز کورس" },
    text: {
      en: "Every action and recitation of Salah, learnt correctly, step by step.",
      ur: "نماز کا ہر عمل اور ہر قراءت، مرحلہ وار اور درست طریقے سے۔",
    },
    tag: { en: "Kids & adults", ur: "بچے اور بڑے" },
  },
  {
    course: "Farz Uloom Course",
    title: { en: "Farz Uloom Course", ur: "فرض علوم کورس" },
    text: {
      en: "The essentials every Muslim must know — beliefs, worship and daily rulings.",
      ur: "ہر مسلمان کے لیے لازمی علم — عقائد، عبادات اور روزمرہ کے مسائل۔",
    },
    tag: { en: "Kids & adults", ur: "بچے اور بڑے" },
  },
];

const URDU_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const num = (n, isUr) => {
  const s = String(n).padStart(2, "0");
  // No leading zero in Urdu — ۰ looks like a dot
  return isUr ? String(n).replace(/\d/g, (d) => URDU_DIGITS[d]) : s;
};

function Row({ index, title, text, tag, to, dark = false, isUr }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={to}
        className={`group relative flex items-center gap-5 md:gap-8 overflow-hidden rounded-2xl px-5 md:px-7 py-6 md:py-7 border transition-colors duration-500 ${
          dark ? "bg-navy border-navy text-white" : "bg-white border-navy/10 text-navy"
        }`}
      >
        {/* Gold fill that sweeps in from the start edge on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left rtl:origin-right scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
        <span
          className={`relative font-display italic text-3xl md:text-4xl w-12 shrink-0 transition-colors duration-500 ${
            dark ? "text-gold-light group-hover:text-navy" : "text-gold-dark group-hover:text-navy"
          }`}
        >
          {num(index + 1, isUr)}
        </span>
        <span className="relative flex-1 min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-xl md:text-2xl font-medium transition-colors duration-500 group-hover:text-navy">
              {title}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider transition-colors duration-500 ${
                dark ? "bg-white/10 text-gold-light group-hover:bg-navy/10 group-hover:text-navy" : "bg-cream text-slate-500 group-hover:bg-white/50 group-hover:text-navy"
              }`}
            >
              {tag}
            </span>
          </span>
          <span
            className={`mt-1 block text-sm md:text-base leading-relaxed transition-colors duration-500 ${
              dark ? "text-white/65 group-hover:text-navy/80" : "text-slate-500 group-hover:text-navy/80"
            }`}
          >
            {text}
          </span>
        </span>
        <span
          className={`relative flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 -rotate-45 group-hover:rotate-0 rtl:rotate-[225deg] rtl:group-hover:rotate-180 ${
            dark ? "border-white/30 group-hover:border-navy group-hover:bg-navy group-hover:text-gold-light" : "border-navy/20 group-hover:border-navy group-hover:bg-navy group-hover:text-gold-light"
          }`}
        >
          <FaArrowRight className="text-sm" />
        </span>
      </Link>
    </motion.li>
  );
}

export default function CoursesShowcase() {
  const { t, root, isUr } = useLang();
  return (
    <section {...root} className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">{t({ en: "Our Courses", ur: "ہمارے کورسز" })}</p>
              <h2 className="section-title mt-4">
                {isUr ? (
                  <>
                    سیکھنے کے <em>ہر</em> مرحلے کے لیے کورس
                  </>
                ) : (
                  <>
                    A course for <em>every</em> stage of learning
                  </>
                )}
              </h2>
              <p className="section-lead max-w-md">
                {t({
                  en: "Pick a course and start with a free trial class. Every class is live, and taught one-on-one by a qualified teacher.",
                  ur: "کورس منتخب کریں اور مفت آزمائشی کلاس سے آغاز کریں۔ ہر کلاس براہِ راست اور ون آن ون ہوتی ہے، جسے ایک مستند استاد پڑھاتے ہیں۔",
                })}
              </p>
            </Reveal>
            <ArchReveal
              src={classImg}
              alt="Students of our first batch in class"
              className="mt-10 hidden lg:block h-[22rem] max-w-sm shadow-soft"
            />
            <Reveal delay={0.1}>
              <Link to="/courseone" className="btn-outline mt-10">
                {t({ en: "All courses & fees", ur: "تمام کورسز اور فیس" })} <FaArrowRight className="rtl:-scale-x-100" />
              </Link>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 space-y-3">
          {COURSES.map((c, i) => (
            <Row
              key={c.course}
              index={i}
              isUr={isUr}
              title={t(c.title)}
              text={t(c.text)}
              tag={t(c.tag)}
              to={`/enroll?course=${encodeURIComponent(c.course)}`}
            />
          ))}
          <Row
            index={COURSES.length}
            isUr={isUr}
            title={t({ en: "Alim Course (Dars-e-Nizami)", ur: "عالم کورس (درسِ نظامی)" })}
            text={t({
              en: "In-depth Islamic scholarship — the full Dars-e-Nizami and a One Year Alim Diploma.",
              ur: "گہرا دینی علم — مکمل درسِ نظامی اور ایک سالہ عالم ڈپلومہ۔",
            })}
            tag={t({ en: "Long course", ur: "طویل کورس" })}
            to="/coursetwo"
            dark
          />
        </ol>
      </div>
    </section>
  );
}
