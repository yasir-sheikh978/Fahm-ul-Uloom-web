import React from "react";
import { motion } from "framer-motion";
import {
  FaChalkboardUser,
  FaVenusMars,
  FaClock,
  FaChartLine,
  FaCertificate,
} from "react-icons/fa6";
import { Reveal, Star } from "../compunentIndex/motion";

const EASE = [0.22, 1, 0.36, 1];

function Tile({ className = "", delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-gold/50 hover:bg-white/[0.07] ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-light text-xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
        <Icon />
      </span>
      <h3 className="mt-5 font-display text-xl text-white">{title}</h3>
      <p className="mt-2 text-white/60 leading-relaxed">{text}</p>
    </>
  );
}

// "Bento" grid of reasons to choose the academy, on a dark background
export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
      <div className="absolute inset-0 pattern-stars opacity-60" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow !text-gold-light">Why Fahm-ul-Uloom</p>
          <h2 className="section-title mt-4 !text-white">
            Authentic knowledge, taught with <em className="!text-gold-light">care</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-4 md:auto-rows-[minmax(13rem,auto)]">
          {/* Ayah — the big tile */}
          <Tile className="md:col-span-2 md:row-span-2 flex flex-col justify-between !bg-gold/[0.08]">
            <Star className="absolute -right-20 -top-20 w-80 h-80 text-gold/25 animate-spin-slow" strokeWidth={0.5} />
            <p className="relative text-sm font-semibold uppercase tracking-[0.2em] text-gold-light/80">
              Surah Ta-Ha · 20:114
            </p>
            <div className="relative">
              <p className="font-quran text-5xl md:text-7xl leading-[2.3] pb-4 text-gold-light" dir="rtl">
                وَقُل رَّبِّ زِدْنِي عِلْمًا
              </p>
              <p className="mt-6 font-display italic text-2xl md:text-3xl text-white/90">
                “And say: My Lord, increase me in knowledge.”
              </p>
            </div>
          </Tile>

          <Tile delay={0.1}>
            <Feature icon={FaChalkboardUser} title="Qualified Ulama" text="Teachers grounded in the Quran, Sunnah and correct Tajweed." />
          </Tile>

          <Tile delay={0.15} className="flex flex-col justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-light/80">Fees from</p>
            <div>
              <p className="font-display text-6xl md:text-7xl text-white leading-none">
                $15<span className="text-2xl text-white/50">/mo</span>
              </p>
              <p className="mt-3 text-white/60">Affordable, with discount packages for families.</p>
            </div>
          </Tile>

          <Tile delay={0.2}>
            <Feature icon={FaVenusMars} title="Male & female teachers" text="Choose the teacher that suits your family best." />
          </Tile>

          <Tile delay={0.25}>
            <Feature icon={FaClock} title="Flexible timings" text="Morning to late night — around school, work and time zones." />
          </Tile>

          <Tile delay={0.3} className="md:col-span-4 grid sm:grid-cols-2 gap-8">
            <div>
              <Feature icon={FaChartLine} title="Monthly progress reports" text="Parents always know how their child is doing." />
            </div>
            <div>
              <Feature icon={FaCertificate} title="Certificate on completion" text="Awarded when a course is successfully completed." />
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
