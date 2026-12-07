import type { Metadata } from "next";
import { RealmCartArt, realmCartDescription, realmCartUrl } from "@/components/site/RealmCart";

export const metadata: Metadata = {
  title: "Realm Cart",
  description: realmCartDescription,
  alternates: { canonical: "/realm-cart" },
};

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
        </section>
        <section>
          <h2>For players</h2>
          <p>Browse the Java Edition server directory, find a server address and visit its store from the listing.</p>
        </section>
      </div>
    </div>
  );
}
