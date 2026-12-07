import Link from "next/link";

export default function NetworkPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>Stardew Network</h1>
        <p>Our Minecraft server network includes Stardew Nexus and Stardew Gens. Players can upgrade generators, trade through the shared economy and take part in community events.</p>
      </header>
      <section className="site-section">
        <h2>Minecraft projects</h2>
        <ul className="site-rows">
          <li><Link href="/games/stardew"><strong>Stardew</strong><span>Nexus, Gens and the network shared systems.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/games/lunar-fish"><strong>Lunar Fish</strong><span>A separate Minecraft fishing RPG project.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/minecraft/plugins"><strong>Server plugins</strong><span>Minecraft plugins from Snoxium.</span><span aria-hidden>→</span></Link></li>
          <li><Link href="/realm-cart"><strong>Realm Cart</strong><span>Set up a Minecraft server store or find a Java Edition server.</span><span aria-hidden>→</span></Link></li>
        </ul>
      </section>
    </div>
  );
}
