import React from "react";
import { useNavigate } from "react-router-dom";
import { FaBookQuran, FaChalkboardUser, FaGlobe, FaPeopleGroup } from "react-icons/fa6";
import heroImg from "../assets/home/bg.jpg";
import introImg from "../assets/home/Donation.jpg";
import missionImg from "../assets/home/online.jpg";
import { useLang } from "../i18n/LanguageContext";

const VALUES = [
  {
    icon: FaBookQuran,
    title: { en: "Authentic Islamic Education", ur: "مستند دینی تعلیم" },
    text: {
      en: "Every course is rooted in the Quran and Sunnah, taught with correct Tajweed and sound Islamic scholarship.",
      ur: "ہر کورس کی بنیاد قرآن و سنت پر ہے، جسے درست تجوید اور پختہ دینی علم کے ساتھ پڑھایا جاتا ہے۔",
    },
  },
  {
    icon: FaChalkboardUser,
    title: { en: "Qualified Teachers", ur: "مستند اساتذہ" },
    text: {
      en: "Our teachers are experienced, dedicated, and both male and female tutors are available for every course.",
      ur: "ہمارے اساتذہ تجربہ کار اور مخلص ہیں، اور ہر کورس کے لیے مرد اور خواتین دونوں اساتذہ دستیاب ہیں۔",
    },
  },
  {
    icon: FaGlobe,
    title: { en: "Learn From Anywhere", ur: "کہیں سے بھی سیکھیں" },
    text: {
      en: "Live online classes bring quality Islamic education to your doorstep, wherever in the world you are.",
      ur: "براہِ راست آن لائن کلاسز کے ذریعے معیاری دینی تعلیم آپ کی دہلیز تک — آپ دنیا میں کہیں بھی ہوں۔",
    },
  },
  {
    icon: FaPeopleGroup,
    title: { en: "For Every Age", ur: "ہر عمر کے لیے" },
    text: {
      en: "From children to adults, our courses are designed to welcome and guide learners at every stage of life.",
      ur: "بچوں سے لے کر بڑوں تک، ہمارے کورسز زندگی کے ہر مرحلے میں سیکھنے والوں کی رہنمائی کے لیے بنائے گئے ہیں۔",
    },
  },
];

export default function About() {
  const navigate = useNavigate();
  const { t, root } = useLang();

  return (
    <div {...root} className="bg-cream">
      {/* Hero */}
      <div
        className="relative flex items-center justify-center text-center px-4 py-24 md:py-36"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 15, 40, 0.75), rgba(10, 15, 40, 0.8)), url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-medium tracking-tight text-white drop-shadow-lg">
            {t({ en: "About Fahm-ul-Uloom", ur: "فہم العلوم کا تعارف" })}
          </h1>
          <p className="text-blue-100 text-base md:text-xl mt-4 max-w-2xl mx-auto">
            {t({
              en: "Education At Your Doorstep — bringing authentic Islamic knowledge to homes around the world.",
              ur: "تعلیم آپ کی دہلیز پر — مستند دینی علم دنیا بھر کے گھروں تک۔",
            })}
          </p>
        </div>
      </div>

      {/* Introduction */}
      <section id="introduction" className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14">
          <img
            src={introImg}
            alt="Students learning at Fahm-ul-Uloom"
            className="w-full h-[280px] md:h-[380px] object-cover rounded-3xl shadow-xl"
          />
          <div>
            <span className="inline-block bg-blue-100 text-blue-950 text-xs md:text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
              {t({ en: "Who We Are", ur: "ہم کون ہیں" })}
            </span>
            <h2 className="section-title mb-4">{t({ en: "Our Introduction", ur: "ہمارا تعارف" })}</h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              {t({
                en: "Fahm-ul-Uloom is an online Islamic academy committed to spreading the teachings of Islam to every home. We believe that quality Islamic education should never be out of reach — so we bring qualified teachers directly to your doorstep through live, interactive online classes.",
                ur: "فہم العلوم ایک آن لائن دینی اکیڈمی ہے جو اسلام کی تعلیمات کو ہر گھر تک پہنچانے کے لیے کوشاں ہے۔ ہمارا یقین ہے کہ معیاری دینی تعلیم کسی کی پہنچ سے دور نہیں ہونی چاہیے — اسی لیے ہم براہِ راست آن لائن کلاسز کے ذریعے مستند اساتذہ کو آپ کی دہلیز تک لاتے ہیں۔",
              })}
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              {t({
                en: "From the Holy Quran and Tajweed to Islamic jurisprudence and the complete Alim course, our curriculum is designed for children and adults alike, guiding the next generation on the path shown by the Holy Prophet ﷺ.",
                ur: "قرآنِ پاک اور تجوید سے لے کر فقہ اور مکمل عالم کورس تک، ہمارا نصاب بچوں اور بڑوں دونوں کے لیے ہے، تاکہ نئی نسل نبی کریم ﷺ کے بتائے ہوئے راستے پر چلے۔",
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section id="mission" className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14 mb-14">
            <div className="order-2 md:order-1">
              <span className="inline-block bg-blue-100 text-blue-950 text-xs md:text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
                {t({ en: "Our Purpose", ur: "ہمارا مقصد" })}
              </span>
              <h2 className="section-title mb-4">{t({ en: "Our Mission", ur: "ہمارا مشن" })}</h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                {t({
                  en: "Our mission is to make authentic Islamic education accessible to everyone, everywhere — free from the barriers of distance and time. We strive to nurture a generation that understands the Quran, follows the Sunnah, and carries the message of Islam forward with knowledge and sincerity.",
                  ur: "ہمارا مشن یہ ہے کہ مستند دینی تعلیم ہر شخص تک، ہر جگہ پہنچے — فاصلے اور وقت کی رکاوٹوں کے بغیر۔ ہماری کوشش ہے کہ ایسی نسل تیار ہو جو قرآن کو سمجھے، سنت پر عمل کرے، اور علم و اخلاص کے ساتھ اسلام کا پیغام آگے بڑھائے۔",
                })}
              </p>
            </div>
            <img
              src={missionImg}
              alt="Online Islamic class"
              className="order-1 md:order-2 w-full h-[280px] md:h-[380px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div
                key={title.en}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-blue-950 text-white flex items-center justify-center text-xl">
                  <Icon />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{t(title)}</h3>
                <p className="text-sm text-gray-600">{t(text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 py-14 md:py-16 text-center px-4">
        <h2 className="text-white font-display text-3xl md:text-5xl font-medium mb-3">
          {t({ en: "Begin Your Journey of Knowledge Today", ur: "آج ہی اپنے علمی سفر کا آغاز کریں" })}
        </h2>
        <p className="text-blue-200 max-w-xl mx-auto mb-6">
          {t({
            en: "Join hundreds of students learning the Quran and Islamic sciences online, at their own pace, from qualified teachers.",
            ur: "سینکڑوں طلبہ کے ساتھ شامل ہوں جو مستند اساتذہ سے اپنی سہولت کے مطابق آن لائن قرآن اور دینی علوم سیکھ رہے ہیں۔",
          })}
        </p>
        <button
          onClick={() => navigate("/feeregistration")}
          className="bg-white text-blue-950 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition"
        >
          {t({ en: "Register Now", ur: "ابھی رجسٹر کریں" })}
        </button>
      </section>
    </div>
  );
}
