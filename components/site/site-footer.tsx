import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Footer content placeholder</p>
      <nav aria-label="Footer navigation">
        <ul className="footer-links">
          <li>
            <Link href="/work">Work</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
