import React,{useEffect} from "react";
import {useLocation } from 'react-router-dom';
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import PageHero from "../compunentIndex/PageHero";
import CtaBand from "../compunentIndex/CtaBand";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import Footer from "../compunentIndex/Footer";
// import Detail from "../compunentCourse/CourseOne/Detail";
import ShortCourse from "../compunentCourse/CourseOne/CourseOne";
import Nazra from "../compunentCourse/Nazra";
import Fees from "../compunentCourse/Fees";
import Whatsapp from "../compunentIndex/Whatsapp";
import CurrentCourse from '../compunentCourse/CurrentCourse'
import LongCourse from '../compunentCourse/CourseTwo/CourseTwo'

import "flowbite";
function CourseOne() {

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
      <PageHero eyebrow="Short Courses" title="Courses & fee structure" subtitle="Quran, Tajweed, Namaz and focused Islamic courses — live online for children and adults, from $15 a month." crumbs={[{label:"Courses"}]}><Link to="/enroll" className="btn-gold">Book a Free Trial <FaArrowRight /></Link><a href="#short-courses" className="btn-ghost-light">Browse short courses</a></PageHero>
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
