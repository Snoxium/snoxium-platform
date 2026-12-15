import Link from "next/link";
import { GameList } from "@/components/site/GameList";
import { StructuredData } from "@/components/site/StructuredData";
import { GAMES, gamePath } from "@/lib/games";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const path = "/games/roblox";
const title = "Roblox Games by Snoxium";
const description = "Play Cleanup Club, Steal a Box and Slashbound by Snoxium. Find a Roblox cleaning simulator, a toy collecting game or a fantasy action RPG.";
const robloxGames = GAMES.filter(game => game.platform === "Roblox" && game.playUrl);
export const metadata = pageMetadata(path, title, description);

export default function RobloxGames() {
  return (
    <div className="site-shell game-directory">
      <StructuredData entities={[
        breadcrumbs([{ name: "Games", path: "/games" }, { name: "Roblox games", path }]),
        { "@type": "ItemList", name: title, itemListElement: robloxGames.map((game, index) => ({
          "@type": "ListItem", position: index + 1, name: game.name, url: siteUrl(gamePath(game)),
        })) },
      ]} />
      <Link href="/games" className="site-back">← All games</Link>
      <header className="site-intro">
        <h1>{title}</h1>
        <p>Pick a cleaning simulator, a toy collecting game or a fantasy action RPG. Each game links to its Roblox experience.</p>
      </header>
      <section className="site-section" aria-labelledby="roblox-games-heading">
        <h2 id="roblox-games-heading">Choose a game</h2>
        <GameList games={robloxGames} illustrated />
      </section>
      <section className="site-section site-columns" aria-label="What to try first">
        <div><h2>Build something over time</h2><p>Start with <Link href="/games/cleanup-club" className="site-back">Cleanup Club</Link> if you want to turn short cleanup jobs into better equipment and a recycling business.</p></div>
        <div><h2>Race back or fight a boss</h2><p>Try <Link href="/games/steal-a-box" className="site-back">Steal a Box</Link> to get past a keeper and bring a toy home. Pick <Link href="/games/slashbound" className="site-back">Slashbound</Link> if you’d rather craft gear and take on guardians.</p></div>
      </section>
    </div>
  );
}
