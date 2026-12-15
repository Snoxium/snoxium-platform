import Link from "next/link";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/about", "About the Studio", "Meet the independent studio behind Runalong, Cleanup Club, Stardew Network, and Realm Cart. Find support and studio contact links.");

export default function AboutPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>About Snoxium</h1>
        <p>Snoxium Games is an independent game studio. You can play Runalong on iPhone and Android, or find Cleanup Club, Steal a Box and Slashbound on Roblox.</p>
        <p>We also build the Stardew Minecraft network, server plugins like SnxTeams and <Link className="site-back" href="/realm-cart">Realm Cart</Link>, a store platform for Minecraft servers.</p>
      </header>
      <section className="site-section" id="contact">
        <h2>Get in touch</h2>
        <p className="site-copy">For Runalong support, email <a href="mailto:support@stardew.net">support@stardew.net</a>. For SnxTeams, see <Link href="/minecraft/plugins">plugin support</Link>.</p>
        <Link className="site-back" href="/games">See all games →</Link>
      </section>
    </div>
  );
}
