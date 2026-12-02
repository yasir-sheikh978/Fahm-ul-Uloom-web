import React, { useState, useRef } from "react";
import emailjs from "emailjs-com";
import imageCompression from "browser-image-compression";
import { FaUser, FaEnvelope, FaPhone, FaPaperclip } from "react-icons/fa6";
import { useLang } from "../i18n/LanguageContext";

const inputBase =
  "w-full py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
const iconBase = "absolute start-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm";

const CustomForm = () => {
  const { t, root } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [img, setimg] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        // Compress the image to stay under EmailJS's 50KB variable limit
        const options = {
          maxSizeMB: 0.05,
          maxWidthOrHeight: 800,
          useWebWorker: true,
        };
        const compressedFile = await imageCompression(file, options);

        const reader = new FileReader();
        reader.onloadend = () => {
          setimg(reader.result); // compressed image as Base64
        };
        reader.readAsDataURL(compressedFile);
      } catch {
        // ignore — the question can still be sent without the image
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = { name, email, phoneNumber, message, img };

    // Auto-reply email text (kept in English)
    const dummy =
      "Thank you for contacting us! We’ve received your Question, and you can expect a reply within 10 days .";
    const dummy2 = "If you need a quick fatwa, please contact us at this number: 03009214180";

    emailjs
      .send("service_moxew3c", "template_71wdf83", templateParams, "cXCGc231ud9jHkTt9")
      .then(
        () => {
          setName("");
          setEmail("");
          setPhoneNumber("");
          setMessage("");
          if (fileInputRef.current) fileInputRef.current.value = "";
          setimg(null);

          // Send auto-reply
          emailjs
            .send("service_moxew3c", "template_7bx3fwl", { email, dummy, dummy2, name }, "cXCGc231ud9jHkTt9")
            .then(() => {
              alert(
                t({
                  en: "Your message was sent! You will receive a confirmation email shortly.",
                  ur: "آپ کا سوال بھیج دیا گیا ہے! جلد ہی آپ کو تصدیقی ای میل موصول ہوگی۔",
                })
              );
            })
            .catch((error) => console.error("Auto-reply failed...", error))
            .finally(() => setLoading(false));
        },
        () => {
          alert(
            t({
              en: "Variables size limit. The maximum allowed variables size is 50Kb",
              ur: "سوال نہیں بھیجا جا سکا — تصویر یا متن بہت بڑا ہے (زیادہ سے زیادہ 50KB)۔ چھوٹی تصویر کے ساتھ دوبارہ کوشش کریں۔",
            })
          );
          setLoading(false);
        }
      );
  };

  return (
    <div {...root} className="bg-cream pb-12 px-4">
      <div className="w-full sm:w-[70vw] md:w-[550px] mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-blue-950 px-6 py-5">
          <h2 className="font-display text-3xl font-medium text-white">
            {t({ en: "Ask Your Question", ur: "اپنا سوال پوچھیں" })}
          </h2>
          <p className="text-blue-200 text-sm mt-1">
            {t({
              en: "We'll get back to you within 10 days, in sha Allah.",
              ur: "ان شاء اللہ ۱۰ دن کے اندر آپ کو جواب دیا جائے گا۔",
            })}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              {t({ en: "Name", ur: "نام" })}
            </label>
            <div className="relative">
              <FaUser className={iconBase} />
              <input
                type="text"
                id="name"
                placeholder={t({ en: "Enter Your Name", ur: "اپنا نام لکھیں" })}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={`${inputBase} ps-9 pe-3`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              {t({ en: "Email", ur: "ای میل" })}
            </label>
            <div className="relative" dir="ltr">
              <FaEnvelope className={iconBase} />
              <input
                type="email"
                id="email"
                placeholder={t({ en: "Enter Your Email", ur: "اپنی ای میل لکھیں" })}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`${inputBase} ps-9 pe-3`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
              {t({ en: "Phone Number", ur: "فون نمبر" })}
            </label>
            <div className="relative" dir="ltr">
              <FaPhone className={iconBase} />
              <input
                type="number"
                id="phoneNumber"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
                placeholder={t({ en: "Please enter WhatsApp number", ur: "واٹس ایپ نمبر لکھیں" })}
                className={`${inputBase} ps-9 pe-3`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              {t({ en: "Your Question", ur: "آپ کا سوال" })}
            </label>
            <textarea
              id="message"
              rows="5"
              value={message}
              placeholder={t({ en: "Ask your question in detail...", ur: "اپنا سوال تفصیل سے لکھیں..." })}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs font-semibold uppercase tracking-wide">
              {t({ en: "Optional", ur: "اختیاری" })}
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <div>
            <label htmlFor="img" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
              <FaPaperclip className="text-gray-400" />
              {t({
                en: "Attach an image (e.g. a screenshot related to your question)",
                ur: "تصویر منسلک کریں (مثلاً سوال سے متعلق اسکرین شاٹ)",
              })}
            </label>
            <input
              id="img"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-[100%] bg-blue-950 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-200 shadow-lg shadow-blue-950/20"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                {t({ en: "Sending...", ur: "بھیجا جا رہا ہے..." })}
              </span>
            ) : (
              t({ en: "Submit", ur: "سوال بھیجیں" })
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CustomForm;
