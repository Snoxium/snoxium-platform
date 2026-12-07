import Image from "next/image";
import Link from "next/link";

export const realmCartUrl = "https://realmcart.snoxium.com";
export const realmCartDescription = "Create a store for your Minecraft server and deliver purchases in-game. Players can also use Realm Cart to find Java Edition servers.";

export function RealmCartArt() {
  return (
    <div className="realm-art">
      <Image
        src="/art/realm-cart.webp"
        alt=""
        width={960}
        height={600}
        sizes="(max-width: 720px) 90vw, 510px"
      />
    </div>
  );
}

export function RealmCartFeature() {
  return (
    <section className="site-section realm-feature" aria-labelledby="realm-cart-heading">
      <div>
        <p className="site-label">Minecraft server stores</p>
        <h2 id="realm-cart-heading">Realm Cart</h2>
        <p className="feature-copy">{realmCartDescription}</p>
        <Link className="site-button" href="/realm-cart">Explore Realm Cart <span aria-hidden>→</span></Link>
      </div>
      <RealmCartArt />
    </section>
  );
}
