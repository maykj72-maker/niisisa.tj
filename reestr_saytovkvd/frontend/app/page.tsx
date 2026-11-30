import type { Metadata } from "next";
import HomeContent from "./home/home-content";

export const metadata: Metadata = {
  title: { absolute: "НИИ «Строительство и архитектура» — Республика Таджикистан" },
  description:
    "Испытания строительных материалов, обследование зданий, проектирование, нормативные документы и обучение. Государственное унитарное предприятие, основано в 2006 году.",
};

export default function Home() {
  return <HomeContent />;
}
