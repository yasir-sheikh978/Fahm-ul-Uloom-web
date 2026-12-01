import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import classImg from "../assets/home/Donation.jpg";
import { Reveal, ArchReveal } from "../compunentIndex/motion";

// Names match the enrollment form so "Enroll" pre-selects the course
const COURSES = [
  {
    title: "Qaida Classes for Beginners",
    text: "The Arabic alphabet, correct pronunciation and the first rules of Tajweed.",
    tag: "Beginners",
  },
  {
    title: "Quran Reading (Nazra Quran)",
    text: "Recite the complete Quran fluently, with proper Tajweed and discipline.",
    tag: "Kids & adults",
  },
  {
    title: "Tafseer-e-Quran Course",
    text: "Understand the meaning and message of the Quran — complete and selected Surahs.",
    tag: "Adults",
  },
  {
    title: "Namaz Course",
    text: "Every action and recitation of Salah, learnt correctly, step by step.",
    tag: "Kids & adults",
  },
  {
    title: "Farz Uloom Course",
    text: "The essentials every Muslim must know — beliefs, worship and daily rulings.",
    tag: "Kids & adults",
  },
];

function Row({ index, title, text, tag, to, dark = false }) {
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
        {/* Gold fill that sweeps in from the left on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
        <span
          className={`relative font-display italic text-3xl md:text-4xl w-12 shrink-0 transition-colors duration-500 ${
            dark ? "text-gold-light group-hover:text-navy" : "text-gold-dark group-hover:text-navy"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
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
          className={`relative flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 -rotate-45 group-hover:rotate-0 ${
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
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Our Courses</p>
              <h2 className="section-title mt-4">
                A course for <em>every</em> stage of learning
              </h2>
              <p className="section-lead max-w-md">
                Pick a course and start with a free trial class. Every class is live, and taught
                one-on-one by a qualified teacher.
              </p>
            </Reveal>
            <ArchReveal
              src={classImg}
              alt="Students of our first batch in class"
              className="mt-10 hidden lg:block h-[22rem] max-w-sm shadow-soft"
            />
            <Reveal delay={0.1}>
              <Link to="/courseone" className="btn-outline mt-10">
                All courses &amp; fees <FaArrowRight />
              </Link>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 space-y-3">
          {COURSES.map((c, i) => (
            <Row key={c.title} index={i} {...c} to={`/enroll?course=${encodeURIComponent(c.title)}`} />
          ))}
          <Row
            index={COURSES.length}
            title="Alim Course (Dars-e-Nizami)"
            text="In-depth Islamic scholarship — the full Dars-e-Nizami and a One Year Alim Diploma."
            tag="Long course"
            to="/coursetwo"
            dark
          />
        </ol>
      </div>
    </section>
  );
}
