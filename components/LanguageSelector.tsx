"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { LANGUAGES, t, type Language } from "@/lib/i18n";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <span className="material-symbols-outlined text-sm text-white">{t("language", language)}</span>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="rounded-md border border-white bg-white bg-opacity-30 px-3 py-1 text-sm font-medium text-lack transition-colors hover:bg-opacity-50 focus:outline-none focus:ring-2 focus:ring-white"
      >
        {(Object.entries(LANGUAGES) as [Language, string][]).map(([code, name]) => (
          <option key={code} value={code} className="bg-white text-black">
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
