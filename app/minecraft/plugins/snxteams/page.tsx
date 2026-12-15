import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { FEATURED_PLUGIN as plugin } from "@/lib/plugins";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const path = "/minecraft/plugins/snxteams";
const title = "SnxTeams – Minecraft Teams Plugin for Paper & Spigot";
const description = "Add teams to your Minecraft SMP with SnxTeams. Set team homes, share a team chest, manage invites and ranks, and see which /team commands players can use.";
const commands = [
  ["Create a team", "/team create <name>"],
  ["Invite another player", "/team invite <player>"],
  ["Join a team you were invited to", "/team accept <team>"],
  ["Set a home or teleport to it", "/team sethome", "/team home"],
  ["Open shared storage", "/team chest"],
  ["Open private team chat", "/team chat"],
  ["Open the team bank with Vault configured", "/team bank"],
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
        <h1>{title}</h1>
        <p>Give players on your survival or SMP server a team home, a shared chest and a private chat. They can invite members and manage ranks through the in-game team menu.</p>
        <div className="site-actions"><a href={plugin.buyUrl} className="site-button">Get SnxTeams on BuiltByBit <span aria-hidden>↗</span></a></div>
      </header>
      <section className="site-section">
        <h2>Install SnxTeams and test your first team</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Check your Minecraft and Java versions against the <a href={plugin.buyUrl}>current BuiltByBit listing</a>. SnxTeams is listed for Paper, Spigot, Bukkit and Purpur.</li>
          <li>Put the SnxTeams JAR in your server’s <code>plugins</code> folder and restart. Add Vault and a compatible economy plugin if you want a shared team bank.</li>
          <li>Use <code>/team</code> to open the menu. If regular players can’t use it, check that their group has <code>snxteams.use</code>. Keep <code>snxteams.admin</code> for staff.</li>
          <li>Test with two players. Create a team, invite one player, set a home, and make sure both teammates can use the shared chest.</li>
        </ol>
      </section>
      <section className="site-section" aria-labelledby="team-commands">
        <h2 id="team-commands">Minecraft team commands</h2>
        <dl className="site-commands">
          {commands.map(([label, ...examples]) => <div key={label}><dt>{label}</dt><dd>{examples.map(command => <code key={command}>{command}</code>)}</dd></div>)}
        </dl>
      </section>
      <section className="site-section site-columns" aria-label="Setting up a survival server">
        <div><h2>Shared chests and team homes</h2><p>Use the chest for supplies members need to share. Set the team home after choosing a base so players can regroup and find those supplies.</p></div>
        <div><h2>Team balance and scoreboards</h2><p>Enable team banking with Vault and your economy plugin. Add PlaceholderAPI if you want to use SnxTeams placeholders in chat or scoreboards.</p></div>
      </section>
    </div>
  );
}
