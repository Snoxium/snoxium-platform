import Link from "next/link";
import { STARDEW_GENS_URL, STARDEW_NEXUS_WIKI_URL } from "@/lib/games";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/network", "Stardew Gens – Minecraft Java Server Address", "Join Stardew Gens at gens.stardew.net in Minecraft Java Edition. Build a factory with generators, conveyors and storage, or head out to farm, mine and fish.");

export default function NetworkPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>Stardew Network</h1>
        <p>Start with a generator on your plot in Stardew Gens. Connect it to storage with conveyors, then head to the farm or mine for more resources.</p>
      </header>
      <section className="site-section">
        <h2>How to join Stardew Gens</h2>
        <p className="site-copy">In Minecraft Java Edition, choose <strong>Multiplayer → Add Server</strong>. Enter <strong>gens.stardew.net</strong> as the server address and join.</p>
        <a href={STARDEW_GENS_URL} className="site-back">Stardew Gens website ↗</a>
        <p className="site-copy">Once you’ve built your first conveyor line, try the OmniTool. You can use it for farming, mining and fishing without switching tools.</p>
      </section>
      <section className="site-section">
        <h2>Other Minecraft projects</h2>
        <ul className="site-rows">
          <li><a href={STARDEW_NEXUS_WIKI_URL}><strong>Stardew Nexus wiki</strong><span>Our space-themed server is offline while we work on it.</span><span aria-hidden>↗</span></a></li>
          <li><Link href="/games/lunar-fish"><strong>Lunar Fish</strong><span>Catch fish and upgrade your gear in a sci-fi RPG.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/minecraft/plugins"><strong>Server plugins</strong><span>Set up teams and shared storage with SnxTeams.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/realm-cart"><strong>Realm Cart</strong><span>Set up a Minecraft server store or find a Java Edition server.</span><span aria-hidden>→</span></Link></li>
        </ul>
      </section>
    </div>
  );
}
