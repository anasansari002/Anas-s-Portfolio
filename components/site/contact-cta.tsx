import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import type { SiteSettings } from "@/types/portfolio";

export function ContactCTA({
  settings,
  variant = "standard",
  footerEmail = "contact@arrowhead.com",
}: {
  settings: SiteSettings | null;
  variant?: "standard" | "footer";
  footerEmail?: string;
}) {
  if (variant === "footer") {
    return (
      <section className="contact-cta contact-cta--footer">
        <PageContainer className="contact-cta--footer__inner">
          <h2>Work with us</h2>
          <a href={`mailto:${footerEmail}`}>{footerEmail}</a>
        </PageContainer>
      </section>
    );
  }

  return (
    <section className="contact-cta" id="contact-cta">
      <PageContainer className="contact-cta__inner">
        <div className="contact-cta__heading">
          <Eyebrow light>Let&apos;s work together</Eyebrow>
          <h2>
            {settings?.contactCtaTitle || "Working through a similar challenge?"}
          </h2>
        </div>
        <div className="contact-cta__copy">
          {settings?.contactCtaDescription ? (
            <p>{settings.contactCtaDescription}</p>
          ) : (
            <p>
              We help businesses turn complex workflows into structured digital
              products that teams actually want to use.
            </p>
          )}
          <ActionLink href="/contact" variant="accent">
            Start a Conversation
          </ActionLink>
        </div>
      </PageContainer>
    </section>
  );
}
