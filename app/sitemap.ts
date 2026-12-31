import type { MetadataRoute } from "next";
import { GAMES, gamePath, robloxGames, RUNALONG } from "@/lib/games";
import { siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Use the date of the last public edit, independently of build time.
  const revised = "2026-12-31";
  const gameImages = (games: typeof GAMES) =>
    games.flatMap(game => game.artwork ? [siteUrl(game.artwork.src)] : []);
  const realmCartImage = siteUrl("/art/realm-cart.webp");
  const pages: { path: string; images?: string[]; lastModified?: string }[] = [
    { path: "/", images: [...gameImages([RUNALONG, ...robloxGames]), realmCartImage], lastModified: revised },
    { path: "/about" },
    { path: "/games", images: gameImages(GAMES) },
    { path: "/games/roblox" },
    { path: "/realm-cart", images: [realmCartImage], lastModified: revised },
    { path: "/mindmap", lastModified: revised },
    { path: "/mindmap/templates/project-plan", images: [siteUrl("/art/project-plan.webp")], lastModified: revised },
    { path: "/minecraft/plugins" },
    { path: "/minecraft/plugins/snxteams", lastModified: revised },
    ...GAMES.map(game => ({
      path: gamePath(game),
      images: game.artwork ? [siteUrl(game.artwork.src)] : undefined,
      lastModified: game.playUrl ? undefined : revised,
    })),
  ];
  return pages.map(({ path, images, lastModified = "2026-12-29" }) => ({ url: siteUrl(path), lastModified, images }));
}
