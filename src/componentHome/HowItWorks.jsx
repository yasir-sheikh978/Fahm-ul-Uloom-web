import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { Reveal } from "../compunentIndex/motion";

const STEPS = [
  {
    title: "Fill a one-minute form",
    text: "Tell us about the student, the course you want and the timings that suit you.",
  },
  {
    title: "Take a free trial class",
    text: "We call you on WhatsApp, match you with the right teacher and schedule your trial.",
  },
  {
    title: "Begin your journey",
    text: "Join live classes on Google Meet from home, with monthly progress reports.",
  },
];

export default function HowItWorks() {
  return (
    <section className="paper relative overflow-hidden py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">How It Works</p>
          <h2 className="section-title mt-4">
            Starting is <em>simpler</em> than you think
          </h2>
        </Reveal>

        <div className="relative mt-16 md:mt-20">
          {/* Hand-drawn style path connecting the three steps (draws itself on scroll) */}
          <svg
            className="hidden md:block absolute left-0 right-0 top-10 w-full h-24 text-gold"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M60 50 C 250 -10, 380 110, 600 50 S 950 -10, 1140 50"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="1 0"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </svg>

          <ol className="relative grid md:grid-cols-3 gap-12 md:gap-10">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="relative z-10 inline-flex h-20 w-20 items-center justify-center rounded-full bg-navy text-gold-light font-display italic text-3xl shadow-soft ring-8 ring-cream">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-7 font-display text-2xl md:text-[1.7rem] font-medium text-navy">{s.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed max-w-xs">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2} className="mt-16">
          <Link to="/enroll" className="btn-navy !px-8 !py-4 text-base">
            Book your free trial <FaArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
