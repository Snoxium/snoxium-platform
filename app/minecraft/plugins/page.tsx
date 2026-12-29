import Link from "next/link";
import { FEATURED_PLUGIN, PLUGINS } from "@/lib/plugins";
import { pageMetadata } from "@/lib/site-seo";

const plugin = FEATURED_PLUGIN;
const upcoming = PLUGINS.filter(item => item.slug !== plugin.slug);
const description = "Add teams to your Minecraft server with SnxTeams. Give each team a home, a shared chest and a private chat. See supported versions and setup instructions.";

export const metadata = pageMetadata("/minecraft/plugins", "Minecraft Server Plugins for Paper & Spigot", description);

export default function MinecraftPluginsPage() {
  return (
    <div className="site-shell">
      <header className="site-intro"><h1>Minecraft plugins</h1></header>

      <section className="site-section" aria-labelledby="teams-heading">
        <div className="plugin-lead">
          <h2 id="teams-heading">{plugin.name}</h2>
          <p className="site-copy">Players on your Minecraft survival server can form clans, invite friends and manage ranks with <code>/team</code>.</p>
          <div className="site-actions">
            <a className="site-button" href={plugin.buyUrl}>View on BuiltByBit <span aria-hidden>↗</span></a>
            <Link className="site-button site-button-secondary" href="/minecraft/plugins/snxteams">SnxTeams setup and commands</Link>
          </div>
        </div>
        <div className="site-columns plugin-details">
          <section>
            <h3>Features</h3>
            <ul>
              <li>Team homes, shared chests and private chat</li>
              <li>Team bank accounts with Vault</li>
              <li>Alliances, friendly fire settings and leaderboards</li>
              <li>Team stats for scoreboards with PlaceholderAPI</li>
            </ul>
          </section>
          <section>
            <h3>Server requirements</h3>
            <ul>{plugin.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}</ul>
          </section>
        </div>
        <p className="site-copy">Already bought SnxTeams? <a href={plugin.supportUrl}>Get support on BuiltByBit</a>.</p>
      </section>

      <section className="site-section" aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading">In development</h2>
        <div className="site-columns">
          {upcoming.map(item => (
            <section key={item.slug}>
              <h3>{item.name}</h3>
              <p>{item.tagline}.</p>
            </section>
          ))}
        </div>
      </section>

      <Link className="site-back mt-8" href="/realm-cart">Set up a Minecraft store with Realm Cart →</Link>
    </div>
  );
}
