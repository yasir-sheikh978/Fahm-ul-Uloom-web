import React from "react";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_URL = `https://wa.me/923009214180?text=${encodeURIComponent(
  "Hello, I would like to know more about your services."
)}`;

// Floating WhatsApp button (bottom-right on every page)
export default function Whatsapp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3"
    >
      <span className="hidden sm:block rounded-full bg-white text-navy text-sm font-semibold px-4 py-2 shadow-soft opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">
        How can we help you?
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 ring-4 ring-[#25D366]/20 transition group-hover:scale-105">
        <FaWhatsapp className="text-3xl" />
      </span>
    </a>
  );
}
