import Link from "next/link";

import { DEFAULT_FOOTER_NAVIGATION } from "@/components/site/site-navigation";
import type { SiteSettings } from "@/types/portfolio";

export function SiteFooter({
  settings,
}: {
  settings: SiteSettings | null;
}) {
  const configuredNavigation =
    settings?.navigation.filter((item) => item.href !== "/") ?? [];
  const navigation = configuredNavigation.length
    ? configuredNavigation
    : DEFAULT_FOOTER_NAVIGATION;

  return (
    <footer className="site-footer">
      {settings?.footerNote ? <p>{settings.footerNote}</p> : null}
      <nav aria-label="Footer navigation">
        <ul className="footer-links">
          {navigation.map((item) => (
            <li key={item.id}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      {settings?.socialLinks.length ? (
        <nav aria-label="Social links">
          <ul className="footer-links">
            {settings.socialLinks.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.platform}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </footer>
  );
}
