import { RealmCartArt, realmCartDescription, realmCartUrl } from "@/components/site/RealmCart";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/realm-cart", "Realm Cart – Minecraft Server Store & Voting", realmCartDescription, { url: "/art/realm-cart.webp", alt: "Realm Cart Minecraft server store artwork" });

export default function RealmCartPage() {
  return (
    <div className="site-shell">
      <header className="site-feature realm-feature">
        <div className="site-intro">
          <p className="site-label">Minecraft server stores</p>
          <h1>Realm Cart</h1>
          <p>{realmCartDescription}</p>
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
          <p>Create packages for ranks, chat tags or cosmetics. The Realm Cart plugin delivers purchases on your Paper server. Players can browse your store on the web or open it in Minecraft with <code>/buy</code>.</p>
          <a className="site-back" href={`${realmCartUrl}/guide`}>Set up a Minecraft server store <span aria-hidden>↗</span></a>
        </section>
        <section>
          <h2>For players</h2>
          <p>Browse the Java Edition server directory, find an address and visit each server’s store. If a listing has voting enabled, you can vote with your Minecraft username.</p>
          <a className="site-back" href={`${realmCartUrl}/minecraft-server-voting`}>Set up NuVotifier voting <span aria-hidden>↗</span></a>
        </section>
      </div>
    </div>
  );
}
