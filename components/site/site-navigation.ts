import type { SiteSettings } from "@/types/portfolio";

export const DEFAULT_SITE_NAVIGATION: SiteSettings["navigation"] = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", href: "/services" },
  { id: "work", label: "Projects", href: "/work" },
  { id: "about", label: "About Us", href: "/about" },
];

export const DEFAULT_FOOTER_NAVIGATION: SiteSettings["navigation"] =
  DEFAULT_SITE_NAVIGATION.filter((item) => item.href !== "/");
