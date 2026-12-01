"use client";

import { cmsText, useCmsItems, useSiteLanguage } from "../cms";

/** Admin "О предприятии": entries appear on the institute page right after the introduction. */
export default function CmsAbout() {
  const items = useCmsItems("about");
  const language = useSiteLanguage();
  if (items.length === 0) return null;
  return (
    <div className="portal-container cms-about">
      {items.map((item) => (
        <article className="cms-about__item" key={item.id}>
          {item.data.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.data.image} alt="" loading="lazy" />
          )}
          <div>
            <h3>{cmsText(item.data, "title", language)}</h3>
            {cmsText(item.data, "text", language).split(/\n{2,}/).filter(Boolean).map((text, index) => (
              <p key={index} style={{ whiteSpace: "pre-line" }}>{text}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
