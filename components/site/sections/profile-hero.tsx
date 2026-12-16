import { ContentImage } from "@/components/site/content-image";
import { Eyebrow, PageContainer } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

export function ProfileHero({ profile }: { profile: Profile | null }) {
  const location = profile?.contact.location || "Lahore, Pakistan";

  return (
    <section className="profile-hero">
      <PageContainer className="profile-hero__inner">
        <div className="profile-hero__copy">
          <Eyebrow>{`About · ${location}`}</Eyebrow>
          <h1>
            Building digital products with clarity, structure, and{" "}
            <span>long-term thinking.</span>
          </h1>
          <p>
            {profile?.introduction ||
              "Anas Ansari is a Product Designer based in Lahore, Pakistan."}
          </p>
          <p className="profile-hero__title">
            {profile?.professionalTitle || "Product Designer"}
          </p>
        </div>
        <ContentImage
          image={profile?.profileImage ?? null}
          className="profile-hero__image"
          placeholderLabel="Anas Ansari portrait not yet published"
          sizes="(min-width: 62rem) 42vw, 100vw"
          priority
        />
      </PageContainer>
    </section>
  );
}
