import type { Metadata } from "next";
import { Geist_Mono, Inter, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./design/tokens.css";
import "./design/shell.css";
import "./globals.css";
import "./dark-fixes.css";
import "./mobile-fixes.css";
import "./design/pages.css";
import "./design/rich.css";
import LangSync from "./design/lang-sync";

// cyrillic-ext carries the Tajik letters Ғ Ӣ Қ Ӯ Ҳ Ҷ; latin-only fonts would fall back to system glyphs.
const sans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "НИИ «Строительство и архитектура» — Республика Таджикистан",
    template: "%s · НИИ «Строительство и архитектура»",
  },
  description:
    "Научно-исследовательский институт «Строительство и архитектура»: испытания строительных материалов, экспертиза, проектирование, обучение и реестр сертификатов.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tg"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${display.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <LangSync />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
