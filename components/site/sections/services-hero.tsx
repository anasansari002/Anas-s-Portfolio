import Image from "next/image";

import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";

export function ServicesHero() {
  return (
    <section className="services-hero">
      <PageContainer className="services-hero__inner">
        <div className="services-hero__copy">
          <Eyebrow light>Services</Eyebrow>
          <h1>
            Custom Web Development{" "}
            <span>Built Around Your Business</span>
          </h1>
          <p>
            We design and develop scalable web applications, business
            platforms, and customer-facing systems that are fast, reliable,
            and built to support long-term growth.
          </p>
          <div className="services-hero__actions">
            <ActionLink href="/contact" variant="primary">
              Start a Project
            </ActionLink>
            <ActionLink href="/work" variant="outline">
              View Related Work
            </ActionLink>
          </div>
        </div>
        <Image
          className="services-hero__art"
          src="/services-cosmos.svg"
          alt=""
          aria-hidden="true"
          width={557}
          height={557}
          priority
        />
      </PageContainer>
    </section>
  );
}
