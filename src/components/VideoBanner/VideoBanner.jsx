import React from "react";
import { FaArrowUp } from "react-icons/fa6";
import { useLang } from "../../i18n/LanguageContext";

const VideoBanner = () => {
  const { t, root } = useLang();
  const toForm = () => document.getElementById("donate-form")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section {...root} className="bg-cream py-20 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="eyebrow justify-center">{t({ en: "Watch", ur: "ویڈیو دیکھیں" })}</p>
          <h2 className="section-title mt-3">{t({ en: "Why sadaqah matters", ur: "صدقہ کیوں اہم ہے" })}</h2>
          <p lang="ar" className="mt-6 text-sm font-semibold text-slate-500" dir="rtl">
            عن عبد الله بن مسعود رضي الله عنه قال
          </p>
          <p lang="ar" className="mt-2 font-quran text-2xl md:text-3xl leading-[2] text-navy" dir="rtl">
            قال رسول الله صلى الله عليه وسلم: ما نقص مال من صدقة، وما زاد الله عبداً بعفوٍ إلا عزًّا، وما تواضع أحدٌ لله إلا رفعه الله
          </p>
          <p className="mt-4 font-arabic text-lg leading-loose text-slate-700" dir="rtl">
            حضرت عبد اللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ رسول اللہ صلی اللہ علیہ وسلم نے فرمایا: “صدقے سے مال
            کبھی کم نہیں ہوتا، اور اللہ تعالیٰ کسی بندے کو معاف کرنے کی وجہ سے عزت سے بڑھاتا ہے، اور جو اللہ کے لیے عاجزی
            اختیار کرتا ہے، اللہ اس کو بلند کرتا ہے۔”
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl shadow-soft ring-1 ring-navy/10 bg-navy">
          <iframe
            src="https://www.youtube.com/embed/0IIJDGE0mJA"
            title="Why Is Sadaqah So Important in Islam?"
            frameBorder="0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-video w-full"
          ></iframe>
        </div>

        <div className="mt-10 text-center">
          <button onClick={toForm} className="btn-gold !px-8 !py-4 text-base">
            {t({ en: "Donate Now", ur: "ابھی عطیہ دیں" })} <FaArrowUp />
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoBanner;
