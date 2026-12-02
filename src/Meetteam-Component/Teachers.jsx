import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaBookQuran } from "react-icons/fa6";
import Navbar from "../compunentIndex/Navbar";
import Nab from "../compunentIndex/nabs";
import Whatsapp from "../compunentIndex/Whatsapp";
import Footer from "../compunentIndex/Footer";
import PageHero from "../compunentIndex/PageHero";
import { useLang } from "../i18n/LanguageContext";
import daniyalPic from "../assets/logo/daniyal.jpeg";
import touseefPic from "../assets/logo/Allamatouseef.png";
import yasirPic from "../assets/logo/Allamayasir.png";
import zeeshanPic from "../assets/logo/muftizeeshan.png";

const SENIOR = { en: "Senior Teacher", ur: "سینئر استاد" };

// Subjects are our own placeholder assignment based on the course list —
// the academy can edit these per teacher.
// `urName` is shown in Urdu mode; `arabicName` (the Urdu-script name) is shown under the English name.
const TEACHERS = [
  {
    name: "Allama Yasir Raza Qadri",
    urName: "علامہ یاسر رضا قادری",
    title: { en: "Founder", ur: "بانی" },
    badge: SENIOR,
    subject: { en: "Alim Course (Dars-e-Nizami) & Overall Supervision", ur: "عالم کورس (درسِ نظامی) اور مجموعی نگرانی" },
    photo: yasirPic,
  },
  {
    name: "Allama Touseef Raza Qadri",
    arabicName: "علامہ توصیف رضا قادری",
    title: { en: "Nazim-e-Taleemaat", ur: "ناظمِ تعلیمات" },
    badge: SENIOR,
    subject: { en: "Tajheez o Takfeen & Fiqh", ur: "تجہیز و تکفین اور فقہ" },
    photo: touseefPic,
  },
  {
    name: "Mufti Zeeshan Hanafi",
    arabicName: "مفتی زیشان حنفی",
    badge: { en: "Most Senior Teacher", ur: "سب سے سینئر استاد" },
    subject: { en: "Fiqh & Fatwa", ur: "فقہ و افتاء" },
    photo: zeeshanPic,
    bio: {
      en: "10+ years of experience in Fiqh and Fatwa, and a certified Sharia Auditor.",
      ur: "فقہ و افتاء میں ۱۰ سال سے زائد کا تجربہ، اور سند یافتہ شریعہ آڈیٹر۔",
    },
  },
  {
    name: "Mufti Hussain",
    urName: "مفتی حسین",
    subject: { en: "Hadees e Rasool", ur: "حدیثِ رسول ﷺ" },
  },
  {
    name: "Mufti Umair Syed",
    urName: "مفتی عمیر سید",
    subject: { en: "Aqaid & Radd e Ilhad", ur: "عقائد اور ردِّ الحاد" },
  },
  {
    name: "Allama Hamza Warsi",
    urName: "علامہ حمزہ وارثی",
    subject: { en: "Tafseer e Quran", ur: "تفسیرِ قرآن" },
  },
  {
    name: "Allama Ali",
    urName: "علامہ علی",
    subject: { en: "Tajweed e Quran", ur: "تجوید القرآن" },
  },
  {
    name: "Allama Jamal",
    urName: "علامہ جمال",
    subject: { en: "Nazra e Quran & Norani Qaida", ur: "ناظرہ قرآن اور نورانی قاعدہ" },
  },
  {
    name: "Allama Muneeb",
    urName: "علامہ منیب",
    subject: { en: "Hifzul Quran", ur: "حفظ القرآن" },
  },
  {
    name: "Allama Daniyal Raza Qadri",
    arabicName: "علامہ دانیال رضا قادری",
    subject: { en: "Seerat e Mustafa & Namaaz Course", ur: "سیرتِ مصطفیٰ ﷺ اور نماز کورس" },
    photo: daniyalPic,
    bio: {
      en: "First batch passout of Fahm-ul-Uloom — studied here himself and graduated as 1st Position Holder.",
      ur: "فہم العلوم کے پہلے بیچ کے فارغ التحصیل — یہیں سے تعلیم حاصل کی اور اوّل پوزیشن حاصل کی۔",
    },
  },
];

const urduNameOf = (teacher) => teacher.urName || teacher.arabicName;

// Avatar letters for teachers without a photo
function initials(teacher, isUr) {
  if (isUr) {
    const parts = urduNameOf(teacher).split(" ");
    return (parts[1] || parts[0])[0];
  }
  return teacher.name
    .replace(/^(Allama|Mufti)\s+/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Teachers() {
  const location = useLocation();
  const { t, root, isUr } = useLang();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const [previewTeacher, setPreviewTeacher] = useState(null);
  const displayName = (teacher) => (isUr ? urduNameOf(teacher) : teacher.name);

  return (
    <div>
      <Navbar />
      <Whatsapp />
      <Nab />

      <PageHero
        translated
        eyebrow={{ en: "Our Team", ur: "ہماری ٹیم" }}
        title={{ en: "Our Teachers", ur: "ہمارے اساتذہ" }}
        subtitle={{
          en: "Meet the qualified teachers of Fahm-ul-Uloom, dedicated to teaching the Quran, Hadees, Fiqh and Islamic sciences with sincerity and knowledge.",
          ur: "فہم العلوم کے مستند اساتذہ سے ملیے، جو اخلاص اور علم کے ساتھ قرآن، حدیث، فقہ اور دینی علوم پڑھاتے ہیں۔",
        }}
        crumbs={[{ label: { en: "Our Teachers", ur: "ہمارے اساتذہ" } }]}
      />
      <div {...root} className="bg-cream py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEACHERS.map((teacher) => (
              <div
                key={teacher.name}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center hover:shadow-xl transition duration-300"
              >
                {teacher.photo ? (
                  <button
                    type="button"
                    onClick={() => setPreviewTeacher(teacher)}
                    className="mx-auto mb-4 block w-16 h-16 rounded-full overflow-hidden border-2 border-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:opacity-90 transition"
                    aria-label={isUr ? `${displayName(teacher)} کی بڑی تصویر دیکھیں` : `View larger photo of ${teacher.name}`}
                  >
                    <img src={teacher.photo} alt={displayName(teacher)} className="w-full h-full object-cover" />
                  </button>
                ) : (
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-blue-950 text-white flex items-center justify-center text-lg font-bold">
                    {initials(teacher, isUr)}
                  </div>
                )}
                <h2 className="font-bold text-gray-900">{displayName(teacher)}</h2>
                {!isUr && teacher.arabicName && (
                  <p dir="rtl" className="quranic-text text-blue-950 mt-1">
                    {teacher.arabicName}
                  </p>
                )}
                {teacher.title && <p className="text-blue-950 text-sm font-semibold mt-1">{t(teacher.title)}</p>}
                {teacher.badge && (
                  <span className="inline-block bg-blue-100 text-blue-950 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mt-2">
                    {t(teacher.badge)}
                  </span>
                )}
                <p className="flex items-center justify-center gap-2 text-gray-600 text-sm mt-4">
                  <FaBookQuran className="text-blue-950 flex-shrink-0" />
                  {t(teacher.subject)}
                </p>
                {teacher.bio && (
                  <p className="text-gray-500 text-xs italic mt-3 border-t border-gray-100 pt-3">{t(teacher.bio)}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {previewTeacher && (
        <div
          {...root}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-75 px-4 py-6"
          onClick={() => setPreviewTeacher(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={previewTeacher.photo} alt={displayName(previewTeacher)} className="w-full h-auto object-cover" />
              <button
                onClick={() => setPreviewTeacher(null)}
                className="absolute top-3 end-3 bg-white/90 hover:bg-white text-gray-800 rounded-full w-9 h-9 text-2xl leading-none shadow"
                aria-label={isUr ? "بند کریں" : "Close"}
              >
                &times;
              </button>
            </div>
            <div className="p-4 text-center">
              <h2 className="font-bold text-gray-900">{displayName(previewTeacher)}</h2>
              <p className="text-blue-950 text-sm font-semibold">{t(previewTeacher.subject)}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
