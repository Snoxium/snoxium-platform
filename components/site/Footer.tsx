import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© {new Date().getFullYear()} Snoxium Games Ltd.</p>
        <nav aria-label="Footer">
          <a href="https://discord.gg/4sjDgwQNgj">Discord</a>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
