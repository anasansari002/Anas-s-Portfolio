import Link from "next/link";

import { DEFAULT_FOOTER_NAVIGATION } from "@/components/site/site-navigation";
import type { Profile, SiteSettings } from "@/types/portfolio";

export function SiteFooter({
  settings,
  profile,
}: {
  settings: SiteSettings | null;
  profile: Profile | null;
}) {
  const configuredNavigation =
    settings?.navigation.filter((item) => item.href !== "/") ?? [];
  const navigation = configuredNavigation.length
    ? configuredNavigation
    : DEFAULT_FOOTER_NAVIGATION;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__top">
          <div>
            <Link href="/" className="site-footer__brand">MIGO</Link>
            <p className="site-footer__location">
              {profile?.contact.location || "Lahore, Pakistan"}
            </p>
            {profile?.contact.email ? (
              <a className="site-footer__email" href={`mailto:${profile.contact.email}`}>
                {profile.contact.email}
              </a>
            ) : null}
          </div>
          <div className="site-footer__links">
            <nav aria-label="Footer navigation">
              <h2>Explore</h2>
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
                <h2>Elsewhere</h2>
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
          </div>
        </div>
        {settings?.footerNote ? (
          <p className="site-footer__note">{settings.footerNote}</p>
        ) : null}
        <p className="site-footer__signature" aria-label="Anas Ansari">
          ANAS ANSARI
        </p>
      </div>
    </footer>
  );
}
