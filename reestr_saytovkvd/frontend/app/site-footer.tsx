"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { API_BASE } from "./api-config";
import { useTr } from "./i18n";
import { useCmsItems } from "./cms";

const links = [
  { href: "/registry", ru: "Реестр сертификатов", tg: "Феҳристи сертификатҳо", en: "Certificate registry" },
  { href: "/services", ru: "Услуги", tg: "Хизматрасониҳо", en: "Services" },
  { href: "/documents", ru: "Документы", tg: "Ҳуҷҷатҳо", en: "Documents" },
  { href: "/news", ru: "Новости", tg: "Ахбор", en: "News" },
  { href: "/activities", ru: "Наша деятельность", tg: "Фаъолият", en: "Activities" },
  { href: "/architecture", ru: "Институт", tg: "Пажӯҳишгоҳ", en: "About the institute" },
  { href: "/goods", ru: "Товары", tg: "Молҳо", en: "Goods" },
  { href: "/projects", ru: "Проекты", tg: "Лоиҳаҳо", en: "Projects" },
  { href: "/contact", ru: "Обратная связь", tg: "Алоқа", en: "Contact" },
];

export default function SiteFooter() {
  const tr = useTr();
  const [contacts, setContacts] = useState<Record<string, string>>({});
  const cmsPages = useCmsItems("pages").filter((entry) => entry.data.slug && entry.data.title);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`${API_BASE}/site-settings`);
        if (response.ok) setContacts((await response.json()) as Record<string, string>);
      } catch {
        /* контакты необязательны */
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const contactLines = [contacts.address, contacts.phone, contacts.email, contacts.working_hours].filter(Boolean);

  return (
    <footer className="unified-site-footer">
      <div className="unified-site-footer__inner">
        <p className="unified-site-footer__identity">
          <strong>{tr("НИИ «Строительство и архитектура»", "Пажӯҳишгоҳи илмӣ-тадқиқотии «Сохтмон ва меъморӣ»", "Research Institute of Construction and Architecture")}</strong>
          <span>{tr("Республика Таджикистан", "Ҷумҳурии Тоҷикистон", "Republic of Tajikistan")}</span>
          {contactLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <nav className="unified-site-footer__links" aria-label={tr("Навигация в подвале", "Навигатсия дар поёни сомона", "Footer navigation")}>
          {links.map(({ href, ru, tg, en }) => (
            <Link href={href} key={href}>
              {tr(ru, tg, en)}
              {href === "/architecture" && <ArrowRight size={14} aria-hidden="true" />}
            </Link>
          ))}
          {cmsPages.map((entry) => (
            <Link href={`/pages/${encodeURIComponent(entry.data.slug)}`} key={entry.id}>{entry.data.title}</Link>
          ))}
        </nav>
        <span className="unified-site-footer__copyright">{tr("Официальная информация института · Республика Таджикистан", "Маълумоти расмии пажӯҳишгоҳ · Ҷумҳурии Тоҷикистон", "Official institute information · Republic of Tajikistan")}</span>
      </div>
    </footer>
  );
}
