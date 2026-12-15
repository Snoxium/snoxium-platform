import Link from "next/link";
import { FEATURED_PLUGIN, PLUGINS } from "@/lib/plugins";
import { pageMetadata } from "@/lib/site-seo";

const plugin = FEATURED_PLUGIN;
const upcoming = PLUGINS.filter(item => item.slug !== plugin.slug);
const description = "Minecraft server plugins from Snoxium, including SnxTeams for team invites, ranks, homes and shared chests.";

export const metadata = pageMetadata("/minecraft/plugins", "Minecraft Server Plugins – SnxTeams", description);

export default function MinecraftPluginsPage() {
  return (
    <div className="site-shell">
      <header className="site-intro">
        <h1>Minecraft plugins</h1>
        <p>Add teams and shared storage to your server with SnxTeams.</p>
      </header>

      <section className="site-section" aria-labelledby="teams-heading">
        <div className="plugin-lead">
          <h2 id="teams-heading">{plugin.name}</h2>
          <p className="site-copy">Players can invite friends, set a team home and share items from one in-game menu. Server owners can enable team banking through Vault.</p>
          <div className="site-actions">
            <a className="site-button" href={plugin.buyUrl}>View on BuiltByBit <span aria-hidden>↗</span></a>
            <Link className="site-button site-button-secondary" href="/minecraft/plugins/snxteams">SnxTeams setup and commands</Link>
            {plugin.supportUrl && <a className="site-button site-button-secondary" href={plugin.supportUrl}>How to contact the creator <span aria-hidden>↗</span></a>}
          </div>
        </div>
        <div className="site-columns plugin-details">
          <section>
            <h3>Features</h3>
            <ul>
              <li>Team invites, ranks, permissions and ownership transfers</li>
              <li>Team homes, shared chests and banking with Vault</li>
              <li>Alliances, friendly fire settings and leaderboards</li>
              <li>PlaceholderAPI integration and an event API</li>
            </ul>
          </section>
          <section>
            <h3>Server requirements</h3>
            <ul>{plugin.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}</ul>
          </section>
        </div>
        <div className="plugin-faq">
          <h3>Common questions</h3>
          {plugin.faq.map(item => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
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

      <section className="site-section">
        <h2>Need a store for your server?</h2>
        <Link className="site-back" href="/realm-cart">See Realm Cart <span aria-hidden>→</span></Link>
      </section>
    </div>
  );
}
