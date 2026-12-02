import React from "react";
import { FaCircleCheck, FaClock, FaShieldHalved } from "react-icons/fa6";
import zeeshanPic from "../assets/logo/muftizeeshan.png";
import { useLang } from "../i18n/LanguageContext";

const HADEES = [
  {
    arabic: "إِنَّ الْعُلَمَاءَ وَرَثَةُ الأَنْبِيَاءِ",
    translation: {
      en: "Indeed, the scholars are the heirs of the Prophets.",
      ur: "بے شک علماء انبیاء کے وارث ہیں۔",
    },
    reference: { en: "Sunan Abi Dawud 3641", ur: "سنن ابی داؤد ۳۶۴۱" },
  },
  {
    arabic: "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ",
    translation: {
      en: "Whoever Allah wishes good for, He gives him understanding of the religion (Fiqh).",
      ur: "اللہ تعالیٰ جس کے ساتھ بھلائی کا ارادہ فرماتا ہے، اسے دین کی سمجھ عطا فرما دیتا ہے۔",
    },
    reference: { en: "Sahih al-Bukhari 71 · Sahih Muslim 1037", ur: "صحیح بخاری ۷۱، صحیح مسلم ۱۰۳۷" },
  },
];

const BADGES = [
  { icon: FaCircleCheck, text: { en: "Verified Islamic scholar", ur: "مستند عالمِ دین" } },
  { icon: FaShieldHalved, text: { en: "Certified Sharia Auditor", ur: "سند یافتہ شریعہ آڈیٹر" } },
  { icon: FaClock, text: { en: "Reply within 10 days", ur: "۱۰ دن کے اندر جواب" } },
];

export default function MuftiIntro() {
  const { t, root, isUr } = useLang();
  return (
    <div {...root} className="bg-cream pt-10 md:pt-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="eyebrow justify-center">{t({ en: "The Value of Knowledge", ur: "علم کی قدر" })}</p>
          <h2 className="section-title mt-3">
            {t({ en: "Seek knowledge from those who know", ur: "علم، اہلِ علم سے حاصل کریں" })}
          </h2>
          <p className="section-lead max-w-2xl mx-auto">
            {t({
              en: "Have a question about Islamic rulings, Fiqh or everyday matters? Submit it below and our qualified Mufti will answer you, in the light of the Quran and Sunnah.",
              ur: "شرعی احکام، فقہ یا روزمرہ معاملات کے بارے میں کوئی سوال ہے؟ نیچے فارم میں بھیجیں، ہمارے مستند مفتی صاحب قرآن و سنت کی روشنی میں جواب دیں گے۔",
            })}
          </p>
        </div>

        {/* Hadees cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {HADEES.map((h) => (
            <div key={h.reference.en} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center">
              <p lang="ar" dir="rtl" className="quranic-text font-quran text-blue-950 break-words">
                {h.arabic}
              </p>
              <p className="text-gray-700 text-sm md:text-base mt-3 italic">“{t(h.translation)}”</p>
              <p className="text-blue-950 text-xs font-bold uppercase tracking-wide mt-3">{t(h.reference)}</p>
            </div>
          ))}
        </div>

        {/* Meet your Mufti */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 mb-10">
          <img
            src={zeeshanPic}
            alt="Mufti Zeeshan"
            className="flex-shrink-0 w-20 h-20 rounded-full object-cover border-2 border-blue-950"
          />
          <div className="text-center sm:text-start">
            <h2 className="font-bold text-lg text-gray-900">
              {isUr ? "مفتی زیشان حنفی" : "Mufti Zeeshan Hanafi"}
            </h2>
            {!isUr && (
              <p dir="rtl" className="quranic-text text-blue-950">
                مفتی زیشان حنفی
              </p>
            )}
            <p className="text-blue-950 text-sm font-semibold mt-1">
              {t({ en: "Most Senior Teacher — Fiqh & Fatwa", ur: "سب سے سینئر استاد — فقہ و افتاء" })}
            </p>
            <p className="text-gray-600 text-sm mt-2">
              {t({
                en: "Your question will be reviewed and answered by Mufti Zeeshan, our most senior scholar with 10+ years of experience in Fiqh and Fatwa and a certified Sharia Auditor, grounded in the Quran, Hadees and the rulings of our trusted scholars.",
                ur: "آپ کے سوال کا جائزہ لے کر جواب مفتی زیشان صاحب دیں گے — ہمارے سب سے سینئر عالم، جنہیں فقہ و افتاء میں ۱۰ سال سے زائد کا تجربہ ہے اور جو سند یافتہ شریعہ آڈیٹر ہیں۔ جواب قرآن، حدیث اور معتبر علماء کے فتاویٰ کی روشنی میں دیا جاتا ہے۔",
              })}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
              {BADGES.map(({ icon: Icon, text }) => (
                <span key={text.en} className="flex items-center gap-2 text-sm text-gray-700">
                  <Icon className="text-blue-950" />
                  {t(text)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
