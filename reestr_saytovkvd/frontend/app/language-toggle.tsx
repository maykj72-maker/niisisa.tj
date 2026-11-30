"use client";

import { setSiteLanguage, useSiteLanguage, type SiteLanguage } from "./architecture/site-language";

const options: { code: SiteLanguage; label: string; name: string }[] = [
  { code: "tg", label: "TJ", name: "Тоҷикӣ" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "en", label: "EN", name: "English" },
];

export default function LanguageToggle() {
  const language = useSiteLanguage();
  return (
    <div className="language-toggle" role="group" aria-label="Забон / Язык / Language">
      {options.map(({ code, label, name }) => (
        <button key={code} type="button" lang={code} title={name} aria-pressed={language === code} onClick={() => setSiteLanguage(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}
