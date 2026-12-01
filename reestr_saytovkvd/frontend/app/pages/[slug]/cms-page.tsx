"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Alert, Box, Container, Stack, Typography } from "@mui/material";
import SiteNavigation from "../../site-navigation";
import SiteFooter from "../../site-footer";
import { API_BASE } from "../../api-config";
import { useTr } from "../../i18n";
import type { CmsItem } from "../../cms";

type State = { status: "loading" } | { status: "ready"; item: CmsItem | null } | { status: "error" };

/** Public page for the admin "Страницы" section: /pages/<slug>. */
export default function CmsPageView() {
  const tr = useTr();
  const slug = String(useParams<{ slug: string }>().slug ?? "").toLowerCase();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/cms/pages`, { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<CmsItem[]>) : Promise.reject(new Error("load"))))
      .then((items) => setState({ status: "ready", item: items.find((entry) => String(entry.data.slug ?? "").trim().toLowerCase() === slug) ?? null }))
      .catch((error: unknown) => { if (!(error instanceof DOMException)) setState({ status: "error" }); });
    return () => controller.abort();
  }, [slug]);

  const item = state.status === "ready" ? state.item : null;
  const paragraphs = (item?.data.content ?? "").split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);

  return (
    <Box className="utility-page utility-page--documents" sx={{ minHeight: "100vh", pb: 6 }}>
      <Box className="utility-page__main">
        <SiteNavigation />
        <Container className="utility-page__container" maxWidth="md" sx={{ py: 4 }}>
          <Stack spacing={2.5}>
            <Box className="utility-page__hero">
              <Typography variant="overline">{tr("Информация", "Маълумот", "Information")}</Typography>
              <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: 30, md: 40 } }}>
                {state.status === "loading" ? "" : item ? item.data.title : tr("Страница не найдена", "Саҳифа ёфт нашуд", "Page not found")}
              </Typography>
            </Box>
            {state.status === "error" && <Alert severity="error">{tr("Не удалось загрузить страницу", "Саҳифаро бор кардан имконнопазир шуд", "The page could not be loaded")}</Alert>}
            {item && (
              <Stack spacing={2} sx={{ "& p": { m: 0, lineHeight: 1.75, fontSize: 17 } }}>
                {paragraphs.map((text, index) => (
                  <p key={index} style={{ whiteSpace: "pre-line" }}>{text}</p>
                ))}
              </Stack>
            )}
          </Stack>
        </Container>
        <SiteFooter />
      </Box>
    </Box>
  );
}
