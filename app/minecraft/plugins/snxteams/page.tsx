import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { FEATURED_PLUGIN as plugin } from "@/lib/plugins";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const path = "/minecraft/plugins/snxteams";
const title = "SnxTeams – Minecraft Team Commands & Setup";
const description = "Install SnxTeams on Paper, Spigot, Bukkit or Purpur. Learn how to create a team, invite players, set a team home and open a shared chest in Minecraft.";
const commands = [
  ["Create a team", "/team create <name>"],
  ["Invite another player", "/team invite <player>"],
  ["Accept an invite", "/team accept <team>"],
  ["Remove a teammate", "/team kick <player>"],
  ["Set the team home", "/team sethome"],
  ["Teleport to the team home", "/team home"],
  ["Open the shared chest", "/team chest"],
  ["Toggle team chat", "/team chat"],
  ["Open the team bank", "/team bank"],
  ["Leave a team", "/team leave"],
  ["Disband your team", "/team disband"],
];

export const metadata = pageMetadata(path, title, description);

export default function SnxTeamsPage() {
  return (
    <div className="site-shell">
      <StructuredData entities={[
        breadcrumbs([{ name: "Minecraft plugins", path: "/minecraft/plugins" }, { name: plugin.name, path }]),
        { "@type": "SoftwareApplication", name: plugin.name, url: siteUrl(path), description, applicationCategory: "GameApplication", sameAs: plugin.buyUrl },
      ]} />
      <Link className="site-back" href="/minecraft/plugins">← Minecraft plugins</Link>
      <header className="site-intro">
        <h1>SnxTeams setup and commands</h1>
        <p>Type <code>/team</code> to open the menu. To start a team called Oak, use <code>/team create Oak</code>, then <code>/team invite Alex</code>. Alex can join with <code>/team accept Oak</code>.</p>
        <div className="site-actions">
          <a className="site-button" href="#team-commands">Team commands ↓</a>
          <a href={plugin.buyUrl} className="site-button site-button-secondary">Get SnxTeams on BuiltByBit <span aria-hidden>↗</span></a>
        </div>
      </header>
      <section className="site-section">
        <h2>Install SnxTeams on your Minecraft server</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Check the <a href={plugin.buyUrl}>supported versions</a> for your Paper, Spigot, Bukkit or Purpur server.</li>
          <li>Put the SnxTeams JAR in your server’s <code>plugins</code> folder and restart. For the team bank, install Vault and a compatible economy plugin too.</li>
          <li>Give players <code>snxteams.use</code> to open the team menu. Reserve <code>snxteams.admin</code> for staff.</li>
        </ol>
      </section>
      <section className="site-section" aria-labelledby="team-commands">
        <h2 id="team-commands">Minecraft team commands</h2>
        <dl className="site-commands">
          {commands.map(([label, ...examples]) => <div key={label}><dt>{label}</dt><dd>{examples.map(command => <code key={command}>{command}</code>)}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
