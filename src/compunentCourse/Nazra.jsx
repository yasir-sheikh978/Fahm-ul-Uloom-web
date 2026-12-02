import React from "react";
import hafiz from "../assets/courseOne/hafiz.png";
import nazra from "../assets/courseOne/nazra1.jpg";
import norani from "../assets/courseOne/norani.jpg";
import namaz from "../assets/courseOne/namaz.jpg";
import tajheez from "../assets/courseOne/Tajhiz-O-Takfeen.png";
import CourseCards from "./CourseCards";

const WEEKLY = {
  en: "Class 4 days a week — combined and individual classes available",
  ur: "ہفتے میں ۴ دن کلاس — اجتماعی اور انفرادی دونوں کلاسز دستیاب ہیں",
};
const BOTH_AGES = {
  en: "Course for both children and adults",
  ur: "یہ کورس بچوں اور بڑوں دونوں کے لیے ہے",
};

const COURSES = [
  {
    img: norani,
    en: {
      name: "Online Norani Qaida",
      points: [
        "Foundation of Quranic reading",
        "Correct pronunciation and Tajweed",
        "Preparation for Quranic recitation",
        BOTH_AGES.en,
      ],
      duration: WEEKLY.en,
    },
    ur: {
      name: "آن لائن نورانی قاعدہ",
      points: ["قرآن پڑھنے کی بنیاد", "درست تلفظ اور تجوید", "تلاوتِ قرآن کی تیاری", BOTH_AGES.ur],
      duration: WEEKLY.ur,
    },
  },
  {
    img: namaz,
    en: {
      name: "Namaaz Course",
      points: [
        "Learn the accurate postures, words and actions for each part of Namaaz",
        "Understand the deeper meanings and significance of the prayer",
        "Tips for consistency, concentration and devotion in Salah",
        "Opportunities to ask questions and clarify doubts",
      ],
      duration: "Typically completed in 3 to 6 months, with daily classes of 1–2 hours",
    },
    ur: {
      name: "نماز کورس",
      points: [
        "نماز کے ہر رکن کے درست انداز، الفاظ اور حرکات سیکھیں",
        "نماز کے گہرے معانی اور اہمیت کو سمجھیں",
        "نماز میں پابندی، توجہ اور خشوع کے طریقے",
        "سوالات پوچھنے اور شبہات دور کرنے کا موقع",
      ],
      duration: "عام طور پر ۳ سے ۶ ماہ میں مکمل، روزانہ ۱ سے ۲ گھنٹے کی کلاس",
    },
  },
  {
    img: tajheez,
    en: {
      name: "Tajheez o Takfeen Course",
      points: [
        "Correct Islamic method of Ghusl (bathing the deceased)",
        "Proper way of Kafan (shrouding)",
        "Rules of Janazah prayer and burial (Dafan)",
        "A 2-day short course on Google Meet, 3:00 PM to 4:00 PM",
      ],
      duration: "2-day course on 8th & 9th August (Sat & Sun), 3:00 PM to 4:00 PM, via Google Meet",
    },
    ur: {
      name: "تجہیز و تکفین کورس",
      points: [
        "میت کو غسل دینے کا درست اسلامی طریقہ",
        "کفن پہنانے کا صحیح طریقہ",
        "نمازِ جنازہ اور تدفین کے احکام",
        "گوگل میٹ پر دو روزہ مختصر کورس، سہ پہر ۳ سے ۴ بجے تک",
      ],
      duration: "۸ اور ۹ اگست (ہفتہ و اتوار) دو روزہ کورس، سہ پہر ۳ سے ۴ بجے، گوگل میٹ پر",
    },
  },
  {
    img: nazra,
    en: {
      name: "Online Nazra e Quran",
      points: [
        "Proper pronunciation and recitation",
        "Familiarity with the Quranic text",
        "Enhanced focus and discipline",
        BOTH_AGES.en,
      ],
      duration: WEEKLY.en,
    },
    ur: {
      name: "آن لائن ناظرہ قرآن",
      points: ["درست تلفظ اور تلاوت", "قرآنی متن سے واقفیت", "توجہ اور نظم و ضبط میں بہتری", BOTH_AGES.ur],
      duration: WEEKLY.ur,
    },
  },
  {
    img: hafiz,
    en: {
      name: "Online Hifzul Quran",
      points: [
        "Cognitive development",
        "Reward in the Hereafter",
        "Understanding of Islamic teachings",
        BOTH_AGES.en,
      ],
      duration: WEEKLY.en,
    },
    ur: {
      name: "آن لائن حفظ القرآن",
      points: ["ذہنی نشوونما", "آخرت میں اجر", "اسلامی تعلیمات کی سمجھ", BOTH_AGES.ur],
      duration: WEEKLY.ur,
    },
  },
];

export default function Nazra() {
  return (
    <CourseCards
      title={{ en: "Common Courses", ur: "بنیادی کورسز" }}
      subtitle={{
        en: "Our most popular courses for building a strong foundation in Quran and everyday Islamic practice.",
        ur: "قرآن اور روزمرہ دینی عمل کی مضبوط بنیاد کے لیے ہمارے سب سے مقبول کورسز۔",
      }}
      courses={COURSES}
    />
  );
}
