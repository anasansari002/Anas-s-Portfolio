import Link from "next/link";

import { MobileNavigation } from "@/components/site/mobile-navigation";
import { DEFAULT_SITE_NAVIGATION } from "@/components/site/site-navigation";
import type { SiteSettings } from "@/types/portfolio";

type SiteHeaderProps = {
  settings: SiteSettings | null;
};

export function SiteHeader({ settings }: SiteHeaderProps) {
  const configuredNavigation = settings?.navigation ?? [];
  const navigation = [
    ...DEFAULT_SITE_NAVIGATION.map(
      (item) =>
        configuredNavigation.find((configured) => configured.href === item.href) ??
        item,
    ),
    ...configuredNavigation.filter(
      (configured) =>
        !DEFAULT_SITE_NAVIGATION.some((item) => item.href === configured.href),
    ),
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link className="site-brand" href="/" aria-label="MIGO home">
          MIGO
        </Link>
        <MobileNavigation navigation={navigation} />
        <Link
          className="action-link action-link--primary site-header__cta"
          href="/contact"
        >
          <span>Let&apos;s talk</span>
          <span className="action-link__arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </header>
  );
}
