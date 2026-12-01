import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { Reveal, Star } from "../compunentIndex/motion";

// Hadith on teaching children + call to the Alim (long) course
const LongCourse = () => {
  return (
    <section className="paper relative overflow-hidden py-24 md:py-36 px-5 sm:px-6">
      <Star
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[46rem] h-[46rem] text-gold/15 animate-spin-slower"
        strokeWidth={0.35}
      />
      <div className="relative max-w-4xl mx-auto text-center">
        <Reveal>
          <p className="eyebrow justify-center">A Hadith on Knowledge</p>
          <p className="mt-6 text-sm font-semibold text-slate-500" dir="rtl">
            عن أبي هريرة رضي الله عنه قال رسول الله ﷺ
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 font-quran text-3xl md:text-[2.6rem] leading-[2.1] text-navy" dir="rtl">
            إِنَّ مِنْ أَبَرِّ صَدَقَاتِ الْمَرْءِ عَلَيْهِ أَنْ يُعَلِّمَ وَلَدَهُ وَيُدَّرِبَهُ عَلَى الْمَعَارِفِ وَيُفِيضَ عَلَيْهِ مِنْ أَنْوَاعِ الْعِلْمِ
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 font-display italic text-2xl md:text-3xl leading-snug text-navy/85 max-w-3xl mx-auto">
            “The best charity a person can give is to teach their child knowledge, nurture them
            with understanding, and bless them with different branches of learning.”
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 font-arabic text-lg md:text-xl leading-loose text-slate-600 max-w-3xl mx-auto" dir="rtl">
            رسول اللہ ﷺ نے فرمایا: انسان پر سب سے بہترین صدقہ یہ ہے کہ وہ اپنے بچے کو علم سکھائے، اور اسے معارف
            کی تربیت دے، اور اسے علم کی مختلف قسموں سے نوازے
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="font-display text-xl text-navy">Make your children scholars (Alim)</p>
            <Link to="/coursetwo#long-courses" className="btn-navy">
              Explore the Alim Course <FaArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default LongCourse;
