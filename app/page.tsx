import Image from "next/image";
import Link from "next/link";
import { GameList } from "@/components/site/GameList";
import { RealmCartFeature } from "@/components/site/RealmCart";
import { StructuredData } from "@/components/site/StructuredData";
import { robloxGames, RUNALONG } from "@/lib/games";
import { pageMetadata, siteName, siteUrl, studioDescription } from "@/lib/site-seo";

export const metadata = pageMetadata("/", "Snoxium Games – Roblox Games, Runalong & Minecraft Plugins", studioDescription);

export default function Home() {
  return (
    <div className="site-shell site-home">
      <StructuredData entities={[
        { "@type": "Organization", "@id": siteUrl("/#studio"), name: siteName, legalName: "Snoxium Games Ltd.", url: siteUrl("/") },
        { "@type": "WebSite", "@id": siteUrl("/#website"), name: siteName, alternateName: "Snoxium", url: siteUrl("/"), publisher: { "@id": siteUrl("/#studio") } },
      ]} />
      <header className="site-intro home-intro">
        <h1>Snoxium Games</h1>
        <p>We make mobile and Roblox games and build tools for Minecraft servers.</p>
      </header>

      <section className="site-feature home-feature" aria-labelledby="runalong-heading">
        <div className="feature-copy">
          <p className="site-label">{RUNALONG.platform}</p>
          <h2 id="runalong-heading">{RUNALONG.name}</h2>
          <p>{RUNALONG.summary}</p>
          <Link href={`/games/${RUNALONG.slug}`} className="site-button">See Runalong <span aria-hidden>→</span></Link>
        </div>
        <div className="feature-image">
          <Image src={RUNALONG.artwork.src} alt={RUNALONG.artwork.alt} fill sizes="(max-width: 720px) 90vw, 680px" preload />
        </div>
      </section>

      <section className="site-section" aria-labelledby="roblox-heading">
        <div className="site-section-heading">
          <h2 id="roblox-heading">On Roblox</h2>
          <Link href="/games/roblox" className="site-back">Roblox game links <span aria-hidden>→</span></Link>
        </div>
        <GameList games={robloxGames} illustrated showPlatform={false} />
      </section>

      <RealmCartFeature />

      <section className="site-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Other projects</h2>
        <ul className="site-rows">
          <li><Link href="/games/plants-vs-food"><strong>Plants vs Food</strong><span>Grow plants to defend your plot in Fortnite. In development.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/network"><strong>Stardew Network</strong><span>Build a factory on our Minecraft server, Stardew Gens.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/minecraft/plugins"><strong>Minecraft plugins</strong><span>Give players a shared chest, a team home and private chat.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/mindmap"><strong>Mindmap</strong><span>Make a mind map in your browser and export it as a PNG.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/mindmap/templates/project-plan"><strong>Project plan template</strong><span>Download a mind map with milestones and a task checklist.</span><span aria-hidden>→</span></Link></li>
        </ul>
      </section>
    </div>
  );
}
