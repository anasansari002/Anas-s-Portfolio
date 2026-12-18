import Link from "next/link";

import type { SiteSettings } from "@/types/portfolio";

const DEFAULT_FOOTER_NAVIGATION: SiteSettings["navigation"] = [
  { id: "about", label: "About Us", href: "/about" },
  { id: "contact", label: "Contact Us", href: "/contact" },
  { id: "work", label: "Projects", href: "/work" },
];

const FOOTER_CAPABILITIES = [
  "SEO & Marketing",
  "UI UX Design",
  "Web Development",
  "Software Development",
];

const FOOTER_SOCIALS = ["Instagram", "LinkedIn", "Facebook"];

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
      <div className="site-footer__inner page-container">
        <div className="site-footer__top">
          <div>
            <Link href="/" className="site-footer__brand">Arrowhead</Link>
            <p className="site-footer__description">
              Arrowhead is a global tech partner helping businesses modernize
              systems, integrate AI, and build custom software for lasting
              impact.
            </p>
          </div>
          <div className="site-footer__links">
            <nav aria-label="Footer capabilities">
              <h2>Capabilities</h2>
              <ul className="footer-links">
                {FOOTER_CAPABILITIES.map((capability) => (
                  <li key={capability}>
                    <Link href="/services">{capability}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company links">
              <h2>Company</h2>
              <ul className="footer-links">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Social links">
              <h2>Socials</h2>
              <ul className="footer-links">
                {settings?.socialLinks.length
                  ? settings.socialLinks.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.platform}
                        </a>
                      </li>
                    ))
                  : FOOTER_SOCIALS.map((social) => (
                      <li key={social}>
                        <span>{social}</span>
                      </li>
                    ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="site-footer__signature" aria-label="Anas Ansari">
          ANAS ANSARI
        </p>
        <p className="site-footer__note">
          {settings?.footerNote || "All rights reserved @ Arrowhead 2026"}
        </p>
      </div>
    </footer>
  );
}
