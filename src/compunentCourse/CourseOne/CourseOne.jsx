import React from "react";
import tajweed from "../../assets/courseOne/tajweed.jpg";
import tijarat from "../../assets/courseOne/tijarat.jpg";
import bank from "../../assets/courseOne/bank.jpg";
import aqaid from "../../assets/courseOne/aqaid.jpg";
import ilhad from "../../assets/courseOne/ilhad.jpg";
import ramzan from "../../assets/courseOne/ramzan.jpg";
import nabuwat from "../../assets/courseOne/nabuwat.jpg";
import seerat from "../../assets/courseOne/seerat.jpg";
import qurbani from "../../assets/courseOne/qurbani.jpg";
import quran from "../../assets/courseOne/quran.png";
import hadees from "../../assets/courseOne/hadees.jpg";
import CourseCards from "../CourseCards";

const USUAL = {
  en: "Typically completed in 3 to 6 months, with daily classes of 1–2 hours",
  ur: "عام طور پر ۳ سے ۶ ماہ میں مکمل، روزانہ ۱ سے ۲ گھنٹے کی کلاس",
};

const COURSES = [
  {
    img: tajweed,
    en: {
      name: "Tajweed e Quran Course",
      points: [
        "Method of reading the Holy Quran with proper Makharij",
        "Rules of Waqf and Ibtida",
        "Pleasing to Allah",
        "Preserves the meaning",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "تجوید القرآن کورس",
      points: [
        "قرآنِ پاک کو درست مخارج کے ساتھ پڑھنے کا طریقہ",
        "وقف اور ابتدا کے احکام",
        "اللہ تعالیٰ کی رضا کا ذریعہ",
        "معانی کی حفاظت",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: quran,
    en: {
      name: "Tafseer e Quran Course",
      points: [
        "Comprehensive understanding",
        "Gain insights on how Quranic teachings apply to modern life",
        "Access to notes, translations and reference materials for further study",
        "Opportunities to ask questions",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "تفسیرِ قرآن کورس",
      points: [
        "قرآن کی جامع سمجھ",
        "قرآنی تعلیمات کا آج کی زندگی پر اطلاق",
        "مزید مطالعے کے لیے نوٹس، تراجم اور حوالہ جاتی مواد",
        "سوالات پوچھنے کا موقع",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: hadees,
    en: {
      name: "Hadees e Rasool Course",
      points: [
        "Learn the meanings, context and wisdom behind various ahadith",
        "Understand how to apply the Prophet's teachings to modern life",
        "Access to notes, references and historical context",
        "Ask questions for deeper understanding",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "حدیثِ رسول ﷺ کورس",
      points: [
        "مختلف احادیث کے معانی، پس منظر اور حکمت",
        "نبی کریم ﷺ کی تعلیمات کا آج کی زندگی پر اطلاق",
        "نوٹس، حوالہ جات اور تاریخی پس منظر",
        "گہری سمجھ کے لیے سوالات کا موقع",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: tijarat,
    en: {
      name: "Ahkam-e-Tijarat",
      points: [
        "Introduction to Islamic business ethics",
        "Halal and Haram in trade",
        "Riba (interest)",
        "Islamic contracts: Murabaha, Mudarabah, Musharakah",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "احکامِ تجارت کورس",
      points: [
        "اسلامی کاروباری اخلاقیات کا تعارف",
        "تجارت میں حلال و حرام",
        "ربا (سود)",
        "اسلامی معاہدات: مرابحہ، مضاربہ، مشارکہ",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: bank,
    en: {
      name: "Islamic Banking Course",
      points: [
        "Skill development for Islamic financial institutions",
        "Islamic banking products and services",
        "Role of Shariah boards",
        "Modern challenges and solutions",
      ],
      duration: "This course typically takes 4–6 months, with weekly sessions covering each topic",
    },
    ur: {
      name: "اسلامی بینکاری کورس",
      points: [
        "اسلامی مالیاتی اداروں کے لیے مہارتیں",
        "اسلامی بینکاری کی مصنوعات اور خدمات",
        "شریعہ بورڈز کا کردار",
        "جدید مسائل اور ان کا حل",
      ],
      duration: "یہ کورس عام طور پر ۴ سے ۶ ماہ کا ہے، ہفتہ وار نشستوں کے ساتھ",
    },
  },
  {
    img: aqaid,
    en: {
      name: "Aqaid Course",
      points: [
        "Khuda — Zaat and Sifaat",
        "Understanding the attributes of Allah and His Oneness",
        "Importance of Prophethood and the role of intercession",
        "Toheed, Shirk, Sunnat, Bid'at",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "بنیادی عقائد کورس",
      points: [
        "اللہ تعالیٰ کی ذات و صفات",
        "اللہ تعالیٰ کی صفات اور وحدانیت کی سمجھ",
        "نبوت کی اہمیت اور شفاعت",
        "توحید، شرک، سنت، بدعت",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: ilhad,
    en: {
      name: "Radd e Ilhad",
      points: [
        "History of atheism and its fundamental ideologies",
        "Importance of Tawheed (monotheism) and the existence of God",
        "Analyzing the relationship between science and religion",
        "Critical review of modern atheism and its refutation",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "ردِّ الحاد کورس",
      points: [
        "الحاد کی تاریخ اور اس کے بنیادی نظریات",
        "توحید کی اہمیت اور وجودِ باری تعالیٰ",
        "سائنس اور مذہب کے تعلق کا جائزہ",
        "جدید الحاد کا تنقیدی جائزہ اور اس کا رد",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: ramzan,
    closed: true,
    en: {
      name: "Tayari Ramzan Course",
      points: [
        "Significance of Ramadan",
        "Rules and etiquette of fasting",
        "Practical tips for maximizing worship and good deeds",
        "Understanding the benefits of Ramadan",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "تیاریِ رمضان کورس",
      points: [
        "رمضان المبارک کی اہمیت",
        "روزے کے احکام اور آداب",
        "عبادات اور نیک اعمال بڑھانے کے عملی طریقے",
        "رمضان کے فوائد کی سمجھ",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: nabuwat,
    en: {
      name: "Aqidah Khatm e Nabuwat",
      points: [
        "Understanding the concept of Khatm e Nabuwat",
        "Evidence from the Quran and Hadith supporting this belief",
        "Historical context and its implications for the Muslim community",
        "Importance of adhering to this belief in contemporary times",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "عقیدۂ ختمِ نبوت کورس",
      points: [
        "عقیدۂ ختمِ نبوت کا تصور",
        "قرآن و حدیث سے اس عقیدے کے دلائل",
        "تاریخی پس منظر اور امتِ مسلمہ پر اس کے اثرات",
        "موجودہ دور میں اس عقیدے پر قائم رہنے کی اہمیت",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: seerat,
    en: {
      name: "Seerat e Mustafa Course",
      points: [
        "Overview of the Prophet's early life and upbringing",
        "Teachings and values emphasized by the Prophet ﷺ",
        "Key events during his Prophethood, including the revelation and major challenges faced",
        "Lessons learned from his interactions with companions and adversaries",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "سیرتِ مصطفیٰ ﷺ کورس",
      points: [
        "نبی کریم ﷺ کی ابتدائی زندگی اور پرورش",
        "نبی کریم ﷺ کی تعلیمات اور اہم اصول",
        "دورِ نبوت کے اہم واقعات، بشمول نزولِ وحی اور بڑی آزمائشیں",
        "صحابہ کرام اور مخالفین کے ساتھ معاملات سے حاصل ہونے والے اسباق",
      ],
      duration: USUAL.ur,
    },
  },
  {
    img: qurbani,
    en: {
      name: "Ahkam e Qurbani Course",
      points: [
        "Significance of Qurbani in Islam",
        "Conditions and criteria for performing Qurbani",
        "Types of animals permissible for sacrifice",
        "Common misconceptions and answers to frequently asked questions",
      ],
      duration: USUAL.en,
    },
    ur: {
      name: "احکامِ قربانی کورس",
      points: [
        "اسلام میں قربانی کی اہمیت",
        "قربانی کی شرائط اور ضوابط",
        "قربانی کے لیے جائز جانوروں کی اقسام",
        "عام غلط فہمیاں اور اکثر پوچھے جانے والے سوالات کے جوابات",
      ],
      duration: USUAL.ur,
    },
  },
];

export default function ShortCourses() {
  return (
    <CourseCards
      id="short-courses"
      title={{ en: "Short Courses", ur: "مختصر کورسز" }}
      subtitle={{
        en: "Focused Islamic courses covering Aqaid, Fiqh, Seerat and more — taught online at your own pace.",
        ur: "عقائد، فقہ، سیرت اور دیگر موضوعات پر مخصوص دینی کورسز — آن لائن، آپ کی سہولت کے مطابق۔",
      }}
      courses={COURSES}
    />
  );
}
