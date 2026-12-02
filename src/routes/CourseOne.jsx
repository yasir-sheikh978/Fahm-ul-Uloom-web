import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import Footer from "../compunentIndex/Footer";
import Whatsapp from "../compunentIndex/Whatsapp";
import ShortCourse from "../compunentCourse/CourseOne/CourseOne";
import Nazra from "../compunentCourse/Nazra";
import Fees from "../compunentCourse/Fees";
import CurrentCourse from "../compunentCourse/CurrentCourse";
import LongCourse from "../compunentCourse/CourseTwo/CourseTwo";
import { useLang } from "../i18n/LanguageContext";

import "flowbite";

// Scrolls to the #hash section (e.g. /courseone#short-courses) or to the top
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

function CourseOne() {
  const { t } = useLang();
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <Whatsapp />
      <Nab />
      <PageHero
        translated
        eyebrow={{ en: "Short Courses", ur: "مختصر کورسز" }}
        title={{ en: "Courses & fee structure", ur: "کورسز اور فیس" }}
        subtitle={{
          en: "Quran, Tajweed, Namaz and focused Islamic courses — live online for children and adults, from $15 a month.",
          ur: "قرآن، تجوید، نماز اور دیگر دینی کورسز — بچوں اور بڑوں کے لیے براہِ راست آن لائن، صرف $15 ماہانہ سے۔",
        }}
        crumbs={[{ label: { en: "Courses", ur: "کورسز" } }]}
      >
        <Link to="/enroll" className="btn-gold">
          {t({ en: "Book a Free Trial", ur: "مفت آزمائشی کلاس بُک کریں" })} <FaArrowRight className="rtl:-scale-x-100" />
        </Link>
        <a href="#short-courses" className="btn-ghost-light">
          {t({ en: "Browse short courses", ur: "مختصر کورسز دیکھیں" })}
        </a>
      </PageHero>
      <Fees />
      <CurrentCourse />
      <Nazra />
      <ShortCourse />
      <LongCourse />
      <CtaBand />
      <Footer />
    </div>
  );
}
export default CourseOne;
