import React from "react";

const HADITH = [
  {
    title: "Make your children scholars (Alim)",
    intro: "قال رسول الله ﷺ",
    arabic:
      "إِنَّ مِنْ أَبَرِّ صَدَقَاتِ الْمَرْءِ عَلَيْهِ أَنْ يُعَلِّمَ وَلَدَهُ وَيُدَّرِبَهُ عَلَى الْمَعَارِفِ وَيُفِيضَ عَلَيْهِ مِنْ أَنْوَاعِ الْعِلْمِ",
    urdu: "رسول اللہ ﷺ نے فرمایا: انسان پر سب سے بہترین صدقہ یہ ہے کہ وہ اپنے بچے کو علم سکھائے، اور اسے معارف کی تربیت دے، اور اسے علم کی مختلف قسموں سے نوازے",
    english:
      "The best charity a person can give is to teach their child knowledge, nurture them with understanding, and bless them with different branches of learning.",
  },
  {
    title: "The reward of guiding to good",
    intro: "قَالَ رَسُولُ اللَّهِ ﷺ",
    arabic: "مَنْ دَلَّ عَلَىٰ خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",
    urdu: "رسول اللہ ﷺ نے فرمایا: جو شخص کسی اچھے عمل کی رہنمائی کرتا ہے، اس کو اس عمل کے کرنے والے کے برابر اجر ملتا ہے",
    english:
      "A person who guides others to a good deed receives a reward equal to that of the one who performs the deed.",
  },
];

const OurVision = () => {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center">The Virtue of Giving</p>
          <h2 className="section-title mt-3">Knowledge is a charity that keeps giving</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {HADITH.map((h) => (
            <article key={h.title} className="card p-8 text-center border-t-4 !border-t-gold">
              <h3 className="text-xl font-bold text-navy">{h.title}</h3>
              <p className="mt-4 text-sm font-semibold text-slate-500" dir="rtl">{h.intro}</p>
              <p className="mt-2 font-quran text-2xl md:text-3xl leading-[2] text-navy" dir="rtl">
                {h.arabic}
              </p>
              <p className="mt-4 font-arabic text-lg leading-loose text-slate-700" dir="rtl">
                {h.urdu}
              </p>
              <p className="mt-4 text-slate-600 italic leading-relaxed">“{h.english}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurVision;
