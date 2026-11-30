"use client";

import { useSiteLanguage } from "./architecture/site-language";

/**
 * Returns a picker: tr("Русский текст", "Матни тоҷикӣ", "English text").
 * The English text is optional; pages not yet translated show Russian for English visitors.
 */
export function useTr() {
  const language = useSiteLanguage();
  return (ru: string, tg: string, en?: string) => (language === "tg" ? tg : language === "en" ? en ?? ru : ru);
}
