"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, FlaskConical, GraduationCap, Landmark, Monitor, Ruler, ScrollText, ShieldCheck, Printer } from "lucide-react";
import SiteNavigation from "../site-navigation";
import SiteFooter from "../site-footer";
import { API_BASE } from "../api-config";
import { useTr } from "../i18n";
import { useSiteLanguage } from "../architecture/site-language";
import { leaders } from "../architecture/organization-data";
import HomeCmsSections, { SlideDots, useHomeSlides } from "./home-cms";
import { cmsText } from "../cms";
import "./home.css";

type NewsItem = { id: string; title: string; title_ru?: string | null; category: string; category_ru?: string | null; published_at: string };

const areas = [
  { icon: Landmark, ru: "Градостроительство и планирование", tg: "Шаҳрсозӣ ва банақшагирӣ", en: "Urban planning" },
  { icon: Ruler, ru: "Проектирование зданий и сооружений", tg: "Лоиҳакашии бино ва иншоот", en: "Building and structure design" },
  { icon: ShieldCheck, ru: "Инженерные изыскания и обследование", tg: "Ҷустуҷӯҳои муҳандисӣ ва муоина", en: "Engineering surveys and inspection" },
  { icon: FlaskConical, ru: "Испытания строительных материалов", tg: "Озмоиши масолеҳи сохтмонӣ", en: "Construction materials testing" },
  { icon: ScrollText, ru: "Наука и нормативные документы", tg: "Илм ва ҳуҷҷатҳои меъёрӣ", en: "Research and standards" },
  { icon: GraduationCap, ru: "Обучение и аттестация", tg: "Таълим ва аттестатсия", en: "Training and certification" },
  { icon: Monitor, ru: "Цифровые технологии", tg: "Технологияҳои рақамӣ", en: "Digital technologies" },
  { icon: Printer, ru: "Консультации и издательские услуги", tg: "Машварат ва табъу нашр", en: "Consulting and publishing" },
];

const roles = {
  ru: ["Директор", "Директор", "Директор"],
  tg: ["Директор", "Директор", "Директор"],
  en: ["Director", "Director", "Director"],
};

export default function HomeContent() {
  const tr = useTr();
  const language = useSiteLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const { slides, slide, index: slideIndex, setIndex: setSlideIndex } = useHomeSlides();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/news`, { credentials: "include", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((data: unknown) => Array.isArray(data) && setNews((data as NewsItem[]).slice(0, 3)))
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const locale = language === "tg" ? "tg-TJ" : language === "en" ? "en-GB" : "ru-RU";
  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(date);
  };
  const stats = [
    { value: "20", label: tr("лет работы с 2006 года", "соли фаъолият аз соли 2006", "years of work since 2006") },
    { value: "199+", label: tr("разработанных норм и правил", "меъёр ва қоидаҳои таҳияшуда", "standards and codes developed") },
    { value: "2014", label: tr("год начала курсов повышения квалификации", "соли оғози курсҳои такмили ихтисос", "year professional training courses began") },
  ];

  return (
    <div className="home">
      <SiteNavigation />
      <main>
        <section className="home-hero" aria-labelledby="home-title">
          {slide?.data.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="home-hero__image" src={slide.data.image} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          ) : (
            <Image className="home-hero__image" src="/company/page-06-image-02.webp" alt="" fill priority sizes="100vw" />
          )}
          <div className="home-hero__shade" />
          <div className="home-wrap home-hero__inner">
            {slide ? (
              <>
                <h1 id="home-title">{cmsText(slide.data, "title", language)}</h1>
                {cmsText(slide.data, "subtitle", language) && <p className="home-hero__lead">{cmsText(slide.data, "subtitle", language)}</p>}
                {slide.data.link && (
                  <div className="home-hero__actions">
                    {/^https?:\/\//.test(slide.data.link)
                      ? <a className="home-btn home-btn--gold" href={slide.data.link} target="_blank" rel="noopener noreferrer">{tr("Подробнее", "Муфассал", "Learn more")} <ArrowRight size={17} aria-hidden="true" /></a>
                      : <Link className="home-btn home-btn--gold" href={slide.data.link}>{tr("Подробнее", "Муфассал", "Learn more")} <ArrowRight size={17} aria-hidden="true" /></Link>}
                  </div>
                )}
                <SlideDots count={slides.length} index={slideIndex % slides.length} onSelect={setSlideIndex} />
              </>
            ) : (
              <>
                <p className="home-kicker">{tr("Основан 4 июля 2006 года", "Таъсис ёфтааст 4 июли соли 2006", "Founded 4 July 2006")}</p>
                <h1 id="home-title">
                  {tr("Наука и проектирование для", "Илм ва лоиҳакашӣ барои сохтмони", "Science and design for")}{" "}
                  <em>{tr("безопасного строительства", "бехатар", "safe construction")}</em>
                </h1>
                <p className="home-hero__lead">
                  {tr(
                    "Государственное унитарное предприятие «Научно-исследовательский институт «Строительство и архитектура»»: архитектура, строительство, исследования и проектирование.",
                    "Корхонаи воҳиди давлатии «Пажӯҳишгоҳи илмию тадқиқотии «Сохтмон ва меъморӣ»» дар соҳаи меъморӣ, сохтмон, таҳқиқоти илмӣ ва лоиҳакашӣ фаъолият мекунад.",
                    "A state unitary enterprise working in architecture, construction, scientific research and design in the Republic of Tajikistan.",
                  )}
                </p>
                <div className="home-hero__actions">
                  <Link className="home-btn home-btn--gold" href="/services">{tr("Услуги", "Хизматрасониҳо", "Services")} <ArrowRight size={17} aria-hidden="true" /></Link>
                  <Link className="home-btn home-btn--ghost" href="/registry">{tr("Проверить сертификат", "Санҷидани сертификат", "Verify a certificate")}</Link>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="home-stats" aria-label={tr("Институт в цифрах", "Пажӯҳишгоҳ дар рақамҳо", "The institute in numbers")}>
          <div className="home-wrap home-stats__grid">
            {stats.map((item) => (
              <div key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="home-section home-areas" aria-labelledby="areas-title">
          <div className="home-wrap">
            <p className="home-eyebrow">{tr("Направления", "Самтҳо", "Fields of work")}</p>
            <h2 id="areas-title">{tr("Восемь направлений деятельности", "Ҳашт самти фаъолият", "Eight areas of activity")}</h2>
            <ol className="home-areas__list">
              {areas.map(({ icon: Icon, ru, tg, en }, index) => (
                <li key={ru}>
                  <span className="home-areas__no">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={20} aria-hidden="true" />
                  <span>{tr(ru, tg, en)}</span>
                </li>
              ))}
            </ol>
            <Link className="home-link" href="/activities">{tr("Подробно о деятельности", "Тафсилоти фаъолият", "More about our activities")} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <HomeCmsSections />

        <section className="home-split" aria-labelledby="lab-title">
          <div className="home-split__photo">
            <Image src="/company/page-21-image-04.webp" alt={tr("Специалист лаборатории проводит испытание материала", "Мутахассиси озмоишгоҳ ҳангоми санҷиши масолеҳ", "Laboratory specialist testing a material sample")} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="home-split__text">
            <p className="home-eyebrow">{tr("Испытательная лаборатория", "Озмоишгоҳ", "Testing laboratory")}</p>
            <h2 id="lab-title">{tr("Испытания кирпича, бетона, цемента, растворов и конструкций", "Санҷиши хишт, бетон, семент, маҳлул ва конструксияҳо", "Testing of brick, concrete, cement, mortar and structures")}</h2>
            <p>{tr("Аккредитация по ГОСТ ISO/IEC 17025-2019, номер в реестре TJ 762.37100.02.055-2023.", "Аккредитатсия тибқи ГОСТ ISO/IEC 17025-2019, рақами феҳрист TJ 762.37100.02.055-2023.", "Accredited to ISO/IEC 17025-2019, registry number TJ 762.37100.02.055-2023.")}</p>
            <Link className="home-link" href="/services">{tr("Услуги лаборатории", "Хизматрасониҳои озмоишгоҳ", "Laboratory services")} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <section className="home-split home-split--reverse" aria-labelledby="inspect-title">
          <div className="home-split__photo">
            <Image src="/company/page-17-image-03.webp" alt={tr("Специалисты обследуют стену здания", "Мутахассисон ҳолати девори бинороро месанҷанд", "Specialists inspecting a building wall")} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="home-split__text">
            <p className="home-eyebrow">{tr("Обследование и проектирование", "Муоина ва лоиҳакашӣ", "Inspection and design")}</p>
            <h2 id="inspect-title">{tr("Техническое состояние зданий и проекты для городов", "Ҳолати техникии биноҳо ва лоиҳаҳо барои шаҳрҳо", "Technical condition of buildings and projects for cities")}</h2>
            <p>{tr("Оценка износа, устойчивости и надёжности конструкций, генеральные планы, жилые и общественные здания.", "Баҳодиҳии фарсудашавӣ, устуворӣ ва эътимоднокии конструксияҳо, нақшаҳои генералӣ, биноҳои истиқоматӣ ва ҷамъиятӣ.", "Assessment of wear, stability and reliability of structures, master plans, residential and public buildings.")}</p>
            <Link className="home-link" href="/projects">{tr("Проекты", "Лоиҳаҳо", "Projects")} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <section className="home-section home-leaders" aria-labelledby="leaders-title">
          <div className="home-wrap">
            <p className="home-eyebrow">{tr("Руководство", "Роҳбарият", "Leadership")}</p>
            <h2 id="leaders-title">{tr("Руководители института", "Роҳбарони пажӯҳишгоҳ", "Directors of the institute")}</h2>
            <ul className="home-leaders__list">
              {leaders.map((leader, index) => (
                <li key={leader.name}>
                  <Image src={leader.photo.src} alt="" width={120} height={120} />
                  <div>
                    <strong>{leader.name}</strong>
                    <span>{tr(roles.ru[index], roles.tg[index], roles.en[index])}, {index === leaders.length - 1 ? tr("с 2021 года", "аз соли 2021", "since 2021") : leader.years}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {news.length > 0 && (
          <section className="home-section home-news" aria-labelledby="news-title">
            <div className="home-wrap">
              <p className="home-eyebrow">{tr("Новости", "Ахбор", "News")}</p>
              <h2 id="news-title">{tr("Последние публикации", "Нашрияҳои охирин", "Latest publications")}</h2>
              <ul className="home-news__list">
                {news.map((item) => (
                  <li key={item.id}>
                    <Link href={`/news/${encodeURIComponent(item.id)}`}>
                      <time dateTime={item.published_at}>{formatDate(item.published_at)}</time>
                      <strong>{language === "tg" ? item.title : item.title_ru || item.title}</strong>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="home-link" href="/news">{tr("Все новости", "Ҳамаи хабарҳо", "All news")} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </section>
        )}

        <section className="home-cta">
          <div className="home-wrap home-cta__inner">
            <h2>{tr("Нужна консультация или проверка сертификата?", "Машварат ё санҷиши сертификат лозим аст?", "Need a consultation or a certificate check?")}</h2>
            <div className="home-hero__actions">
              <Link className="home-btn home-btn--gold" href="/contact">{tr("Связаться", "Тамос гирифтан", "Contact us")} <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link className="home-btn home-btn--ghost" href="/registry">{tr("Реестр сертификатов", "Феҳристи сертификатҳо", "Certificate registry")}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
