import React from "react";
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import Footer from "../compunentIndex/Footer";
import Form from "../compunentFatwa/FatwaForm";
import MuftiIntro from "../compunentFatwa/MuftiIntro";
import Whatsapp from "../compunentIndex/Whatsapp";

import "flowbite";

function Fatwa() {
  return (
    <div>
      <Navbar />
      <Whatsapp />
      <Nab />
      <PageHero
        translated
        eyebrow={{ en: "Darul Ifta", ur: "دارالافتاء" }}
        title={{ en: "Ask a Mufti", ur: "مفتی صاحب سے پوچھیں" }}
        subtitle={{
          en: "Send your question about worship, family, business or daily life, and receive an answer in the light of the Quran and Sunnah.",
          ur: "عبادات، گھریلو معاملات، کاروبار یا روزمرہ زندگی سے متعلق اپنا سوال بھیجیں، اور قرآن و سنت کی روشنی میں جواب حاصل کریں۔",
        }}
        crumbs={[{ label: { en: "Ask Mufti", ur: "دارالافتاء" } }]}
      />
      <MuftiIntro />
      <Form />
      <CtaBand />
      <Footer />
    </div>
  );
}
export default Fatwa;
