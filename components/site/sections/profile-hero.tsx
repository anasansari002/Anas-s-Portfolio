import Image from "next/image";

import { ContentImage } from "@/components/site/content-image";
import { REFERENCE_ABOUT_IMAGE } from "@/lib/reference-content";
import { Eyebrow, PageContainer } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

export function ProfileHero({ profile }: { profile: Profile | null }) {
  const image = profile?.profileImage ?? REFERENCE_ABOUT_IMAGE;

  return (
    <section className="profile-hero">
      <PageContainer className="profile-hero__inner">
        <div className="profile-hero__copy">
          <Eyebrow>About Us</Eyebrow>
          <h1>
            Building digital products with clarity, structure, and{" "}
            <span>long-term thinking.</span>
          </h1>
        </div>
        <div className="profile-hero__mark" aria-hidden="true">
          <Image
            src="/reference/about-mark.png"
            alt=""
            fill
            priority
            sizes="(min-width: 62rem) 18rem, 12rem"
          />
        </div>
      </PageContainer>
      <ContentImage
        image={image}
        className="profile-hero__image"
        placeholderLabel="A woman reviewing a digital product on a tablet"
        sizes="100vw"
        priority
      />
    </section>
  );
}
