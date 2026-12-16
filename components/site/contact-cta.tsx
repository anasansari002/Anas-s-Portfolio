import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import type { SiteSettings } from "@/types/portfolio";

export function ContactCTA({ settings }: { settings: SiteSettings | null }) {
  return (
    <section className="contact-cta">
      <PageContainer className="contact-cta__inner">
        <div className="contact-cta__heading">
          <Eyebrow light>Let&apos;s work together</Eyebrow>
          <h2>{settings?.contactCtaTitle || "Working through a similar challenge?"}</h2>
        </div>
        <div className="contact-cta__copy">
          {settings?.contactCtaDescription ? (
            <p>{settings.contactCtaDescription}</p>
          ) : (
            <p>Have a product idea or a complex problem to untangle? Let&apos;s talk.</p>
          )}
          <ActionLink href="/contact" variant="accent" arrow>
            Start a conversation
          </ActionLink>
        </div>
      </PageContainer>
    </section>
  );
}
