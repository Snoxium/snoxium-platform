import Image from "next/image";
import Link from "next/link";

export const realmCartUrl = "https://realmcart.app";
export const realmCartDescription = "Open a store for your Minecraft server or find a Java Edition server to join.";
export const realmCartArtwork = "/art/realm-cart.webp";

export function RealmCartArt() {
  return (
    <div className="realm-art">
      <Image
        src={realmCartArtwork}
        alt="A block-built village surrounded by trees."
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
        <h2 id="realm-cart-heading">Realm Cart</h2>
        <p className="feature-copy">{realmCartDescription}</p>
        <Link className="site-button" href="/realm-cart">See Realm Cart <span aria-hidden>→</span></Link>
      </div>
      <RealmCartArt />
    </section>
  );
}
