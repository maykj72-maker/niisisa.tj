"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import NewsFeed from "../architecture/news-feed";
import SiteNavigation from "../site-navigation";
import SiteFooter from "../site-footer";
import { useSiteLanguage } from "../architecture/site-language";
import "../architecture/architecture.css";
import "../architecture/modern-theme.css";

export default function NewsPageContent() {
  const language = useSiteLanguage();
  const isRussian = language !== "tg";
  const isEn = language === "en";

  return (
    <main className="architecture-site" lang={language}>
      <div className="portal-ribbon">
        <div className="portal-container portal-ribbon__inner">
          <span>{isEn ? "Republic of Tajikistan" : isRussian ? "Республика Таджикистан" : "Ҷумҳурии Тоҷикистон"}</span>
          <div className="portal-ribbon__actions">
            <a href={`https://egov.tj/site/arhitekture-tjk?lang=${language}`} target="_blank" rel="noreferrer">
              {isEn ? "Committee for Architecture and Construction" : isRussian ? "Комитет по архитектуре и строительству" : "Сомонаи Кумитаи меъморӣ ва сохтмон"} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <SiteNavigation />

      <section className="portal-feature-news portal-section">
        <div className="portal-container">
          <div className="portal-section-heading">
            <div>
              <p className="portal-kicker">{isEn ? "Anniversary year · 2006–2026" : isRussian ? "Юбилейный год · 2006–2026" : "Соли ҷашнӣ · 2006–2026"}</p>
              <h2>{isEn ? "20 years of development and creation" : isRussian ? "20 лет развития и созидания" : "20 сол дар роҳи рушд ва созандагӣ"}</h2>
            </div>
          </div>
          <article className="portal-feature-news__story">
            <div className="portal-feature-news__poster">
              <Image
                src="/anniversary-20-years.jpg"
                alt={isEn ? "Poster for the institute's 20th anniversary, Dushanbe, 2026" : isRussian ? "Плакат к 20-летию института, Душанбе, 2026" : "Постери 20-солагии пажӯҳишгоҳ, Душанбе, 2026"}
                width={755}
                height={1078}
                sizes="(max-width: 720px) 100vw, (max-width: 1020px) 42vw, 360px"
                priority
              />
            </div>
            <div className="portal-feature-news__details">
              <p className="portal-feature-news__label">{isEn ? "4 July 2006 · Resolution No. 311" : isRussian ? "4 июля 2006 · Постановление № 311" : "4 июли 2006 · Қарори №311"}</p>
              <h3>{isEn ? "The institute marks 20 years since its founding" : isRussian ? "Институт отмечает 20-летие со дня основания" : "Пажӯҳишгоҳ 20-солагии таъсисёбиро таҷлил мекунад"}</h3>
              <p>
                {isRussian
                  ? (isEn ? "The state unitary enterprise “Research Institute Construction and Architecture” was established by a resolution of the Government of the Republic of Tajikistan. The 2026 anniversary edition presents the institute's history, leadership, projects, laboratories and centres." : "Государственное унитарное предприятие «Научно-исследовательский институт «Строительство и архитектура»» создано постановлением Правительства Республики Таджикистан. Юбилейное издание 2026 года представляет историю института, руководителей, проекты, лаборатории и центры.")
                  : "Корхонаи воҳиди давлатии «Пажӯҳишгоҳи илмию тадқиқотии «Сохтмон ва меъморӣ»» бо қарори Ҳукумати Ҷумҳурии Тоҷикистон таъсис ёфтааст. Нашрияи ҷашнии соли 2026 таърихи пажӯҳишгоҳ, роҳбарон, лоиҳаҳо ва фаъолияти озмоишгоҳу марказҳои онро муаррифӣ мекунад."}
              </p>
              <div className="portal-feature-news__facts">
                <span>{isEn ? "More than 199 construction regulatory documents developed" : isRussian ? "Разработано более 199 строительных нормативных документов" : "Зиёда аз 199 ҳуҷҷати меъёрии сохтмонӣ таҳия шудааст"}</span>
                <span>{isEn ? "Professional training courses held since 2014" : isRussian ? "Курсы повышения квалификации проводятся с 2014 года" : "Курсҳои такмили ихтисос аз соли 2014 амал мекунанд"}</span>
              </div>
              <div className="portal-feature-news__actions">
                <Link className="portal-button portal-button--dark" href="/architecture#about">
                  {isEn ? "History and areas of work" : isRussian ? "История и направления" : "Шиносоӣ бо таърих ва бахшҳо"} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="portal-news portal-section">
        <div className="portal-container portal-news-page__inner">
          <div className="portal-news-page__heading">
            <p className="portal-kicker">{isEn ? "News and announcements" : isRussian ? "Новости и объявления" : "Ахбор ва эълонҳо"}</p>
            <h1>{isEn ? "Institute news" : isRussian ? "Новости института" : "Ахбори пажӯҳишгоҳ"}</h1>
            <p className="portal-news__copy">
              {isRussian
                ? (isEn ? "Select a news item to open its full text. Managers and administrators can add new material and photos here." : "Выберите новость, чтобы открыть полный текст. Руководители и администраторы могут добавлять сюда новые материалы и фотографии.")
                : "Хабарро интихоб кунед, то матни пурраи он кушода шавад. Роҳбарон ва администраторҳо метавонанд аз ҳамин бахш маълумот ва аксҳои навро ба сомона илова кунанд."}
            </p>
          </div>
          <NewsFeed language={language} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
