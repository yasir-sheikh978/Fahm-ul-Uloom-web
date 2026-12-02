import React from "react";
import darsNizami from "../../assets/coursetwo/alim.jpg";
import alim from "../../assets/coursetwo/alimtwo.jpg";
import CourseCards from "../CourseCards";

const COURSES = [
  {
    img: darsNizami,
    en: {
      name: "Dars e Nizami (Alim Course)",
      points: [
        "Study Quran, Hadith, Fiqh and other key subjects in depth",
        "Learn the Arabic language to access Islamic texts directly",
        "Gain skills to apply Islamic principles in modern contexts",
        "Regular assessments and a certificate upon completion",
      ],
      duration: "Completed in 6 years, with daily classes of 1–2 hours",
    },
    ur: {
      name: "درسِ نظامی (عالم کورس)",
      points: [
        "قرآن، حدیث، فقہ اور دیگر اہم مضامین کا گہرا مطالعہ",
        "دینی کتب کو براہِ راست سمجھنے کے لیے عربی زبان",
        "جدید حالات میں اسلامی اصولوں کے اطلاق کی مہارت",
        "باقاعدہ امتحانات اور تکمیل پر سند",
      ],
      duration: "۶ سال میں مکمل، روزانہ ۱ سے ۲ گھنٹے کی کلاس",
    },
  },
  {
    img: alim,
    en: {
      name: "One Year Alim Diploma",
      points: [
        "Comprehensive understanding",
        "Gain insights on how Quranic teachings apply to modern life",
        "Access to notes, translations and reference materials for further study",
        "Opportunities to ask questions",
      ],
      duration: "Typically completed in 3 to 6 months, with daily classes of 1–2 hours",
    },
    ur: {
      name: "ایک سالہ عالم ڈپلومہ",
      points: [
        "دین کی جامع سمجھ",
        "قرآنی تعلیمات کا آج کی زندگی پر اطلاق",
        "مزید مطالعے کے لیے نوٹس، تراجم اور حوالہ جاتی مواد",
        "سوالات پوچھنے کا موقع",
      ],
      duration: "عام طور پر ۳ سے ۶ ماہ میں مکمل، روزانہ ۱ سے ۲ گھنٹے کی کلاس",
    },
  },
];

export default function LongCourses() {
  return (
    <CourseCards
      id="long-courses"
      title={{ en: "Long Courses", ur: "طویل کورسز" }}
      subtitle={{
        en: "In-depth, multi-year programs for students seeking a deep, scholarly grounding in Islamic sciences.",
        ur: "دینی علوم میں گہری اور علمی بنیاد چاہنے والے طلبہ کے لیے کئی سالہ تفصیلی پروگرام۔",
      }}
      courses={COURSES}
    />
  );
}
