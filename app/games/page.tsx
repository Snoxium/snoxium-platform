import type { Metadata } from "next";
import { GameList } from "@/components/site/GameList";
import { GAMES } from "@/lib/games";

export const metadata: Metadata = { title: "Games" };

export default function GamesPage() {
  return (
    <div className="site-shell game-directory">
      <header className="site-intro"><h1>Games</h1></header>
      <section className="site-section" aria-labelledby="play-heading">
        <h2 id="play-heading">Play now</h2>
        <GameList games={GAMES.filter(game => game.playUrl)} illustrated />
      </section>
      <section className="site-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Other game projects</h2>
        <GameList games={GAMES.filter(game => !game.playUrl)} />
      </section>
    </div>
  );
}
