"use client";

import { useState } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";

import type { SiteSettings } from "@/types/portfolio";

type NavigationLinksProps = {
  navigation: SiteSettings["navigation"];
  pathname?: string;
  onNavigate?: () => void;
};

function NavigationLinks({
  navigation,
  pathname,
  onNavigate,
}: NavigationLinksProps) {
  return (
    <nav className="site-nav" id="primary-navigation" aria-label="Primary navigation">
      <ul className="site-nav-list">
        {navigation.map((item) => {
          const isActive =
            pathname !== undefined &&
            (item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`));

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ActiveNavigationLinks({
  navigation,
  onNavigate,
}: Omit<NavigationLinksProps, "pathname">) {
  const pathname = usePathname();
  return (
    <NavigationLinks
      navigation={navigation}
      pathname={pathname}
      onNavigate={onNavigate}
    />
  );
}

export function MobileNavigation({
  navigation,
}: {
  navigation: SiteSettings["navigation"];
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`mobile-navigation${isOpen ? " is-open" : ""}`}>
      <button
        className="mobile-navigation__toggle"
        type="button"
        aria-label={isOpen ? "Close primary navigation" : "Open primary navigation"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="mobile-navigation__icon" aria-hidden="true" />
      </button>
      <Suspense
        fallback={<NavigationLinks navigation={navigation} />}
      >
        <ActiveNavigationLinks
          navigation={navigation}
          onNavigate={() => setIsOpen(false)}
        />
      </Suspense>
    </div>
  );
}
