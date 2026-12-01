"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTr } from "../i18n";
import { cmsText, useCmsItems, useSiteLanguage, type CmsItem } from "../cms";

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function CardLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <div className="home-card">{children}</div>;
  return isExternal(href)
    ? <a className="home-card home-card--link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <Link className="home-card home-card--link" href={href}>{children}</Link>;
}

function Cards({ items }: { items: CmsItem[] }) {
  const language = useSiteLanguage();
  return (
    <ul className="home-cards">
      {items.map((item) => (
        <li key={item.id}>
          <CardLink href={item.data.link}>
            {item.data.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.data.image} alt="" loading="lazy" />
            )}
            <strong>{cmsText(item.data, "title", language)}</strong>
            {cmsText(item.data, "text", language) && <p>{cmsText(item.data, "text", language)}</p>}
          </CardLink>
        </li>
      ))}
    </ul>
  );
}

/** Admin "Слайды": rotating hero. Returns null when there are no active slides so the static hero stays. */
export function useHomeSlides() {
  const slides = useCmsItems("slides");
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  return { slides, slide: slides.length ? slides[index % slides.length] : null, index, setIndex };
}

export function SlideDots({ count, index, onSelect }: { count: number; index: number; onSelect: (i: number) => void }) {
  const tr = useTr();
  if (count < 2) return null;
  return (
    <div className="home-dots" role="group" aria-label={tr("Слайды", "Слайдҳо", "Slides")}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" aria-label={`${i + 1} / ${count}`} aria-current={i === index} onClick={() => onSelect(i)} />
      ))}
    </div>
  );
}

/** Admin "Блоки главной", "Преимущества", "Наши продукты": one section each, hidden when empty. */
export default function HomeCmsSections() {
  const tr = useTr();
  const blocks = useCmsItems("home-blocks");
  const advantages = useCmsItems("advantages");
  const products = useCmsItems("products");
  return (
    <>
      {blocks.length > 0 && (
        <section className="home-section home-section--cms" aria-label={tr("Блоки главной", "Блокҳои саҳифаи асосӣ", "Highlights")}>
          <div className="home-wrap"><Cards items={blocks} /></div>
        </section>
      )}
      {advantages.length > 0 && (
        <section className="home-section home-section--cms" aria-labelledby="adv-title">
          <div className="home-wrap">
            <p className="home-eyebrow">{tr("Преимущества", "Бартариҳо", "Benefits")}</p>
            <h2 id="adv-title">{tr("Почему выбирают нас", "Чаро моро интихоб мекунанд", "Why choose us")}</h2>
            <Cards items={advantages} />
          </div>
        </section>
      )}
      {products.length > 0 && (
        <section className="home-section home-section--cms" aria-labelledby="prod-title">
          <div className="home-wrap">
            <p className="home-eyebrow">{tr("Продукты", "Маҳсулот", "Products")}</p>
            <h2 id="prod-title">{tr("Наши продукты", "Маҳсулоти мо", "Our products")}</h2>
            <Cards items={products} />
          </div>
        </section>
      )}
    </>
  );
}

