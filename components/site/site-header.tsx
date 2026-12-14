import Link from "next/link";

import { DEFAULT_SITE_NAVIGATION } from "@/components/site/site-navigation";
import type { Profile, SiteSettings } from "@/types/portfolio";

type SiteHeaderProps = {
  profile: Profile | null;
  settings: SiteSettings | null;
};

export function SiteHeader({ profile, settings }: SiteHeaderProps) {
  const navigation = settings?.navigation.length
    ? settings.navigation
    : DEFAULT_SITE_NAVIGATION;

  return (
    <header className="site-header">
      <Link className="site-brand" href="/">
        {profile?.name || "Portfolio"}
      </Link>
      <nav aria-label="Primary navigation">
        <ul className="site-nav-list">
          {navigation.map((item) => (
            <li key={item.id}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
