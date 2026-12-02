import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { API_BASE } from "../config/api";
import { useLang } from "../i18n/LanguageContext";

// `value` is what gets saved (English, matches the API/admin email);
// `ur` is only the Urdu label shown on screen.
const COURSES = [
  { value: "Qaida Classes for Beginners", ur: "ابتدائی قاعدہ کلاسز" },
  { value: "Quran Reading (Nazra Quran)", ur: "ناظرہ قرآن" },
  { value: "Tafseer-e-Quran Course", ur: "تفسیرِ قرآن کورس" },
  { value: "Namaz Course", ur: "نماز کورس" },
  { value: "Farz Uloom Course", ur: "فرض علوم کورس" },
];
const STUDENT_TYPES = [
  { value: "Child", ur: "بچہ / بچی" },
  { value: "Adult (Male)", ur: "بالغ (مرد)" },
  { value: "Adult (Female)", ur: "بالغ (خاتون)" },
];
const TEACHER_PREFS = [
  { value: "Male Teacher", ur: "مرد استاد" },
  { value: "Female Teacher", ur: "خاتون استاد" },
  { value: "No Preference", ur: "کوئی ترجیح نہیں" },
];
const DAYS = [
  { value: "Weekdays (Mon - Fri)", ur: "پیر تا جمعہ" },
  { value: "Weekends (Sat - Sun)", ur: "ہفتہ و اتوار" },
  { value: "Flexible / Any Day", ur: "کوئی بھی دن" },
];
const TIMES = [
  { value: "Morning", ur: "صبح" },
  { value: "Afternoon", ur: "دوپہر" },
  { value: "Evening", ur: "شام" },
  { value: "Late Night", ur: "رات گئے" },
];
const WHATSAPP_NUMBER = "923009214180";

const EMPTY = {
  fullName: "",
  whatsapp: "",
  email: "",
  country: "",
  city: "",
  studentType: "",
  teacherPreference: "No Preference",
  course: "",
  freeTrial: true,
  preferredDays: "Flexible / Any Day",
  preferredTime: "",
  notes: "",
};

const inputCls =
  "w-full border border-gray-300 rounded-lg px-3 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-[#c9a54c] focus:border-[#c9a54c]";

// Label for an option value in the current language
const labelOf = (list, value, isUr) => {
  const item = list.find((o) => o.value === value);
  return item ? (isUr ? item.ur : item.value) : value;
};

function Label({ children, optional, t }) {
  return (
    <span className="block text-sm font-semibold text-[#0f1f45]">
      {children}
      {optional ? (
        <span className="ms-1 font-normal text-gray-400">{t({ en: "(optional)", ur: "(اختیاری)" })}</span>
      ) : (
        <span className="ms-0.5 text-red-500">*</span>
      )}
    </span>
  );
}

// Pill-style single choice (radio group)
function Choice({ name, options, value, onChange, required, isUr }) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {options.map((opt) => (
        <label key={opt.value} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={onChange}
            required={required}
            className="peer sr-only"
          />
          <span className="inline-block rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 transition peer-checked:bg-[#0f1f45] peer-checked:border-[#0f1f45] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#c9a54c] hover:border-[#0f1f45]">
            {isUr ? opt.ur : opt.value}
          </span>
        </label>
      ))}
    </div>
  );
}

function whatsappLink(f, isUr) {
  const L = (list, v) => labelOf(list, v, isUr);
  const place = [f.country, f.city].filter(Boolean).join(isUr ? "، " : ", ");
  const lines = isUr
    ? [
        "السلام علیکم فہم العلوم اکیڈمی! میں آن لائن قرآن کلاسز میں داخلہ لینا چاہتا/چاہتی ہوں۔",
        `نام: ${f.fullName}`,
        `کورس: ${L(COURSES, f.course)}${f.freeTrial ? " (مفت آزمائشی کلاس)" : ""}`,
        `طالب علم: ${L(STUDENT_TYPES, f.studentType)}`,
        `ملک/شہر: ${place}`,
        `اوقات: ${L(DAYS, f.preferredDays)}، ${L(TIMES, f.preferredTime)}`,
      ]
    : [
        "Assalam-o-Alaikum Fahmul Uloom Academy! I want to register for Online Quran Classes.",
        `Name: ${f.fullName}`,
        `Course: ${f.course}${f.freeTrial ? " (Free Trial Class)" : ""}`,
        `Student: ${f.studentType}`,
        `Country/City: ${place}`,
        `Timing: ${f.preferredDays}, ${f.preferredTime}`,
      ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// Short enrollment form for Online Quran Classes (linked from the home popup).
export default function EnrollmentForm() {
  const { t, root, isUr } = useLang();
  const [searchParams] = useSearchParams();
  const preset = searchParams.get("course");
  const [form, setForm] = useState({
    ...EMPTY,
    course: COURSES.some((c) => c.value === preset) ? preset : "",
  });
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch(`${API_BASE}/api/enrollments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setSubmitted(form);
      setForm(EMPTY);
      setState("done");
      window.scrollTo(0, 0);
    } catch (err) {
      console.error("Enrollment failed:", err);
      setState("error");
    }
  };

  if (state === "done" && submitted) {
    const courseName = labelOf(COURSES, submitted.course, isUr);
    return (
      <div {...root} className="min-h-[70vh] flex items-center justify-center bg-[#f7f3ea] px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-8 text-center border-t-4 border-[#c9a54c]">
          <FaCheckCircle className="mx-auto text-green-600 text-6xl" />
          <h2 className="mt-4 font-display text-3xl font-medium text-[#0f1f45]">
            {t({ en: "JazakAllah, ", ur: "جزاک اللہ، " })}
            {submitted.fullName}!
          </h2>
          <p className="mt-2 text-gray-600">
            {isUr ? (
              <>
                آپ کا <strong>{courseName}</strong> کے لیے داخلہ فارم موصول ہو گیا ہے۔ ہماری ٹیم جلد واٹس ایپ
                پر آپ سے رابطہ کرے گی
                {submitted.freeTrial ? " تاکہ آپ کی مفت آزمائشی کلاس طے کی جا سکے" : ""}۔
              </>
            ) : (
              <>
                Your enrollment for <strong>{courseName}</strong> has been received. Our team will
                contact you on WhatsApp soon
                {submitted.freeTrial ? " to schedule your free trial class" : ""}.
              </>
            )}
          </p>
          <a
            href={whatsappLink(submitted, isUr)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            <FaWhatsapp className="text-xl" /> {t({ en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" })}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div {...root} className="bg-[#f7f3ea] px-4 py-12 sm:py-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl max-w-2xl mx-auto overflow-hidden"
      >
        <div className="bg-[#0f1f45] px-6 sm:px-8 py-6 text-center border-b-4 border-[#c9a54c]">
          <p className="text-[#c9a54c] text-xs font-bold uppercase tracking-[0.2em]">
            {t({ en: "Fahmul Uloom Academy", ur: "فہم العلوم اکیڈمی" })}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-white">
            {t({ en: "Online Quran Classes — Enrollment", ur: "آن لائن قرآن کلاسز — داخلہ فارم" })}
          </h1>
          <p className="mt-2 text-gray-300 text-sm">
            {t({
              en: "Takes about 1 minute. We'll contact you on WhatsApp to finalise your admission.",
              ur: "صرف ایک منٹ لگے گا۔ داخلہ مکمل کرنے کے لیے ہم واٹس ایپ پر آپ سے رابطہ کریں گے۔",
            })}
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* 1. Contact */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#0f1f45]">
              {t({ en: "1. Contact Information", ur: "۱۔ رابطے کی معلومات" })}
            </h2>
            <label className="block">
              <Label t={t}>
                {t({
                  en: "Student's Full Name (or Parent's Name for a child)",
                  ur: "طالب علم کا پورا نام (بچے کی صورت میں والد/والدہ کا نام)",
                })}
              </Label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                className={inputCls}
                placeholder={t({ en: "e.g. Muhammad Ahmed", ur: "مثلاً محمد احمد" })}
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <Label t={t}>{t({ en: "WhatsApp Number", ur: "واٹس ایپ نمبر" })}</Label>
                <input
                  name="whatsapp"
                  type="tel"
                  dir="ltr"
                  value={form.whatsapp}
                  onChange={handleChange}
                  required
                  pattern="^\+?[0-9\s\-]{8,20}$"
                  title={t({
                    en: "Enter your WhatsApp number with country code, e.g. +92 300 1234567",
                    ur: "ملک کے کوڈ کے ساتھ واٹس ایپ نمبر لکھیں، مثلاً 1234567 300 92+",
                  })}
                  className={`${inputCls} text-left`}
                  placeholder="+92 300 1234567"
                />
                <span className="text-xs text-gray-500">
                  {t({ en: "Include country code (+92, +44, +1 …)", ur: "ملک کا کوڈ ضرور لکھیں (+92، +44، +1 …)" })}
                </span>
              </label>
              <label className="block">
                <Label optional t={t}>{t({ en: "Email Address", ur: "ای میل" })}</Label>
                <input
                  name="email"
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={handleChange}
                  className={`${inputCls} text-left`}
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <Label t={t}>{t({ en: "Country", ur: "ملک" })}</Label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  required
                  className={inputCls}
                  placeholder={t({ en: "e.g. Pakistan", ur: "مثلاً پاکستان" })}
                />
              </label>
              <label className="block">
                <Label optional t={t}>{t({ en: "City", ur: "شہر" })}</Label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={inputCls}
                  placeholder={t({ en: "e.g. Karachi", ur: "مثلاً کراچی" })}
                />
              </label>
            </div>
          </section>

          {/* 2. Student profile */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">
              {t({ en: "2. Student Profile", ur: "۲۔ طالب علم کی تفصیل" })}
            </h2>
            <div className="mt-3">
              <Label t={t}>{t({ en: "Who is the student?", ur: "طالب علم کون ہے؟" })}</Label>
              <Choice name="studentType" options={STUDENT_TYPES} value={form.studentType} onChange={handleChange} required isUr={isUr} />
            </div>
            <div className="mt-4">
              <Label t={t}>{t({ en: "Preferred Teacher", ur: "استاد کی ترجیح" })}</Label>
              <Choice name="teacherPreference" options={TEACHER_PREFS} value={form.teacherPreference} onChange={handleChange} isUr={isUr} />
            </div>
          </section>

          {/* 3. Course */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">{t({ en: "3. Course", ur: "۳۔ کورس" })}</h2>
            <label className="block mt-3">
              <Label t={t}>{t({ en: "Select Course", ur: "کورس منتخب کریں" })}</Label>
              <select name="course" value={form.course} onChange={handleChange} required className={inputCls}>
                <option value="">{t({ en: "Choose a course…", ur: "کورس منتخب کریں…" })}</option>
                {COURSES.map((c) => (
                  <option key={c.value} value={c.value}>{isUr ? c.ur : c.value}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 flex items-start gap-3 rounded-lg border border-[#c9a54c]/60 bg-[#c9a54c]/10 p-3 cursor-pointer">
              <input type="checkbox" name="freeTrial" checked={form.freeTrial} onChange={handleChange} className="mt-1 h-4 w-4 accent-[#0f1f45]" />
              <span className="text-sm text-[#0f1f45]">
                <strong>{t({ en: "Yes, I want a FREE trial class first", ur: "جی ہاں، پہلے مفت آزمائشی کلاس چاہیے" })}</strong>
                <span className="block text-gray-600">
                  {t({ en: "Try a class before you commit — no charge.", ur: "فیصلہ کرنے سے پہلے ایک کلاس آزمائیں — بالکل مفت۔" })}
                </span>
              </span>
            </label>
          </section>

          {/* 4. Schedule */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">
              {t({ en: "4. Schedule & Timing", ur: "۴۔ دن اور اوقات" })}
            </h2>
            <div className="mt-3">
              <Label t={t}>{t({ en: "Preferred Days", ur: "پسندیدہ دن" })}</Label>
              <Choice name="preferredDays" options={DAYS} value={form.preferredDays} onChange={handleChange} isUr={isUr} />
            </div>
            <div className="mt-4">
              <Label t={t}>{t({ en: "Preferred Time", ur: "پسندیدہ وقت" })}</Label>
              <Choice name="preferredTime" options={TIMES} value={form.preferredTime} onChange={handleChange} required isUr={isUr} />
            </div>
          </section>

          {/* 5. Notes */}
          <section>
            <label className="block">
              <Label optional t={t}>{t({ en: "Any special notes or questions?", ur: "کوئی خاص بات یا سوال؟" })}</Label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                maxLength={1000}
                className={inputCls}
                placeholder={t({
                  en: "e.g. child's age, current Quran reading level…",
                  ur: "مثلاً بچے کی عمر، قرآن پڑھنے کی موجودہ سطح…",
                })}
              />
            </label>
          </section>

          {state === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {t({
                en: "Sorry, we couldn't submit your form right now. Please try again, or send your details to us on ",
                ur: "معذرت، اس وقت فارم جمع نہیں ہو سکا۔ دوبارہ کوشش کریں، یا اپنی تفصیلات ہمیں ",
              })}
              <a href={whatsappLink(form, isUr)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                {t({ en: "WhatsApp", ur: "واٹس ایپ" })}
              </a>
              {t({ en: ".", ur: " پر بھیج دیں۔" })}
            </div>
          )}

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full bg-gradient-to-r from-[#d9b75e] to-[#c9a54c] hover:from-[#c9a54c] hover:to-[#b8933c] disabled:opacity-60 text-[#0f1f45] font-extrabold py-3.5 rounded-lg shadow-md transition text-lg"
          >
            {state === "sending"
              ? t({ en: "Submitting…", ur: "جمع ہو رہا ہے…" })
              : t({ en: "Submit Enrollment", ur: "داخلہ فارم جمع کریں" })}
          </button>
        </div>
      </form>
    </div>
  );
}
