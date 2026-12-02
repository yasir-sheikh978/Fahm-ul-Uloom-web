import React from "react";
import post from "../assets/popup/post.jpg";
import CourseCards from "./CourseCards";

const COURSES = [
  {
    img: post,
    closed: true,
    en: {
      name: "Q&A Session on E-Commerce",
      points: [
        "Online trading and marketing",
        "Stock market",
        "Bitcoin and virtual currencies",
        "Drop shipping",
        "Freelancing and commission",
      ],
      duration: "One-day program after Isha (8:15 to 9:45), Saturday 11 January",
    },
    ur: {
      name: "ای کامرس پر سوال و جواب کی نشست",
      points: [
        "آن لائن تجارت اور مارکیٹنگ",
        "اسٹاک مارکیٹ",
        "بٹ کوائن اور ورچوئل کرنسیاں",
        "ڈراپ شپنگ",
        "فری لانسنگ اور کمیشن",
      ],
      duration: "ایک روزہ پروگرام، بعد نمازِ عشاء (۸:۱۵ تا ۹:۴۵)، ہفتہ ۱۱ جنوری",
    },
  },
];

export default function CurrentCourse() {
  return (
    <CourseCards
      title={{ en: "Current Courses", ur: "جاری کورسز" }}
      subtitle={{
        en: "Special sessions and workshops happening right now — open to everyone.",
        ur: "اس وقت جاری خصوصی نشستیں اور ورکشاپس — سب کے لیے کھلی ہیں۔",
      }}
      courses={COURSES}
    />
  );
}
