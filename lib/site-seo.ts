import type { Metadata } from "next";
import { siteOrigin } from "./site-domain";

export const siteName = "Snoxium Games";
export { siteOrigin } from "./site-domain";
export const siteUrl = (path: string) => new URL(path, siteOrigin).href;
export const studioDescription = "Play Snoxium Games’ Roblox and mobile games, including Cleanup Club and Runalong. Explore Minecraft plugins, Realm Cart and our browser mind map.";

export function pageMetadata(path: string, title: string, description: string, image?: { url: string; alt: string }): Metadata {
  const displayTitle = path === "/" ? title : `${title} | ${siteName}`;
  const preview = image ?? { url: "/share-card", alt: "Snoxium Games" };

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: siteUrl(path) },
    openGraph: { type: "website", siteName, url: siteUrl(path), title: displayTitle, description, images: [preview] },
    twitter: { card: "summary_large_image", title: displayTitle, description, images: [preview] },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: siteUrl(path),
    })),
  };
}
