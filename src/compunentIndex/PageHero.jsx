import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { WordsUp, Star } from "./motion";

const EASE = [0.22, 1, 0.36, 1];

// Banner at the top of inner pages (replaces the old image slider).
// `crumbs` is an optional list of { label, to } shown above the title.
export default function PageHero({ eyebrow, title, subtitle, crumbs = [], children }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 pattern-stars opacity-70" aria-hidden="true" />
      <Star className="absolute -right-24 -top-24 w-[26rem] h-[26rem] text-gold/25 animate-spin-slow" strokeWidth={0.5} />
      <Star className="absolute right-1/4 -bottom-20 w-56 h-56 text-gold/10 animate-spin-slower" strokeWidth={0.8} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-16 md:py-24">
        {crumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/55"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-gold-light">Home</Link>
            {crumbs.map((c) => (
              <React.Fragment key={c.label}>
                <span aria-hidden="true" className="text-gold/70">✦</span>
                {c.to ? (
                  <Link to={c.to} className="hover:text-gold-light">{c.label}</Link>
                ) : (
                  <span className="text-white/85">{c.label}</span>
                )}
              </React.Fragment>
            ))}
          </motion.nav>
        )}
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="eyebrow !text-gold-light"
          >
            {eyebrow}
          </motion.p>
        )}
        <h1 className="mt-4 font-display text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.02] max-w-4xl">
          <WordsUp text={title} delay={0.15} />
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="mt-6 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
