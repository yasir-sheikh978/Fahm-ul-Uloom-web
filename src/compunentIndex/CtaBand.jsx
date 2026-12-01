import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { Reveal, Star } from "./motion";

const WHATSAPP_URL = `https://wa.me/923009214180?text=${encodeURIComponent(
  "Assalam-o-Alaikum! I would like to know more about your online classes."
)}`;

// Closing call-to-action shown above the footer on most pages
export default function CtaBand({
  title = "Your journey of knowledge",
  accent = "begins today.",
  text = "Book a free trial class — we'll contact you on WhatsApp and match you with the right teacher.",
}) {
  return (
    <section className="paper px-5 sm:px-6 py-20 md:py-24">
      <Reveal className="relative overflow-hidden max-w-6xl mx-auto rounded-[2rem] bg-navy px-7 py-14 md:px-16 md:py-20 text-white">
        <div className="absolute inset-0 pattern-stars" aria-hidden="true" />
        <Star className="absolute -right-24 -bottom-24 w-96 h-96 text-gold/30 animate-spin-slow" strokeWidth={0.5} />
        <Star className="absolute -left-10 -top-10 w-40 h-40 text-gold/20 animate-spin-slower" strokeWidth={0.8} />
        <div className="relative max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            {title} <em className="italic font-normal text-gold-light">{accent}</em>
          </h2>
          <p className="mt-5 text-white/70 text-lg max-w-xl">{text}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link to="/enroll" className="btn-gold !px-8 !py-4 text-base">
              Book a free trial <FaArrowRight />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-light !px-8 !py-4 text-base">
              <FaWhatsapp className="text-lg" /> WhatsApp us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
