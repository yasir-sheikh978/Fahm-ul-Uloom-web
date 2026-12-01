import React,{useEffect} from "react";
import {useLocation } from 'react-router-dom';
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import Footer from "../compunentIndex/Footer";
import Fees from "../compunentCourse/Fees";
import LongCourse from "../compunentCourse/CourseTwo/CourseTwo";
import Nazra from "../compunentCourse/Nazra";
import Whatsapp from "../compunentIndex/Whatsapp";

// import Detail from "../compunentCourse/CourseOne/Detail";
// import Course from "../compunentCourse/Course";

import "flowbite";
function CourseTwo() {

  const ScrollToTop = () => {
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
    }, [location]);  // This runs every time the route changes
  
    return null;
  }; 
  return (
    <div>
      <ScrollToTop />
      <Navbar />
        <Whatsapp />
      <Nab />
      <PageHero eyebrow="Long Courses" title="Become an Alim" subtitle="Multi-year programs in Islamic scholarship — the complete Dars-e-Nizami and a One Year Alim Diploma, taught by qualified Ulama." crumbs={[{label:"Courses", to:"/courseone"},{label:"Long Courses"}]}><a href="#long-courses" className="btn-gold">View programs <FaArrowRight /></a><Link to="/contact" className="btn-ghost-light">Ask a question</Link></PageHero>
      {/* <Detail /> */}
      <Fees />
      <Nazra />

      <LongCourse />

      <CtaBand />

      <Footer />
    </div>
  );
}
export default CourseTwo;
