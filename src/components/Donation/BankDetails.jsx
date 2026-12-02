import React, { useState } from "react";
import { FaMobileScreenButton, FaBuildingColumns, FaRegCopy, FaCheck } from "react-icons/fa6";
import { useLang } from "../../i18n/LanguageContext";

const ACCOUNT_TITLE = "Sheikh Muhammad Yasir Qadri";

const PAYMENT_METHODS = [
  {
    icon: FaMobileScreenButton,
    label: { en: "Easypaisa / NayaPay", ur: "ایزی پیسہ / نیا پے" },
    value: "0300 9214180",
    raw: "03009214180",
  },
  {
    icon: FaBuildingColumns,
    label: { en: "Meezan Bank — Account Number", ur: "میزان بینک — اکاؤنٹ نمبر" },
    value: "0109 6105 18",
    raw: "0109610518",
    extra: { en: "Branch Code: 9985", ur: "برانچ کوڈ: 9985" },
  },
];

export default function BankDetails() {
  const { t, root } = useLang();
  const [copied, setCopied] = useState(null);

  const handleCopy = async (raw) => {
    try {
      await navigator.clipboard.writeText(raw);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = raw;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(raw);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div {...root} id="bank-details" className="bg-cream py-10 md:py-16 px-4 scroll-mt-24">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-center text-navy mb-3">
          {t({ en: "Donate via Easypaisa or Bank Transfer", ur: "ایزی پیسہ یا بینک ٹرانسفر سے عطیہ دیں" })}
        </h2>
        <p className="text-center text-gray-600 mb-8">
          {t({
            en: "Prefer a direct transfer? Send your donation using the details below — for donors inside and outside Pakistan.",
            ur: "براہِ راست رقم بھیجنا چاہتے ہیں؟ نیچے دی گئی تفصیلات سے عطیہ بھیجیں — پاکستان کے اندر اور بیرونِ ملک دونوں کے لیے۔",
          })}
        </p>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-blue-50 border-b border-gray-200 px-5 py-3 text-center">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
              {t({ en: "Account Title", ur: "اکاؤنٹ ٹائٹل" })}
            </p>
            {/* Account title stays in English, exactly as registered with the bank */}
            <p lang="en" dir="ltr" className="text-blue-950 font-bold font-sans">
              {ACCOUNT_TITLE}
            </p>
          </div>
          <div className="divide-y divide-gray-100">
            {PAYMENT_METHODS.map(({ icon: Icon, label, value, raw, extra }) => (
              <div key={raw} className="flex items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-blue-950 text-white">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{t(label)}</p>
                    <p dir="ltr" className="text-gray-900 font-bold text-lg tracking-wide break-all text-start">
                      {value}
                    </p>
                    {extra && <p className="text-xs text-gray-500 font-medium mt-0.5">{t(extra)}</p>}
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(raw)}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition ${
                    copied === raw ? "bg-green-600 text-white" : "bg-blue-950 text-white hover:bg-blue-800"
                  }`}
                >
                  {copied === raw ? (
                    <>
                      <FaCheck /> {t({ en: "Copied", ur: "کاپی ہو گیا" })}
                    </>
                  ) : (
                    <>
                      <FaRegCopy /> {t({ en: "Copy", ur: "کاپی کریں" })}
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          {t({ en: "After sending, please share your transaction screenshot on", ur: "رقم بھیجنے کے بعد براہِ کرم ٹرانزیکشن کا اسکرین شاٹ" })}{" "}
          <a
            href="https://wa.me/923009214180"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-950 font-semibold hover:underline"
          >
            {t({ en: "WhatsApp", ur: "واٹس ایپ" })}
          </a>{" "}
          {t({ en: "so we can confirm your donation.", ur: "پر بھیجیں تاکہ ہم آپ کے عطیے کی تصدیق کر سکیں۔" })}
        </p>
      </div>
    </div>
  );
}
