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
function CourseOne() {
  return (
    <div>
      <Navbar />
        <Whatsapp />
      <Nab />
      <PageHero eyebrow="Darul Ifta" title="Ask a Mufti" subtitle="Send your question about worship, family, business or daily life, and receive an answer in the light of the Quran and Sunnah." crumbs={[{label:"Ask Mufti"}]} />

      <MuftiIntro />
      <Form />

      <CtaBand />

      <Footer />
    </div>
  );
}
export default CourseOne;
