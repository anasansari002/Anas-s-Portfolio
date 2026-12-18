import { ContentImage } from "@/components/site/content-image";
import { REFERENCE_TECHNOLOGIES } from "@/lib/reference-content";
import type { PartnerLogoEntry } from "@/types/portfolio";

export function LogoStrip({ logos }: { logos: PartnerLogoEntry[] }) {
  return (
    <section className="partner-strip" aria-label="Selected partners">
      <div className="page-container">
        <ul className="partner-strip__list">
          {logos.length
            ? logos.map((logo) => {
                const image = (
                  <ContentImage
                    image={logo.image}
                    className="partner-strip__logo"
                    placeholderLabel={`${logo.name} logo`}
                    sizes="9rem"
                  />
                );

                return (
                  <li key={logo.id}>
                    {logo.href ? (
                      <a
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={logo.name}
                      >
                        {image}
                      </a>
                    ) : (
                      image
                    )}
                  </li>
                );
              })
            : REFERENCE_TECHNOLOGIES.map((name) => (
                <li className="partner-strip__wordmark" key={name}>
                  {name}
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
