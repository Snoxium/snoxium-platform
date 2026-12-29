import Link from "next/link";
import { FEATURED_PLUGIN } from "@/lib/plugins";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/about", "About & Support", "Contact Snoxium Games about Runalong or get help with the SnxTeams Minecraft plugin.");

export default function AboutPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>About Snoxium</h1>
        <p>We’re an independent studio. We make <Link className="site-back" href="/games">games</Link> and run <Link className="site-back" href="/network">Stardew Gens</Link>, a Minecraft server where players build their own factories.</p>
      </header>
      <section className="site-section" id="contact">
        <h2>Get in touch</h2>
        <p className="site-copy">For help with Runalong, email <a href="mailto:support@stardew.net">support@stardew.net</a> with your device model and what happened.</p>
        <p className="site-copy">For SnxTeams, check the <Link href="/minecraft/plugins/snxteams">setup guide</Link> or <a href={FEATURED_PLUGIN.supportUrl}>contact us through BuiltByBit</a>.</p>
      </section>
    </div>
  );
}
