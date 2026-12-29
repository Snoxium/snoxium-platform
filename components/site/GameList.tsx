import Image from "next/image";
import Link from "next/link";
import { gamePath, type Game } from "@/lib/games";

export function GameList({ games, illustrated = false, showPlatform = true }: { games: Game[]; illustrated?: boolean; showPlatform?: boolean }) {
  return (
    <ul className={illustrated ? "game-grid" : "site-rows"}>
      {games.map(game => (
        <li key={game.slug}>
          <Link href={gamePath(game)}>
            {illustrated && game.artwork && (
              <div className="game-tile-image">
                <Image src={game.artwork.src} alt={game.artwork.alt} fill sizes="(max-width: 520px) 90vw, (max-width: 900px) 45vw, 350px" />
              </div>
            )}
            <strong>
              {game.name}
              {showPlatform && <small>{game.platform}{game.status && ` · ${game.status}`}</small>}
              {!showPlatform && game.status && <small className="game-status">{game.status}</small>}
            </strong>
            <span>{game.summary}</span>
            <span aria-hidden>→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
