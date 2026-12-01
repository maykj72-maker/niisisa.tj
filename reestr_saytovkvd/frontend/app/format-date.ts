// Tajik has no reliable ICU locale data in browsers (tg-TJ silently falls back to English), so its month names are explicit.
const TG_MONTHS = ["январи", "феврали", "марти", "апрели", "майи", "июни", "июли", "августи", "сентябри", "октябри", "ноябри", "декабри"];

export function formatLongDate(date: Date, language: "tg" | "ru" | "en"): string {
  if (language === "tg") return `${date.getDate()} ${TG_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  return new Intl.DateTimeFormat(language === "en" ? "en-GB" : "ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(date);
}
