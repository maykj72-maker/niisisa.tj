"use client";

import { useEffect } from "react";
import { useSiteLanguage } from "../architecture/site-language";

/** Keeps <html lang> in step with the chosen site language (screen readers, hyphenation, fonts). */
export default function LangSync() {
  const language = useSiteLanguage();
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return null;
}
