import Link from "next/link";
import { STARDEW_GENS_URL, STARDEW_NEXUS_WIKI_URL } from "@/lib/games";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/network", "Stardew Network – Minecraft Gens and Nexus", "Build a Minecraft factory with generators, conveyors and storage in Stardew Gens. Find out how to join or read about Stardew Nexus.");

export default function NetworkPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>Stardew Network</h1>
        <p>Stardew Gens is our Minecraft factory server. Stardew Nexus, our space-themed server, is offline and in development.</p>
        <p>On Stardew Gens you can build a factory with generators, conveyors and storage.</p>
      </header>
      <section className="site-section">
        <h2>Minecraft projects</h2>
        <ul className="site-rows">
          <li><a href={STARDEW_GENS_URL}><strong>Stardew Gens</strong><span>Find out how to join the factory server.</span><span aria-hidden>↗</span></a></li>
          <li><a href={STARDEW_NEXUS_WIKI_URL}><strong>Stardew Nexus</strong><span>Browse the wiki for the space-themed server.</span><span aria-hidden>↗</span></a></li>
          <li><Link href="/games/lunar-fish"><strong>Lunar Fish</strong><span>A separate Minecraft fishing RPG project.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/minecraft/plugins"><strong>Server plugins</strong><span>Minecraft plugins from Snoxium.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/realm-cart"><strong>Realm Cart</strong><span>Set up a Minecraft server store or find a Java Edition server.</span><span aria-hidden>→</span></Link></li>
        </ul>
      </section>
    </div>
  );
}
