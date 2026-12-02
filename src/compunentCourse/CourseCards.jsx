import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaCircleCheck, FaClock } from "react-icons/fa6";
import { useLang } from "../i18n/LanguageContext";

// Shared card grid + details popup for the course sections on the Courses pages.
// Each course: { img, closed?, en: { name, points[], duration }, ur: { name, points[], duration } }
// The site-wide English | اردو toggle decides which language is shown.
export default function CourseCards({ id, title, subtitle, courses, registerTo = "/feeregistration" }) {
  const { t, root, isUr, lang } = useLang();
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);

  const active = open === null ? null : courses[open];
  const text = (c) => c[lang] ?? c.en;

  const register = (c) => {
    if (c.closed) {
      alert(isUr ? "داخلے بند ہیں" : "Admissions are closed");
      return;
    }
    navigate(registerTo);
  };

  return (
    <section {...root} id={id} className="bg-cream py-4 scroll-mt-24">
      <div className="text-center py-10 px-4">
        <h2 className="section-title">{t(title)}</h2>
        <p className="text-gray-600 max-w-xl mx-auto mt-2">{t(subtitle)}</p>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-70 px-4 py-6"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute top-3 end-4 z-10 text-3xl leading-none text-gray-400 hover:text-gray-700"
              aria-label={isUr ? "بند کریں" : "Close"}
            >
              &times;
            </button>

            <div className="flex flex-col md:flex-row gap-6 p-6 pt-12 md:pt-6">
              <img
                src={active.img}
                alt={active.en.name}
                className="w-full md:w-2/5 h-56 md:h-64 object-cover rounded-2xl flex-shrink-0"
              />

              <div className="flex-1 text-start">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:pe-8">{text(active).name}</h3>

                <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wide mb-2">
                  {isUr ? "کورس کے فوائد" : "Course Benefits"}
                </h4>
                <ul className="space-y-2 mb-5">
                  {text(active).points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-gray-700">
                      <FaCircleCheck className="text-blue-950 mt-1.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-2 bg-blue-50 text-blue-950 rounded-xl p-4 mb-5">
                  <FaClock className="mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide">{isUr ? "دورانیہ" : "Duration"}</p>
                    <p className="text-sm">{text(active).duration}</p>
                  </div>
                </div>

                <button
                  onClick={() => register(active)}
                  className="group inline-flex items-center justify-center gap-2 w-full bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition"
                >
                  {active.closed
                    ? isUr ? "داخلے بند ہیں" : "Admissions Off"
                    : isUr ? "ابھی داخلہ لیں" : "Enroll Now"}
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c, index) => (
          <div
            key={c.en.name}
            data-aos="zoom-in-down"
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition duration-300 flex flex-col"
          >
            <img src={c.img} alt={c.en.name} className="w-full h-44 object-cover" />
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{text(c).name}</h3>
              <ul className="space-y-1.5 mb-4">
                {text(c).points.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-gray-600">
                    <FaCircleCheck className="text-blue-950 mt-1.5 flex-shrink-0 text-xs" />
                    {point}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setOpen(index)}
                className="mt-auto w-full bg-blue-950 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-lg transition"
              >
                {isUr ? "تفصیلات" : "Details"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
