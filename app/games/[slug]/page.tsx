import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GAMES, getGameBySlug, STARDEW_GENS_URL, STARDEW_NEXUS_WIKI_URL } from "@/lib/games";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...GAMES.map(game => ({ slug: game.slug })), { slug: "trash-tycoon" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGameBySlug((await params).slug);
  return game ? { title: game.name, description: game.description, alternates: { canonical: `/games/${game.slug}` } } : {};
}

export default async function GamePage({ params }: Props) {
  const game = getGameBySlug((await params).slug);
  if (!game) notFound();

  return (
    <div className="site-shell">
      <Link href="/games" className="site-back">← All games</Link>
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
          {game.slug === "stardew" && (
            <div className="site-actions">
              <a className="site-button" href={STARDEW_GENS_URL}>Visit Stardew Gens <span aria-hidden>↗</span></a>
              <a className="site-button site-button-secondary" href={STARDEW_NEXUS_WIKI_URL}>Read the Nexus wiki <span aria-hidden>↗</span></a>
            </div>
          )}
        </header>
        {game.artwork && (
          <div className="game-cover">
            <Image src={game.artwork} alt="" fill sizes="(max-width: 720px) 90vw, 565px" preload />
          </div>
        )}
      </div>
      {game.features.length > 0 && (
        <section className="site-section game-details" aria-labelledby="details-heading">
          <h2 id="details-heading">{game.detailsTitle}</h2>
          <ul>{game.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </section>
      )}
    </div>
  );
}
