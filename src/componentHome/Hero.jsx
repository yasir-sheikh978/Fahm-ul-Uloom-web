import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import heroImg from "../assets/home/online.jpg";
import { WordsUp, Star } from "../compunentIndex/motion";
import { useLang } from "../i18n/LanguageContext";

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

// Heading lines; the third one is the gold italic accent
const LINES = {
  en: ["Learn the Quran", "from home,", "with teachers", "who care."],
  ur: ["گھر بیٹھے", "قرآن سیکھیں،", "مخلص اساتذہ", "کے ساتھ۔"],
};

export default function Hero() {
  const { t, root, lang, isUr } = useLang();
  const lines = LINES[lang];

  return (
    <section {...root} className="paper relative overflow-hidden">
      {/* Huge faint "Iqra" calligraphy behind the text */}
      <motion.p
        aria-hidden="true"
        lang="ar"
        dir="rtl"
        className="pointer-events-none select-none absolute -top-10 -left-6 md:left-4 font-quran text-[11rem] md:text-[17rem] leading-none text-gold/[0.12]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: EASE }}
      >
        اقْرَأْ
      </motion.p>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.p {...fadeUp(0.1)} className="eyebrow">
            {t({ en: "Online Quran Academy · Admissions Open", ur: "آن لائن قرآن اکیڈمی · داخلے جاری ہیں" })}
          </motion.p>

          <h1
            key={lang}
            className={`mt-6 font-display font-medium tracking-tight text-navy ${
              isUr
                ? "text-[2.4rem] sm:text-5xl lg:text-[3.9rem]"
                : "text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[5.2rem]"
            }`}
          >
            <WordsUp text={lines[0]} delay={0.15} />
            <br />
            <WordsUp text={lines[1]} delay={0.35} />
            <br />
            <WordsUp text={lines[2]} delay={0.55} className="italic font-normal text-gold-dark" />
            <br />
            <WordsUp text={lines[3]} delay={0.75} />
          </h1>

          <motion.p {...fadeUp(1.0)} className="mt-8 text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
            {t({
              en: "Live one-on-one classes for children and adults — from the first letters of the Qaida to Tafseer, Namaz and the complete Alim course.",
              ur: "بچوں اور بڑوں کے لیے براہِ راست ون آن ون کلاسز — قاعدے کے پہلے حروف سے لے کر تفسیر، نماز اور مکمل عالم کورس تک۔",
            })}
          </motion.p>

          <motion.div {...fadeUp(1.15)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/enroll" className="btn-gold !px-8 !py-4 text-base">
              {t({ en: "Book a free trial class", ur: "مفت آزمائشی کلاس بُک کریں" })}{" "}
              <FaArrowRight className="rtl:-scale-x-100" />
            </Link>
            <Link to="/courseone" className="group inline-flex items-center gap-2 font-semibold text-navy">
              <span className="relative">
                {t({ en: "Explore courses", ur: "کورسز دیکھیں" })}
                <span className="absolute left-0 -bottom-1 h-px w-full origin-left rtl:origin-right scale-x-100 bg-navy transition-transform duration-500 group-hover:scale-x-0" />
              </span>
              <FaArrowRight className="text-sm transition-transform rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </motion.div>

          <motion.ul
            {...fadeUp(1.3)}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600"
          >
            <li>{t({ en: "One-on-one classes", ur: "ون آن ون کلاسز" })}</li>
            <li className="text-gold" aria-hidden="true">✦</li>
            <li>{t({ en: "Male & female teachers", ur: "مرد و خواتین اساتذہ" })}</li>
            <li className="text-gold" aria-hidden="true">✦</li>
            <li>{t({ en: "Flexible timings", ur: "اوقات میں سہولت" })}</li>
          </motion.ul>
        </div>

        {/* Arch photo */}
        <div className="lg:col-span-5 relative mx-auto w-full max-w-[26rem]">
          <Star className="absolute -top-16 -right-16 w-72 h-72 text-gold/40 animate-spin-slow" strokeWidth={0.6} />
          <Star className="absolute -bottom-10 -left-14 w-40 h-40 text-navy/15 animate-spin-slower" strokeWidth={1} />

          <motion.div
            className="absolute inset-0 translate-x-4 translate-y-4 arch border border-gold/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            aria-hidden="true"
          />
          <motion.div
            className="relative arch overflow-hidden aspect-[4/5] shadow-soft bg-navy"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
          >
            <motion.img
              src={heroImg}
              alt="A student attending a live online Islamic class"
              className="h-full w-full object-cover object-[30%_center]"
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, delay: 0.3, ease: EASE }}
            />
          </motion.div>

          {/* Floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: EASE }}
            className="absolute top-16 -left-6 sm:-left-12"
          >
            <div className="animate-bob rounded-2xl bg-white px-4 py-3 shadow-soft flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>
              <span className="text-sm font-semibold text-navy">
                {t({ en: "Live class on Google Meet", ur: "گوگل میٹ پر براہِ راست کلاس" })}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.7, ease: EASE }}
            className="absolute bottom-10 -right-4 sm:-right-10"
          >
            <div className="animate-bob [animation-delay:1.5s] rounded-2xl bg-navy text-white px-5 py-4 shadow-soft">
              <p className="font-display text-2xl leading-none text-gold-light">{t({ en: "Free", ur: "مفت" })}</p>
              <p className="mt-1 text-xs text-white/70">{t({ en: "first trial class", ur: "پہلی آزمائشی کلاس" })}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
