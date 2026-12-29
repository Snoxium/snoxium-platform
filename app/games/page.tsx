import Link from "next/link";
import { GameList } from "@/components/site/GameList";
import { GAMES } from "@/lib/games";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/games", "Roblox, Mobile & Minecraft Games", "Find the official links for our Roblox games, download Runalong for iPhone or Android and see how to join our Minecraft server, Stardew Gens.");

export default function GamesPage() {
  return (
    <div className="site-shell game-directory">
      <header className="site-intro"><h1>All games</h1></header>
      <section className="site-section" aria-labelledby="play-heading">
        <div className="site-section-heading"><h2 id="play-heading">Play now</h2><Link href="/games/roblox" className="site-back">Roblox games →</Link></div>
        <GameList games={GAMES.filter(game => game.playUrl)} illustrated />
      </section>
      <section className="site-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Minecraft and Fortnite</h2>
        <GameList games={GAMES.filter(game => !game.playUrl)} />
      </section>
    </div>
  );
}
