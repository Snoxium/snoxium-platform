import Link from "next/link";
import { GameList } from "@/components/site/GameList";
import { GAMES } from "@/lib/games";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/games", "Roblox & Mobile Games", "Play Cleanup Club, Steal a Box and Slashbound on Roblox. Download Runalong for iPhone or Android and see our upcoming game projects.");

export default function GamesPage() {
  return (
    <div className="site-shell game-directory">
      <header className="site-intro"><h1>Snoxium games</h1><p>Play our Roblox games, download Runalong, and see our Minecraft and Fortnite projects.</p></header>
      <section className="site-section" aria-labelledby="play-heading">
        <div className="site-section-heading"><h2 id="play-heading">Play now</h2><Link href="/games/roblox" className="site-back">Browse our Roblox games →</Link></div>
        <GameList games={GAMES.filter(game => game.playUrl)} illustrated />
      </section>
      <section className="site-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Other game projects</h2>
        <GameList games={GAMES.filter(game => !game.playUrl)} />
      </section>
    </div>
  );
}
