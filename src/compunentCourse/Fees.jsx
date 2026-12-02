import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChalkboardUser,
  FaVenusMars,
  FaChartLine,
  FaWifi,
  FaCertificate,
  FaChildren,
  FaSackDollar,
  FaTags,
  FaArrowRight,
} from "react-icons/fa6";
import { useLang } from "../i18n/LanguageContext";

const FEATURES = [
  { icon: FaChalkboardUser, text: { en: "Experienced Instructors", ur: "تجربہ کار اساتذہ" } },
  { icon: FaVenusMars, text: { en: "Male and Female Tutors Available", ur: "مرد اور خواتین اساتذہ دستیاب" } },
  { icon: FaChartLine, text: { en: "Monthly Performance Reports", ur: "ماہانہ کارکردگی رپورٹ" } },
  { icon: FaWifi, text: { en: "Good Internet Service", ur: "بہترین انٹرنیٹ سروس" } },
  { icon: FaCertificate, text: { en: "Certificate Offered Upon Course Completion", ur: "کورس کی تکمیل پر سند" } },
  { icon: FaChildren, text: { en: "Courses for Both Children and Adults", ur: "بچوں اور بڑوں دونوں کے لیے کورسز" } },
  { icon: FaSackDollar, text: { en: "Affordable Fees", ur: "مناسب فیس" } },
  { icon: FaTags, text: { en: "Discount Packages", ur: "رعایتی پیکجز" } },
];

const MONTH = { en: " / month", ur: " ماہانہ" };
const COURSE = { en: " / course", ur: " فی کورس" };

// `courseName` stays English — it is passed to the registration form
const FEE_ROWS = [
  {
    key: "norani",
    name: { en: "Norani Qaida", ur: "نورانی قاعدہ" },
    combine: ["$15", MONTH],
    separate: ["$20", MONTH],
    courseName: "Norani Qaida",
    description: {
      en: "The foundation course for correct Quranic reading — learn the Arabic alphabet, correct pronunciation and basic Tajweed rules.",
      ur: "قرآن کو درست پڑھنے کا بنیادی کورس — عربی حروفِ تہجی، صحیح تلفظ اور تجوید کے ابتدائی قواعد سیکھیں۔",
    },
  },
  {
    key: "nazra",
    name: { en: "Nazra Quran", ur: "ناظرہ قرآن" },
    combine: ["$20", MONTH],
    separate: ["$30", MONTH],
    courseName: "Nazra e Quran",
    description: {
      en: "Learn to recite the complete Quran with proper pronunciation, fluency and discipline, for children and adults alike.",
      ur: "درست تلفظ، روانی اور پابندی کے ساتھ مکمل قرآنِ پاک کی تلاوت سیکھیں — بچوں اور بڑوں دونوں کے لیے۔",
    },
  },
  {
    key: "hifz",
    name: { en: "Hifzul Quran", ur: "حفظ القرآن" },
    combine: ["$35", MONTH],
    separate: ["$40", MONTH],
    courseName: "Hifzul Quran",
    description: {
      en: "Memorize the Holy Quran under the guidance of qualified teachers, with structured daily revision.",
      ur: "مستند اساتذہ کی نگرانی میں روزانہ باقاعدہ دہرائی کے ساتھ قرآنِ پاک حفظ کریں۔",
    },
  },
  {
    key: "short",
    name: { en: "Short Courses", ur: "مختصر کورسز" },
    combine: ["$50 – $60", COURSE],
    separate: null,
    link: "/courseone#short-courses",
    linkLabel: { en: "View Short Courses", ur: "مختصر کورسز دیکھیں" },
    description: {
      en: "Focused courses such as Tajweed, Tafseer, Hadees, Aqaid, Seerat and more — see the full list and pick a course to enroll.",
      ur: "تجوید، تفسیر، حدیث، عقائد، سیرت اور دیگر موضوعات پر مخصوص کورسز — پوری فہرست دیکھیں اور اپنا کورس منتخب کریں۔",
    },
  },
  {
    key: "long",
    name: { en: "Long Courses", ur: "طویل کورسز" },
    combine: ["$40 – $50", MONTH],
    separate: null,
    link: "/coursetwo#long-courses",
    linkLabel: { en: "View Long Courses", ur: "طویل کورسز دیکھیں" },
    description: {
      en: "Multi-year programs including Dars-e-Nizami (Alim Course) and the One Year Alim Diploma for in-depth Islamic scholarship.",
      ur: "گہرے دینی علم کے لیے کئی سالہ پروگرام، جن میں درسِ نظامی (عالم کورس) اور ایک سالہ عالم ڈپلومہ شامل ہیں۔",
    },
  },
];

export default function Fees() {
  const navigate = useNavigate();
  const [selectedFee, setSelectedFee] = useState(null);
  const { t, root, isUr } = useLang();

  // The amount stays left-to-right ("$15"); the period word follows the language
  const price = ([amount, period]) => (
    <>
      <span dir="ltr">{amount}</span>
      {t(period)}
    </>
  );
  const notAvailable = t({ en: "Not Available", ur: "دستیاب نہیں" });
  const combineLabel = t({ en: "Combine Class", ur: "اجتماعی کلاس" });
  const separateLabel = t({ en: "Separate Class", ur: "انفرادی کلاس" });

  const handleCTA = (fee) => {
    setSelectedFee(null);
    if (fee.courseName) {
      navigate(`/feeregistration?course=${encodeURIComponent(fee.courseName)}`);
    } else if (fee.link) {
      navigate(fee.link);
    }
  };

  return (
    <div {...root} className="bg-cream">
      <div className="px-4 md:px-8 lg:px-16 py-4">
        <h2 className="w-[100%] text-center section-title pt-6">
          {t({ en: "Why Choose Our Academy", ur: "ہماری اکیڈمی کیوں منتخب کریں" })}
        </h2>

        <p className="text-base md:text-xl text-center max-w-3xl mx-auto py-4 md:py-6 text-gray-700">
          {t({
            en: "Choosing our platform for your educational journey means accessing a diverse range of courses designed to enrich your knowledge and skills.",
            ur: "ہمارے ساتھ تعلیمی سفر کا مطلب ہے ایسے متنوع کورسز تک رسائی جو آپ کے علم اور مہارت میں اضافہ کریں۔",
          })}
        </p>

        <h3 className="py-6 md:py-10 text-center w-[100%] font-display text-2xl md:text-3xl font-medium text-navy">
          {t({ en: "Some Features of Our Academy", ur: "ہماری اکیڈمی کی چند خصوصیات" })}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto pb-4">
          {FEATURES.map(({ icon: Icon, text }) => (
            <div
              key={text.en}
              className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition duration-300"
            >
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-blue-950 text-white flex items-center justify-center text-xl">
                <Icon />
              </div>
              <p className="font-semibold text-gray-800 text-sm md:text-base">{t(text)}</p>
            </div>
          ))}
        </div>
      </div>

      <h2 className="py-12 text-center w-[100%] section-title">
        {t({ en: "Fee Structure", ur: "فیس کی تفصیل" })}
      </h2>

      <div className="overflow-x-auto mx-2 md:mx-8 rounded-2xl shadow-xl border border-gray-200">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="bg-blue-950 text-white">
              <th className="p-4 md:p-5 text-start text-sm sm:text-base md:text-xl font-bold tracking-wide">
                {t({ en: "Courses", ur: "کورسز" })}
              </th>
              <th className="p-4 md:p-5 text-sm sm:text-base md:text-xl font-bold tracking-wide">{combineLabel}</th>
              <th className="p-4 md:p-5 text-sm sm:text-base md:text-xl font-bold tracking-wide">{separateLabel}</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {FEE_ROWS.map((row, index) => (
              <tr
                key={row.key}
                onClick={() => setSelectedFee(row)}
                className={`text-center border-b border-gray-100 last:border-b-0 cursor-pointer transition-colors hover:bg-blue-50 ${
                  index % 2 === 1 ? "bg-gray-50" : ""
                }`}
              >
                <td className="p-4 md:p-5 text-start text-sm sm:text-base md:text-lg font-bold text-gray-800">
                  {t(row.name)}
                </td>
                <td className="p-4 md:p-5 text-sm sm:text-base md:text-lg font-bold text-blue-950">
                  {price(row.combine)}
                </td>
                <td className="p-4 md:p-5">
                  {row.separate ? (
                    <span className="text-sm sm:text-base md:text-lg font-bold text-blue-950">
                      {price(row.separate)}
                    </span>
                  ) : (
                    <span className="inline-block bg-gray-100 text-gray-500 text-xs sm:text-sm md:text-base px-3 py-1 rounded-full font-medium">
                      {notAvailable}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="max-w-2xl mx-auto text-center text-navy italic text-lg md:text-2xl leading-relaxed py-16 px-4">
        “
        {t({
          en: "Join us to benefit from a community of learners dedicated to personal and spiritual growth through education.",
          ur: "ہمارے ساتھ شامل ہو کر ایسے طلبہ کی جماعت کا حصہ بنیں جو علم کے ذریعے ذاتی اور روحانی ترقی کے لیے کوشاں ہیں۔",
        })}
        ”
      </p>

      {selectedFee && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-70 px-4 py-6"
          onClick={() => setSelectedFee(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-blue-950 px-6 py-5 flex items-start justify-between">
              <h2 className="text-xl font-bold text-white">{t(selectedFee.name)}</h2>
              <button
                onClick={() => setSelectedFee(null)}
                className="text-white text-3xl leading-none hover:text-blue-200"
                aria-label={isUr ? "بند کریں" : "Close"}
              >
                &times;
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-700 mb-6">{t(selectedFee.description)}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between bg-blue-50 rounded-xl p-4">
                  <span className="text-sm font-semibold text-gray-700">{combineLabel}</span>
                  <span className="font-bold text-blue-950">{price(selectedFee.combine)}</span>
                </div>
                <div className="flex items-center justify-between bg-blue-50 rounded-xl p-4">
                  <span className="text-sm font-semibold text-gray-700">{separateLabel}</span>
                  {selectedFee.separate ? (
                    <span className="font-bold text-blue-950">{price(selectedFee.separate)}</span>
                  ) : (
                    <span className="text-gray-500 text-sm font-medium">{notAvailable}</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleCTA(selectedFee)}
                className="group inline-flex items-center justify-center gap-2 w-full bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition"
              >
                {selectedFee.courseName
                  ? t({ en: "Register Now", ur: "ابھی رجسٹر کریں" })
                  : t(selectedFee.linkLabel)}
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
