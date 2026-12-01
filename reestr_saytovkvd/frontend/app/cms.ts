"use client";

import { useEffect, useState } from "react";
import { API_BASE } from "./api-config";
import { useSiteLanguage, type SiteLanguage } from "./architecture/site-language";

export type CmsItem = { id: string; position: number; active: boolean; data: Record<string, string> };

/** Public (active-only) items of one admin collection; empty list while loading or when the API is down. */
export function useCmsItems(collection: string): CmsItem[] {
  const [items, setItems] = useState<CmsItem[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/cms/${collection}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((data: unknown) => Array.isArray(data) && setItems(data as CmsItem[]))
      .catch(() => undefined);
    return () => controller.abort();
  }, [collection]);
  return items;
}

/** CMS fields exist in Russian (`key`) and Tajik (`key_tj`); English falls back to Russian. */
export function cmsText(data: Record<string, string>, key: string, language: SiteLanguage): string {
  const ru = data[key] ?? "";
  return language === "tg" ? data[`${key}_tj`] || ru : ru;
}

export { useSiteLanguage };
