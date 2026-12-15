import type { MetadataRoute } from "next";
import { GAMES, gamePath } from "@/lib/games";
import { siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    "/", "/about", "/games", "/games/roblox", "/realm-cart", "/mindmap", "/mindmap/templates/project-plan",
    "/minecraft/plugins", "/minecraft/plugins/snxteams", "/network",
    ...GAMES.map(gamePath),
  ]);
  return [...paths].map(path => ({ url: siteUrl(path) }));
}
