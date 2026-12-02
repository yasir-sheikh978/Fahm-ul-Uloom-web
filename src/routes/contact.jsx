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
        translated
        eyebrow={{ en: "Get in Touch", ur: "رابطہ کریں" }}
        title={{ en: "Contact Us", ur: "ہم سے رابطہ کریں" }}
        subtitle={{
          en: "Questions about courses, admissions or fees? We are available Monday to Saturday — send a message or reach us on WhatsApp.",
          ur: "کورسز، داخلے یا فیس کے بارے میں سوالات؟ ہم پیر سے ہفتہ تک دستیاب ہیں — پیغام بھیجیں یا واٹس ایپ پر رابطہ کریں۔",
        }}
        crumbs={[{ label: { en: "Contact", ur: "رابطہ" } }]}
      />
      <Form />
      <Footer />
    </div>
  );
}
