import React from "react";
import TopBar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import Whatsapp from "../compunentIndex/Whatsapp";
import Footer from "../compunentIndex/Footer";
import EnrollmentForm from "../compunentIndex/EnrollmentForm";

export default function Enroll() {
  return (
    <div>
      <TopBar />
      <Nab />
      <Whatsapp />
      <EnrollmentForm />
      <Footer />
    </div>
  );
}
