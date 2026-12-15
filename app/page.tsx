import Image from "next/image";
import Link from "next/link";
import { GameList } from "@/components/site/GameList";
import { RealmCartFeature } from "@/components/site/RealmCart";
import { StructuredData } from "@/components/site/StructuredData";
import { GAMES, RUNALONG } from "@/lib/games";
import { pageMetadata, siteName, siteUrl, studioDescription } from "@/lib/site-seo";

export const metadata = pageMetadata("/", "Snoxium Games – Roblox, Mobile & Minecraft Projects", studioDescription);

const robloxGames = GAMES.filter(game => game.platform === "Roblox" && game.playUrl);

export default function Home() {
  return (
    <div className="site-shell site-home">
      <StructuredData entities={[
        { "@type": "Organization", "@id": siteUrl("/#studio"), name: siteName, legalName: "Snoxium Games Ltd.", url: siteUrl("/") },
        { "@type": "WebSite", "@id": siteUrl("/#website"), name: siteName, alternateName: "Snoxium", url: siteUrl("/"), publisher: { "@id": siteUrl("/#studio") } },
      ]} />
      <header className="site-intro home-intro">
        <h1>Snoxium Games</h1>
        <p>An independent studio making mobile and Roblox games, Minecraft plugins and Realm Cart.</p>
      </header>

      <section className="site-feature home-feature" aria-labelledby="runalong-heading">
        <div className="feature-copy">
          <p className="site-label">{RUNALONG.platform}</p>
          <h2 id="runalong-heading">{RUNALONG.name}</h2>
          <p>{RUNALONG.summary}</p>
          <Link href={`/games/${RUNALONG.slug}`} className="site-button">See Runalong <span aria-hidden>→</span></Link>
        </div>
        <div className="feature-image">
          <Image src={RUNALONG.artwork} alt="" fill sizes="(max-width: 720px) 90vw, 680px" preload />
        </div>
      </section>

      <section className="site-section" aria-labelledby="roblox-heading">
        <div className="site-section-heading">
          <h2 id="roblox-heading">On Roblox</h2>
          <Link href="/games/roblox" className="site-back">All Snoxium Roblox games <span aria-hidden>→</span></Link>
        </div>
        <GameList games={robloxGames} illustrated />
      </section>

      <RealmCartFeature />

      <section className="site-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Other projects</h2>
        <ul className="site-rows">
          <li><Link href="/games/plants-vs-food"><strong>Plants vs Food</strong><span>A Fortnite island in development.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/network"><strong>Stardew Network</strong><span>Our Minecraft server projects, Nexus and Gens.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/minecraft/plugins"><strong>Minecraft plugins</strong><span>Teams, shared storage and more for server owners.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/mindmap"><strong>Mindmap</strong><span>Map ideas in your browser and organise them into separate worlds.</span><span aria-hidden>→</span></Link></li>
        </ul>
      </section>
    </div>
  );
}
