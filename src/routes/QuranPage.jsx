import React from "react";
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import Footer from "../compunentIndex/Footer";
import "flowbite";
import Quran from "../compunentQuran/Quran";
function CourseOne() {
  return (
    <div>
      <Navbar />
      <Nab />
      <PageHero eyebrow="Al-Quran" title="The Holy Quran" crumbs={[{label:"Quran"}]} />

      <Quran />

      <CtaBand />

      <Footer />
    </div>
  );
}
export default CourseOne;
