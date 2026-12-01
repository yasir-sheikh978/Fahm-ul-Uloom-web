import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { Reveal, Star } from "../compunentIndex/motion";

const POINTS = [
  "Quality Quran and Islamic education for underprivileged children",
  "Support for qualified teachers and our growing institute",
  "Knowledge that keeps benefiting — a true sadaqah jariyah",
];

const Bannersection = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Calligraphy in an arch */}
        <div className="lg:col-span-5 relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 translate-x-4 translate-y-4 arch border border-gold/60" aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative arch aspect-[4/5] overflow-hidden bg-navy shadow-soft flex flex-col items-center justify-center text-center px-8"
          >
            <div className="absolute inset-0 pattern-stars" aria-hidden="true" />
            <Star className="absolute w-[130%] h-[130%] text-gold/20 animate-spin-slow" strokeWidth={0.4} />
            <p className="relative font-quran text-6xl md:text-7xl leading-[1.6] text-gold-light" dir="rtl">
              صَدَقَةٌ جَارِيَةٌ
            </p>
            <p className="relative mt-4 font-display italic text-xl text-white/85">Sadaqah Jariyah</p>
            <p className="relative mt-1 text-sm text-white/50">Charity that never stops giving</p>
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">Support Our Mission</p>
            <h2 className="section-title mt-4">
              Help a student <em>learn</em> the Quran
            </h2>
            <p className="section-lead max-w-xl">
              Our first batch is already learning Sarf (Arabic grammar) in class. Your donation helps
              us teach more students like them and grow the institute.
            </p>
          </Reveal>
          <ul className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
            {POINTS.map((p, i) => (
              <Reveal key={p} as="li" delay={0.1 + i * 0.08} className="flex items-center gap-5 py-5">
                <span className="font-display italic text-2xl text-gold-dark w-8">{i + 1}.</span>
                <span className="text-lg text-slate-700">{p}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <Link to="/donation" className="btn-gold mt-10 !px-8 !py-4 text-base">
              Donate now <FaArrowRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Bannersection;
