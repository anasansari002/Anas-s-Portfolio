import Image from "next/image";

import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

export function ServicesHero({ profile }: { profile: Profile | null }) {
  return (
    <section className="services-hero">
      <PageContainer className="services-hero__inner">
        <div className="services-hero__copy">
          <Eyebrow light>Services</Eyebrow>
          <h1>
            Product design, built around <span>real people.</span>
          </h1>
          <p>
            {profile?.introduction ||
              "Anas Ansari is a Product Designer based in Lahore, Pakistan."}
          </p>
          <div className="services-hero__actions">
            <ActionLink href="/contact" variant="accent" arrow>
              Start a project
            </ActionLink>
            <ActionLink href="/work" variant="outline" arrow>
              View related work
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
