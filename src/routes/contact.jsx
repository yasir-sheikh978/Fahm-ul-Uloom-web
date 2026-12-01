import React from "react";
import Navbar from "../compunentIndex/Navbar";
import Form from "../compunantContact/ContactForm";
import Whatsapp from "../compunentIndex/Whatsapp";
import Footer from "../compunentIndex/Footer";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";

export default function Contact() {
  return (
    <div>
      <Navbar />
      <Whatsapp />
      <Nab />
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Questions about courses, admissions or fees? We are available Monday to Saturday — send a message or reach us on WhatsApp."
        crumbs={[{ label: "Contact" }]}
      />
      <Form />
      <Footer />
    </div>
  );
}
