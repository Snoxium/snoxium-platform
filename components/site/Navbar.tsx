import Link from "next/link";

const links = [
  { href: "/games", label: "Games" },
  { href: "/realm-cart", label: "Realm Cart" },
  { href: "/minecraft/plugins", label: "Plugins" },
  { href: "/network", label: "Network" },
  { href: "/app/mindmap", label: "Mindmap" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand"><span aria-hidden>S</span>Snoxium</Link>
        <nav aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
