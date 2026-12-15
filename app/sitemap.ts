import type { MetadataRoute } from "next";
import { GAMES, gamePath } from "@/lib/games";
import { siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    "/", "/about", "/games", "/realm-cart", "/mindmap", "/minecraft/plugins", "/network",
    ...GAMES.map(gamePath),
  ]);
  return [...paths].map(path => ({ url: siteUrl(path) }));
}
