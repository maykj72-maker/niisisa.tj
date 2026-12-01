"use client";

import { useTr } from "./i18n";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpenText,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Boxes,
  Package,
  Layers,
  Star,
  Info,
  Mail,
  ScrollText,
  Tag,
  LayoutDashboard,
  Newspaper,
  Settings2,
  UsersRound,
} from "lucide-react";
import { Fragment, useSyncExternalStore } from "react";
import { getAdminSectionSnapshot, notifyAdminSectionChange, subscribeToAdminSection, type AdminSection } from "./admin-section";

type DashboardRole = "admin" | "applicant";

function getHashSnapshot() {
  return typeof window === "undefined" ? "" : window.location.hash;
}

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

type SidebarLink = { group?: string; href: string; label: string; icon: typeof LayoutDashboard };

const linksByRole = {
  admin: [
    { group: "Главное", href: "/registry?adminSection=overview", label: "Панель управления", icon: LayoutDashboard },
    { group: "Реестр сертификатов", href: "/registry?adminSection=applications", label: "Заявки и реестр", icon: BadgeCheck },
    { group: "Главная страница", href: "/admin/slides", label: "Слайды", icon: ImageIcon },
    { group: "Главная страница", href: "/admin/home-blocks", label: "Блоки главной", icon: Layers },
    { group: "Главная страница", href: "/admin/advantages", label: "Преимущества", icon: Star },
    { group: "Главная страница", href: "/admin/products", label: "Наши продукты", icon: Package },
    { group: "Институт", href: "/registry?adminSection=site-content", label: "Управление сайтом", icon: Settings2 },
    { group: "Институт", href: "/admin/about", label: "О предприятии", icon: Info },
    { group: "Новости", href: "/registry?adminSection=news", label: "Новости", icon: Newspaper },
    { group: "Услуги и документы", href: "/services", label: "Услуги", icon: FolderKanban },
    { group: "Услуги и документы", href: "/documents", label: "Документы", icon: FileText },
    { group: "Услуги и документы", href: "/activities", label: "Наша деятельность", icon: UsersRound },
    { group: "Товары", href: "/admin/goods", label: "Товары", icon: Boxes },
    { group: "Товары", href: "/admin/goods-categories", label: "Категории товаров", icon: Tag },
    { group: "Проекты", href: "/admin/projects", label: "Проекты", icon: FolderKanban },
    { group: "Проекты", href: "/admin/project-categories", label: "Категории проектов", icon: Tag },
    { group: "Страницы", href: "/admin/pages", label: "Страницы", icon: FileText },
    { group: "Контакты", href: "/admin/messages", label: "Сообщения", icon: Mail },
    { group: "Контакты", href: "/admin/settings", label: "Настройки", icon: Settings2 },
    { group: "Система", href: "/admin/logs", label: "Логи", icon: ScrollText },
  ],
  applicant: [
    { href: "#dashboard-top", label: "Моя панель", icon: LayoutDashboard },
    { href: "#certificate-list", label: "Мои заявки", icon: BadgeCheck },
    { href: "#application-form", label: "Новая заявка", icon: FileText },
    { href: "#document-requests", label: "Мои документы", icon: BookOpenText },
    { href: "/services", label: "Услуги", icon: FolderKanban },
    { href: "/documents", label: "Документы", icon: BookOpenText },
    { href: "/goods", label: "Товары", icon: Boxes },
    { href: "/news", label: "Новости", icon: Newspaper },
  ],
} satisfies Record<DashboardRole, SidebarLink[]>;

const groupTg: Record<string, string> = {
  "Главное": "Асосӣ",
  "Реестр сертификатов": "Феҳристи сертификатҳо",
  "Главная страница": "Саҳифаи асосӣ",
  "Институт": "Пажӯҳишгоҳ",
  "Новости": "Ахбор",
  "Услуги и документы": "Хизматрасониҳо ва ҳуҷҷатҳо",
  "Товары": "Молҳо",
  "Проекты": "Лоиҳаҳо",
  "Страницы": "Саҳифаҳо",
  "Контакты": "Тамос",
  "Система": "Система",
};

const groupEn: Record<string, string> = {
  "Главное": "Main",
  "Реестр сертификатов": "Certificate registry",
  "Главная страница": "Home page",
  "Институт": "Institute",
  "Новости": "News",
  "Услуги и документы": "Services and documents",
  "Товары": "Goods",
  "Проекты": "Projects",
  "Страницы": "Pages",
  "Контакты": "Contact",
  "Система": "System",
};

const labelEn: Record<string, string> = {
  "Панель управления": "Dashboard", "Заявки и реестр": "Applications and registry", "Новости": "News", "Документы": "Documents",
  "Услуги": "Services", "Наша деятельность": "Activities", "Управление сайтом": "Site content", "Моя панель": "My dashboard",
  "Мои заявки": "My applications", "Новая заявка": "New application", "Мои документы": "My documents", "Слайды": "Slides",
  "Блоки главной": "Home blocks", "Преимущества": "Benefits", "Наши продукты": "Our products", "Товары": "Goods",
  "Категории товаров": "Goods categories", "Проекты": "Projects", "Категории проектов": "Project categories", "Страницы": "Pages",
  "О предприятии": "About the institute", "Сообщения": "Messages", "Логи": "Logs", "Настройки": "Settings",
};

const labelTg: Record<string, string> = {
  "Заявки и реестр": "Дархостҳо ва феҳрист",
  "Новости": "Ахбор",
  "Документы": "Ҳуҷҷатҳо",
  "Услуги": "Хизматрасониҳо",
  "Наша деятельность": "Фаъолият",
  "Панель управления": "Панели асосӣ",
  "Управление сайтом": "Идоракунии сомона",
  "Моя панель": "Панели ман",
  "Мои заявки": "Дархостҳои ман",
  "Новая заявка": "Дархости нав",
  "Мои документы": "Ҳуҷҷатҳои ман",
  "Слайды": "Слайдҳо",
  "Блоки главной": "Блокҳои саҳифаи асосӣ",
  "Преимущества": "Бартариҳо",
  "Наши продукты": "Маҳсулоти мо",
  "Товары": "Молҳо",
  "Категории товаров": "Категорияҳои молҳо",
  "Проекты": "Лоиҳаҳо",
  "Категории проектов": "Категорияҳои лоиҳаҳо",
  "Страницы": "Саҳифаҳо",
  "О предприятии": "Дар бораи корхона",
  "Сообщения": "Паёмҳо",
  "Логи": "Журнал",
  "Настройки": "Танзимот",
};

export default function DashboardSidebar({ role }: { role: DashboardRole }) {
  const pathname = usePathname();
  const links: SidebarLink[] = linksByRole[role];
  const tr = useTr();
  const adminSection = useSyncExternalStore(
    subscribeToAdminSection,
    getAdminSectionSnapshot,
    () => "overview" as AdminSection,
  );
  const hash = useSyncExternalStore(subscribeToHash, getHashSnapshot, () => "");

  return (
    <aside className="registry-dashboard-sidebar" aria-label={tr("Навигация личного кабинета", "Навигатсияи кабинети шахсӣ", "Account navigation")}>
      <Link className="registry-dashboard-sidebar__brand" href="/registry" aria-label={tr("К реестру сертификатов", "Ба феҳристи сертификатҳо", "To the certificate registry")}>
        <Image src="/company-logo.jpg" alt="" width={66} height={66} priority />
      </Link>
      <nav className="registry-dashboard-sidebar__nav">
        {links.map(({ group, href, label, icon: Icon }, index) => {
          const showGroup = Boolean(group) && group !== links[index - 1]?.group;
          const section = href.startsWith("/registry?adminSection=")
            ? href.split("=").at(-1) as AdminSection
            : null;
          const [targetPath, targetAnchor] = href.split("#");
          const isActive = section
            ? pathname === "/registry" && adminSection === section
            : href.startsWith("#")
              ? pathname === "/registry" && (hash === href || (!hash && href === "#dashboard-top"))
              : pathname === targetPath
                && (!targetAnchor || hash === `#${targetAnchor}`);

          const groupHeading = showGroup && group ? (
            <p className="registry-dashboard-sidebar__group" key={`group-${group}`}>{tr(group, groupTg[group] ?? group, groupEn[group] ?? group)}</p>
          ) : null;

          return (
            <Fragment key={href}>
            {groupHeading}
            {section ? (
              <a
                aria-current={isActive ? "page" : undefined}
                className={`registry-dashboard-sidebar__link${isActive ? " is-active" : ""}`}
                href={href}
                onClick={() => notifyAdminSectionChange()}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{tr(label, labelTg[label] ?? label, labelEn[label] ?? label)}</span>
              </a>
            ) : (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`registry-dashboard-sidebar__link${isActive ? " is-active" : ""}`}
                href={href}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{tr(label, labelTg[label] ?? label, labelEn[label] ?? label)}</span>
              </Link>
            )}
            </Fragment>
          );
        })}
      </nav>
      <Link className="registry-dashboard-sidebar__public-link" href="/architecture">
        <ArrowUpRight size={16} aria-hidden="true" />
        <span>{tr("Публичный сайт", "Сомонаи оммавӣ", "Public site")}</span>
      </Link>
    </aside>
  );
}
