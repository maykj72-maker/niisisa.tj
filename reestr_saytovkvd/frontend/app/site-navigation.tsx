"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import NotificationBell from "./notification-bell";
import ThemeToggle from "./theme-toggle";
import LanguageToggle from "./language-toggle";
import { useTr } from "./i18n";

const links = [
  { href: "/architecture", ru: "Об институте", tg: "Дар бораи пажӯҳишгоҳ", en: "About" },
  { href: "/services", ru: "Услуги", tg: "Хизматрасониҳо", en: "Services" },
  { href: "/activities", ru: "Деятельность", tg: "Фаъолият", en: "Activities" },
  { href: "/documents", ru: "Документы", tg: "Ҳуҷҷатҳо", en: "Documents" },
  { href: "/goods", ru: "Товары", tg: "Молҳо", en: "Goods" },
  { href: "/news", ru: "Новости", tg: "Ахбор", en: "News" },
  { href: "/registry", ru: "Реестр сертификатов", tg: "Феҳристи сертификатҳо", en: "Certificate registry" },
];

export default function SiteNavigation({ rightContent }: { rightContent?: ReactNode }) {
  const pathname = usePathname();
  const tr = useTr();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="n-hdr">
      <div className="n-hdr__bar">
        <Link className="n-hdr__brand" href="/" aria-label={tr("На главную", "Ба саҳифаи асосӣ", "Home")}>
          <Image src="/company-logo.jpg" alt="" width={44} height={44} priority />
          <span>
            <strong>{tr("НИИ «Строительство и архитектура»", "Пажӯҳишгоҳи «Сохтмон ва меъморӣ»", "Institute of Construction and Architecture")}</strong>
            <small>{tr("Республика Таджикистан", "Ҷумҳурии Тоҷикистон", "Republic of Tajikistan")}</small>
          </span>
        </Link>
        <nav className="n-hdr__nav" aria-label={tr("Навигация по сайту", "Навигатсия дар сомона", "Site navigation")}>
          {links.map(({ href, ru, tg, en }) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}>
              {tr(ru, tg, en)}
            </Link>
          ))}
        </nav>
        <div className="n-hdr__actions">
          <NotificationBell />
          <LanguageToggle />
          <ThemeToggle />
          {rightContent}
          <button
            className="n-hdr__burger"
            type="button"
            aria-expanded={open}
            aria-controls="n-hdr-menu"
            aria-label={open ? tr("Закрыть меню", "Пӯшидани меню", "Close menu") : tr("Открыть меню", "Кушодани меню", "Open menu")}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="n-hdr-menu" className="n-hdr__menu" aria-label={tr("Меню", "Меню", "Menu")}>
          {links.map(({ href, ru, tg, en }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {tr(ru, tg, en)}
            </Link>
          ))}
          <Link href="/contact">{tr("Контакты", "Тамос", "Contact")}</Link>
        </nav>
      )}
    </header>
  );
}
