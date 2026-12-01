import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { API_BASE } from "../config/api";

const COURSES = [
  "Qaida Classes for Beginners",
  "Quran Reading (Nazra Quran)",
  "Tafseer-e-Quran Course",
  "Namaz Course",
  "Farz Uloom Course",
];
const STUDENT_TYPES = ["Child", "Adult (Male)", "Adult (Female)"];
const TEACHER_PREFS = ["Male Teacher", "Female Teacher", "No Preference"];
const DAYS = ["Weekdays (Mon - Fri)", "Weekends (Sat - Sun)", "Flexible / Any Day"];
const TIMES = ["Morning", "Afternoon", "Evening", "Late Night"];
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

function Label({ children, optional }) {
  return (
    <span className="block text-sm font-semibold text-[#0f1f45]">
      {children}
      {optional ? (
        <span className="ml-1 font-normal text-gray-400">(optional)</span>
      ) : (
        <span className="ml-0.5 text-red-500">*</span>
      )}
    </span>
  );
}

// Pill-style single choice (radio group)
function Choice({ name, options, value, onChange, required }) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {options.map((opt) => (
        <label key={opt} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={opt}
            checked={value === opt}
            onChange={onChange}
            required={required}
            className="peer sr-only"
          />
          <span className="inline-block rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 transition peer-checked:bg-[#0f1f45] peer-checked:border-[#0f1f45] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#c9a54c] hover:border-[#0f1f45]">
            {opt}
          </span>
        </label>
      ))}
    </div>
  );
}

function whatsappLink(f) {
  const text = [
    "Assalam-o-Alaikum Fahmul Uloom Academy! I want to register for Online Quran Classes.",
    `Name: ${f.fullName}`,
    `Course: ${f.course}${f.freeTrial ? " (Free Trial Class)" : ""}`,
    `Student: ${f.studentType}`,
    `Country/City: ${[f.country, f.city].filter(Boolean).join(", ")}`,
    `Timing: ${f.preferredDays}, ${f.preferredTime}`,
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Short enrollment form for Online Quran Classes (linked from the home popup).
export default function EnrollmentForm() {
  const [searchParams] = useSearchParams();
  const preset = searchParams.get("course");
  const [form, setForm] = useState({
    ...EMPTY,
    course: COURSES.includes(preset) ? preset : "",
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
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#f7f3ea] px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-8 text-center border-t-4 border-[#c9a54c]">
          <FaCheckCircle className="mx-auto text-green-600 text-6xl" />
          <h2 className="mt-4 font-display text-3xl font-medium text-[#0f1f45]">JazakAllah, {submitted.fullName}!</h2>
          <p className="mt-2 text-gray-600">
            Your enrollment for <strong>{submitted.course}</strong> has been received. Our team
            will contact you on WhatsApp soon
            {submitted.freeTrial ? " to schedule your free trial class" : ""}.
          </p>
          <a
            href={whatsappLink(submitted)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            <FaWhatsapp className="text-xl" /> Message us on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f7f3ea] px-4 py-12 sm:py-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl max-w-2xl mx-auto overflow-hidden"
      >
        <div className="bg-[#0f1f45] px-6 sm:px-8 py-6 text-center border-b-4 border-[#c9a54c]">
          <p className="text-[#c9a54c] text-xs font-bold uppercase tracking-[0.2em]">
            Fahmul Uloom Academy
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-white">
            Online Quran Classes — Enrollment
          </h1>
          <p className="mt-2 text-gray-300 text-sm">
            Takes about 1 minute. We&apos;ll contact you on WhatsApp to finalise your admission.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* 1. Contact */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#0f1f45]">1. Contact Information</h2>
            <label className="block">
              <Label>Student&apos;s Full Name (or Parent&apos;s Name for a child)</Label>
              <input name="fullName" value={form.fullName} onChange={handleChange} required className={inputCls} placeholder="e.g. Muhammad Ahmed" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <Label>WhatsApp Number</Label>
                <input
                  name="whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={handleChange}
                  required
                  pattern="^\+?[0-9\s\-]{8,20}$"
                  title="Enter your WhatsApp number with country code, e.g. +92 300 1234567"
                  className={inputCls}
                  placeholder="+92 300 1234567"
                />
                <span className="text-xs text-gray-500">Include country code (+92, +44, +1 …)</span>
              </label>
              <label className="block">
                <Label optional>Email Address</Label>
                <input name="email" type="email" value={form.email} onChange={handleChange} className={inputCls} placeholder="you@example.com" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <Label>Country</Label>
                <input name="country" value={form.country} onChange={handleChange} required className={inputCls} placeholder="e.g. Pakistan" />
              </label>
              <label className="block">
                <Label optional>City</Label>
                <input name="city" value={form.city} onChange={handleChange} className={inputCls} placeholder="e.g. Karachi" />
              </label>
            </div>
          </section>

          {/* 2. Student profile */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">2. Student Profile</h2>
            <div className="mt-3">
              <Label>Who is the student?</Label>
              <Choice name="studentType" options={STUDENT_TYPES} value={form.studentType} onChange={handleChange} required />
            </div>
            <div className="mt-4">
              <Label>Preferred Teacher</Label>
              <Choice name="teacherPreference" options={TEACHER_PREFS} value={form.teacherPreference} onChange={handleChange} />
            </div>
          </section>

          {/* 3. Course */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">3. Course</h2>
            <label className="block mt-3">
              <Label>Select Course</Label>
              <select name="course" value={form.course} onChange={handleChange} required className={inputCls}>
                <option value="">Choose a course…</option>
                {COURSES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 flex items-start gap-3 rounded-lg border border-[#c9a54c]/60 bg-[#c9a54c]/10 p-3 cursor-pointer">
              <input type="checkbox" name="freeTrial" checked={form.freeTrial} onChange={handleChange} className="mt-1 h-4 w-4 accent-[#0f1f45]" />
              <span className="text-sm text-[#0f1f45]">
                <strong>Yes, I want a FREE trial class first</strong>
                <span className="block text-gray-600">Try a class before you commit — no charge.</span>
              </span>
            </label>
          </section>

          {/* 4. Schedule */}
          <section>
            <h2 className="text-lg font-bold text-[#0f1f45]">4. Schedule &amp; Timing</h2>
            <div className="mt-3">
              <Label>Preferred Days</Label>
              <Choice name="preferredDays" options={DAYS} value={form.preferredDays} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <Label>Preferred Time</Label>
              <Choice name="preferredTime" options={TIMES} value={form.preferredTime} onChange={handleChange} required />
            </div>
          </section>

          {/* 5. Notes */}
          <section>
            <label className="block">
              <Label optional>Any special notes or questions?</Label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                maxLength={1000}
                className={inputCls}
                placeholder="e.g. child's age, current Quran reading level…"
              />
            </label>
          </section>

          {state === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Sorry, we couldn&apos;t submit your form right now. Please try again, or send
              your details to us on{" "}
              <a href={whatsappLink(form)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                WhatsApp
              </a>
              .
            </div>
          )}

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full bg-gradient-to-r from-[#d9b75e] to-[#c9a54c] hover:from-[#c9a54c] hover:to-[#b8933c] disabled:opacity-60 text-[#0f1f45] font-extrabold py-3.5 rounded-lg shadow-md transition text-lg"
          >
            {state === "sending" ? "Submitting…" : "Submit Enrollment"}
          </button>
        </div>
      </form>
    </div>
  );
}
