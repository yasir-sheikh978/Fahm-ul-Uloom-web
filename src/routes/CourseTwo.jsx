import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import Footer from "../compunentIndex/Footer";
import Fees from "../compunentCourse/Fees";
import LongCourse from "../compunentCourse/CourseTwo/CourseTwo";
import Nazra from "../compunentCourse/Nazra";
import Whatsapp from "../compunentIndex/Whatsapp";
import { useLang } from "../i18n/LanguageContext";

import "flowbite";

// Scrolls to the #hash section (e.g. /coursetwo#long-courses) or to the top
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function CourseTwo() {
  const { t } = useLang();
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <Whatsapp />
      <Nab />
      <PageHero
        translated
        eyebrow={{ en: "Long Courses", ur: "طویل کورسز" }}
        title={{ en: "Become an Alim", ur: "عالمِ دین بنیں" }}
        subtitle={{
          en: "Multi-year programs in Islamic scholarship — the complete Dars-e-Nizami and a One Year Alim Diploma, taught by qualified Ulama.",
          ur: "دینی علوم کے کئی سالہ پروگرام — مکمل درسِ نظامی اور ایک سالہ عالم ڈپلومہ، مستند علمائے کرام کی زیرِ نگرانی۔",
        }}
        crumbs={[
          { label: { en: "Courses", ur: "کورسز" }, to: "/courseone" },
          { label: { en: "Long Courses", ur: "طویل کورسز" } },
        ]}
      >
        <a href="#long-courses" className="btn-gold">
          {t({ en: "View programs", ur: "پروگرام دیکھیں" })} <FaArrowRight className="rtl:-scale-x-100" />
        </a>
        <Link to="/contact" className="btn-ghost-light">
          {t({ en: "Ask a question", ur: "سوال پوچھیں" })}
        </Link>
      </PageHero>
      <Fees />
      <Nazra />
      <LongCourse />
      <CtaBand />
      <Footer />
    </div>
  );
}
export default CourseTwo;
