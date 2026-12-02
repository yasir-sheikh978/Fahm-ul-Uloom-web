import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLocationDot, FaSackDollar } from "react-icons/fa6";
import { API_BASE } from "../../config/api";
import { useLang } from "../../i18n/LanguageContext";

const inputBase =
  "w-full py-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500";
const iconBase = "absolute start-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm";
const labelBase = "block text-sm font-medium mb-1 text-gray-700";

const DonationForm = () => {
  const { t } = useLang();
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [lastname, setLastName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/donations/intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, lastname, email, address, amount }),
      });
      if (!res.ok) throw new Error("Failed to send");

      setSubmitted(true);
      setName("");
      setLastName("");
      setEmail("");
      setAddress("");
      setAmount("");

      // Guide the donor to the Easypaisa/Bank details to complete the transfer
      document.getElementById("bank-details")?.scrollIntoView({ behavior: "smooth" });
    } catch {
      setError(
        t({
          en: "Something went wrong. Please try again or contact us on WhatsApp.",
          ur: "کچھ مسئلہ پیش آ گیا۔ دوبارہ کوشش کریں یا واٹس ایپ پر رابطہ کریں۔",
        })
      );
    } finally {
      setLoading(false);
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden">
      <div className="bg-blue-950 px-6 py-5">
        <h2 className="text-2xl font-bold text-white">{t({ en: "Donate Now", ur: "ابھی عطیہ دیں" })}</h2>
        <p className="text-blue-200 text-sm mt-1">
          {t({
            en: "Every contribution helps a student learn.",
            ur: "آپ کا ہر عطیہ کسی طالب علم کی تعلیم کا ذریعہ بنتا ہے۔",
          })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelBase} htmlFor="name">
              {t({ en: "Name", ur: "نام" })}
            </label>
            <div className="relative">
              <FaUser className={iconBase} />
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={`${inputBase} ps-9 pe-3`}
              />
            </div>
          </div>
          <div>
            <label className={labelBase} htmlFor="lastname">
              {t({ en: "Last Name", ur: "خاندانی نام" })}
            </label>
            <input
              type="text"
              id="lastname"
              value={lastname}
              onChange={(e) => setLastName(e.target.value)}
              required
              className={`${inputBase} px-3`}
            />
          </div>
        </div>

        <div>
          <label className={labelBase} htmlFor="email">
            {t({ en: "Email", ur: "ای میل" })}
          </label>
          <div className="relative" dir="ltr">
            <FaEnvelope className={iconBase} />
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`${inputBase} ps-9 pe-3`}
            />
          </div>
        </div>

        <div>
          <label className={labelBase} htmlFor="address">
            {t({ en: "Address", ur: "پتہ" })}
          </label>
          <div className="relative">
            <FaLocationDot className={iconBase} />
            <input
              type="text"
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className={`${inputBase} ps-9 pe-3`}
            />
          </div>
        </div>

        <div>
          <label className={labelBase} htmlFor="amount">
            {t({ en: "Donation Amount ($)", ur: "عطیے کی رقم ($)" })}
          </label>
          <div className="relative" dir="ltr">
            <FaSackDollar className={iconBase} />
            <input
              type="number"
              min="1"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className={`${inputBase} ps-9 pe-3`}
            />
          </div>
        </div>

        {submitted && (
          <div className="p-3 bg-green-100 text-green-800 rounded-lg text-sm font-medium">
            {t({
              en: "Thank you! We've been notified — please complete your donation using the Easypaisa/Bank details below.",
              ur: "جزاک اللہ! ہمیں اطلاع مل گئی ہے — براہِ کرم نیچے دی گئی ایزی پیسہ / بینک کی تفصیلات سے اپنا عطیہ مکمل کریں۔",
            })}
          </div>
        )}
        {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-950 py-3 rounded-lg hover:bg-blue-800 transition text-white font-semibold shadow-lg shadow-blue-950/20 disabled:opacity-60"
        >
          {loading
            ? t({ en: "Sending...", ur: "بھیجا جا رہا ہے..." })
            : t({ en: "Notify Us & Continue", ur: "ہمیں اطلاع دیں اور آگے بڑھیں" })}
        </button>
      </form>
    </div>
  );
};

export default DonationForm;
