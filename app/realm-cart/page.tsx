import { RealmCartArt, realmCartArtwork, realmCartUrl } from "@/components/site/RealmCart";
import { StructuredData } from "@/components/site/StructuredData";
import { pageMetadata, siteUrl } from "@/lib/site-seo";

const description = "Set up a Minecraft server store with the Realm Cart Paper plugin. Players can browse packages with /buy, find Java servers and vote for their favourites.";
export const metadata = pageMetadata("/realm-cart", "Realm Cart – Minecraft Server Stores & Voting", description, { url: realmCartArtwork, alt: "Realm Cart Minecraft server store artwork" });

export default function RealmCartPage() {
  return (
    <div className="site-shell">
      <StructuredData entities={[{
        "@type": "WebApplication", name: "Realm Cart", url: siteUrl("/realm-cart"), sameAs: realmCartUrl,
        description, applicationCategory: "BusinessApplication", publisher: { "@id": siteUrl("/#studio") },
      }]} />
      <header className="site-feature realm-feature">
        <div className="site-intro">
          <h1>Realm Cart</h1>
          <p>Sell ranks, chat tags and cosmetics on your Minecraft server. Players can browse your store in-game with <code>/buy</code>.</p>
          <div className="site-actions">
            <a className="site-button" href={realmCartUrl}>Set up a store <span aria-hidden>↗</span></a>
            <a className="site-button site-button-secondary" href={`${realmCartUrl}/servers`}>Find servers <span aria-hidden>↗</span></a>
          </div>
        </div>
        <RealmCartArt />
      </header>
      <div className="site-section site-columns">
        <section>
          <h2>For server owners</h2>
          <p>Choose a command for each package. After payment, the Paper plugin runs it on your server to give the player their purchase.</p>
          <div className="site-actions">
            <a className="site-back" href={`${realmCartUrl}/minecraft-shop-plugin`}>Download the Paper shop plugin <span aria-hidden>↗</span></a>
            <a className="site-back" href={`${realmCartUrl}/guide`}>Store setup guide <span aria-hidden>↗</span></a>
            <a className="site-back" href={`${realmCartUrl}/tebex-alternative`}>Compare RealmCart and Tebex <span aria-hidden>↗</span></a>
            <a className="site-back" href={`${realmCartUrl}/minecraft-server-voting`}>Set up NuVotifier voting <span aria-hidden>↗</span></a>
          </div>
        </section>
        <section>
          <h2>For players</h2>
          <p>Find a Java Edition server and copy its address to join. If the listing has a Vote button, enter your Minecraft username to vote.</p>
        </section>
      </div>
    </div>
  );
}
