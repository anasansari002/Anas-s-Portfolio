import type { ReactNode } from "react";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getProfile, getSiteSettings } from "@/lib/sanity/data";
import { isDemoContentEnabled } from "@/lib/sanity/demo-mode";

async function SiteHeaderData() {
  const settings = await getSiteSettings();
  return <SiteHeader settings={settings} />;
}

async function SiteFooterData() {
  const [settings, profile] = await Promise.all([
    getSiteSettings(),
    getProfile(),
  ]);
  return <SiteFooter settings={settings} profile={profile} />;
}

export default function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="site-layout">
      <Suspense fallback={<SiteHeader settings={null} />}>
        <SiteHeaderData />
      </Suspense>
      {isDemoContentEnabled() ? (
        <aside className="demo-content-notice" role="note">
          <strong>Demo preview:</strong> all projects, profile details, and
          examples are fictional. No client work, testimonials, or measured
          outcomes are represented.
        </aside>
      ) : null}
      {children}
      <Suspense fallback={<SiteFooter settings={null} profile={null} />}>
        <SiteFooterData />
      </Suspense>
    </div>
  );
}
