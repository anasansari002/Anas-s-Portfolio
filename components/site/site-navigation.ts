import type { SiteSettings } from "@/types/portfolio";

export const DEFAULT_SITE_NAVIGATION: SiteSettings["navigation"] = [
  { id: "home", label: "Home", href: "/" },
  { id: "work", label: "Work", href: "/work" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const DEFAULT_FOOTER_NAVIGATION: SiteSettings["navigation"] =
  DEFAULT_SITE_NAVIGATION.filter((item) => item.href !== "/");
