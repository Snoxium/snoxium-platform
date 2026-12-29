import type { MetadataRoute } from "next";
import { GAMES, gamePath, robloxGames, RUNALONG } from "@/lib/games";
import { siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Update this date when the public copy changes, independently of build time.
  const lastModified = "2026-12-29";
  const gameImages = (games: typeof GAMES) =>
    games.flatMap(game => game.artwork ? [siteUrl(game.artwork.src)] : []);
  const realmCartImage = siteUrl("/art/realm-cart.webp");
  const pages: { path: string; images?: string[] }[] = [
    { path: "/", images: [...gameImages([RUNALONG, ...robloxGames]), realmCartImage] },
    { path: "/about" },
    { path: "/games", images: gameImages(GAMES) },
    { path: "/games/roblox" },
    { path: "/realm-cart", images: [realmCartImage] },
    { path: "/mindmap" },
    { path: "/mindmap/templates/project-plan" },
    { path: "/minecraft/plugins" },
    { path: "/minecraft/plugins/snxteams" },
    ...GAMES.map(game => ({
      path: gamePath(game),
      images: game.artwork ? [siteUrl(game.artwork.src)] : undefined,
    })),
  ];
  return pages.map(({ path, images }) => ({ url: siteUrl(path), lastModified, images }));
}
