import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import TopBar from "../compunentIndex/Navbar";
import Header from "../compunentIndex/nabs";
import Whatsapp from "../compunentIndex/Whatsapp";
import Footer from "../compunentIndex/Footer";
import CtaBand from "../compunentIndex/CtaBand";
import Hero from "../componentHome/Hero";
import Marquee from "../componentHome/Marquee";
import CoursesShowcase from "../componentHome/CoursesShowcase";
import HowItWorks from "../componentHome/HowItWorks";
import WhyUs from "../componentHome/WhyUs";
import Hadith from "../componentHome/long";
import Donate from "../componentHome/Donation";
import ClassInvitePopup from "../componentHome/ClassInvitePopup";
import OnlineClassesPopup from "../componentHome/OnlineClassesPopup";
// Other home popups (swap in when needed): NamaazCoursePopup, IslamicBankingPopup, Promotion

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Index() {
  return (
    <div>
      <ScrollToTop />
      <ClassInvitePopup />
      <OnlineClassesPopup />

      <TopBar />
      <Header />
      <Whatsapp />
      <main>
        <Hero />
        <Marquee />
        <CoursesShowcase />
        <HowItWorks />
        <WhyUs />
        <Hadith />
        <Donate />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
export default Index;
