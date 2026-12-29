import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { gamePath, robloxGames } from "@/lib/games";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const path = "/games/roblox";
const title = "Roblox Games by Snoxium";
const description = "Play Cleanup Club with friends, outrun a collector in Steal a Box or fight your way through five worlds in Slashbound. Get the official Roblox links.";
export const metadata = pageMetadata(path, "Roblox Games", description);

export default function RobloxGames() {
  return (
    <div className="site-shell">
      <StructuredData entities={[
        breadcrumbs([{ name: "Games", path: "/games" }, { name: "Roblox games", path }]),
        { "@type": "ItemList", name: title, itemListElement: robloxGames.map((game, index) => ({
          "@type": "ListItem", position: index + 1, name: game.name, url: siteUrl(gamePath(game)),
        })) },
      ]} />
      <Link href="/games" className="site-back">← All games</Link>
      <header className="site-intro">
        <h1>{title}</h1>
      </header>
      <div className="site-section">
        {robloxGames.map(game => (
          <section key={game.slug} className="roblox-game">
            <h2>{game.name}{game.status && <small> · {game.status}</small>}</h2>
            <p className="site-copy">{game.summary}</p>
            <div className="site-actions">
              <a className="site-button" href={game.playUrl} aria-label={`Play ${game.name} on Roblox`}>Play on Roblox <span aria-hidden>↗</span></a>
              {game.guide && <Link href={`${gamePath(game)}#guide`} className="site-back">{game.guide.heading} <span aria-hidden>→</span></Link>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
