import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { GameList } from "@/components/site/GameList";
import { StructuredData } from "@/components/site/StructuredData";
import { GAMES, gamePath, getGameBySlug } from "@/lib/games";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...GAMES.map(game => ({ slug: game.slug })), { slug: "trash-tycoon" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGameBySlug((await params).slug);
  if (!game) return {};
  const image = game.artwork && { url: game.artwork.src, alt: game.artwork.alt };
  return pageMetadata(gamePath(game), game.searchTitle, game.description, image);
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();
  const path = gamePath(game);
  if (path !== `/games/${slug}`) permanentRedirect(path);
  const related = GAMES.filter(item => item.platform === game.platform && item.slug !== game.slug);
  const roblox = game.platform === "Roblox";

  const entities: object[] = [breadcrumbs([{ name: "Games", path: "/games" }, ...(roblox ? [{ name: "Roblox games", path: "/games/roblox" }] : []), { name: game.name, path }])];
  entities.push({
    "@type": "VideoGame", "@id": siteUrl(`${path}#game`), name: game.name, url: siteUrl(path),
    description: game.description, gamePlatform: game.appStoreUrl ? ["iOS", "Android"] : game.platform,
    publisher: { "@id": siteUrl("/#studio") },
    ...(game.playUrl ? { sameAs: [game.playUrl, ...(game.appStoreUrl ? [game.appStoreUrl] : [])] } : {}),
    ...(game.artwork ? { image: siteUrl(game.artwork.src) } : {}),
  });

  return (
    <div className="site-shell">
      <StructuredData entities={entities} />
      <Link href={roblox ? "/games/roblox" : "/games"} className="site-back">← {roblox ? "Roblox games" : "All games"}</Link>
      <div className={game.artwork ? "game-lead game-lead-illustrated" : "game-lead"}>
        <header className="site-intro game-intro">
          <p className="site-label">{game.platform}{game.status ? ` · ${game.status}` : ""}</p>
          <h1>{game.name}</h1>
          <p>{game.description}</p>
          {game.playUrl && (
            <div className="site-actions" role="group" aria-label="Where to play">
              {game.appStoreUrl && <a className="site-button" href={game.appStoreUrl}>View on App Store</a>}
              <a className={game.appStoreUrl ? "site-button site-button-secondary" : "site-button"} href={game.playUrl}>{game.playLabel}</a>
            </div>
          )}
        </header>
        {game.artwork && (
          <div className="game-cover">
            <Image src={game.artwork.src} alt={game.artwork.alt} fill sizes="(max-width: 720px) 90vw, 565px" preload />
          </div>
        )}
      </div>
      {game.guide && (
        <section className="site-section">
          <h2 id="guide">{game.guide.heading}</h2>
          <p className="site-copy">{game.guide.text}</p>
          {game.guide.steps && <ul className="site-copy list-disc space-y-2 pl-6">
            {game.guide.steps.map(step => <li key={step}>{step}</li>)}
          </ul>}
        </section>
      )}
      {related.length > 0 && (
        <section className="site-section">
          <h2>{roblox ? "More Roblox games" : "More Minecraft projects"}</h2>
          <GameList games={related} showPlatform={false} />
        </section>
      )}
    </div>
  );
}
