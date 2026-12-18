import { defineQuery } from "next-sanity";

const imageProjection = `{
  "src": select(defined(asset->url) => asset->url, null),
  "alt": altText,
  caption
}`;

const portableTextProjection = `{
  _key,
  _type,
  style,
  listItem,
  level,
  markDefs[]{_key, _type, href, openInNewTab},
  children[]{_key, _type, text, marks}
}`;

const projectSummaryProjection = `{
  "_id": _id,
  "slug": slug.current,
  title,
  shortDescription,
  category,
  role,
  year,
  "coverImage": coverImage ${imageProjection}
}`;

const caseStudySectionProjection = `{
  _key,
  sectionType,
  heading,
  introduction,
  visible,
  "blocks": blocks[]{
    _key,
    _type,
    ...select(
      _type == "richTextBlock" => {
        "value": content[]${portableTextProjection}
      },
      _type == "imageBlock" => {
        "image": image ${imageProjection},
        layout
      },
      _type == "textImageBlock" => {
        "content": content[]${portableTextProjection},
        "image": image ${imageProjection},
        imagePosition
      },
      _type == "imageGalleryBlock" => {
        "images": images[]${imageProjection},
        caption
      },
      _type == "metricsBlock" => {
        "metrics": metrics[]{_key, value, label, context}
      },
      _type == "quoteBlock" => {
        quote,
        attribution,
        role,
        company
      },
      _type == "videoEmbedBlock" => {
        provider,
        url,
        title,
        caption
      },
      _type == "prototypeEmbedBlock" => {
        provider,
        url,
        title,
        caption
      }
    )
  }
}`;

export const featuredProjectSummariesQuery = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    "featuredProjects": featuredProjects[]{
      "_ref": _ref,
      "project": select(
        defined(@->_id) => @-> ${projectSummaryProjection},
        null
      )
    }
  }.featuredProjects
`);

export const projectSummariesQuery = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(year desc, title asc)
    ${projectSummaryProjection}
`);

export const projectBySlugQuery = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    "_id": _id,
    "slug": slug.current,
    title,
    shortDescription,
    category,
    industry,
    liveUrl,
    role,
    company,
    year,
    "coverImage": coverImage ${imageProjection},
    "seo": seo{title, description},
    "team": team[]{_key, name, role},
    duration,
    tools,
    responsibilities,
    "relatedProjects": relatedProjects[]-> ${projectSummaryProjection},
    "caseStudy": {
      "sections": caseStudy.sections[] ${caseStudySectionProjection},
      "overview": caseStudy.overview ${caseStudySectionProjection},
      "challenge": caseStudy.challenge ${caseStudySectionProjection},
      "researchAndDiscovery": caseStudy.researchAndDiscovery ${caseStudySectionProjection},
      "strategyAndIdeation": caseStudy.strategyAndIdeation ${caseStudySectionProjection},
      "userExperienceAndFlows": caseStudy.userExperienceAndFlows ${caseStudySectionProjection},
      "wireframesAndIterations": caseStudy.wireframesAndIterations ${caseStudySectionProjection},
      "visualDesign": caseStudy.visualDesign ${caseStudySectionProjection},
      "finalSolution": caseStudy.finalSolution ${caseStudySectionProjection},
      "impactAndOutcomes": caseStudy.impactAndOutcomes ${caseStudySectionProjection},
      "learningsAndReflection": caseStudy.learningsAndReflection ${caseStudySectionProjection}
    }
  }
`);

export const profileQuery = defineQuery(`
  *[_type == "profile" && _id == "profile"][0]{
    "_id": _id,
    name,
    professionalTitle,
    introduction,
    "biography": biography[]${portableTextProjection},
    "profileImage": profileImage ${imageProjection},
    "cvUrl": cv.asset->url,
    "contact": contact{email, location, availability},
    "tools": tools[]{_key, name, category},
    "education": education[]{
      _key,
      institution,
      qualification,
      fieldOfStudy,
      startYear,
      endYear,
      currentlyStudying,
      description,
      credentialUrl
    },
    "certifications": certifications[]{
      _key,
      name,
      issuingOrganization,
      issueDate,
      expiryDate,
      credentialId,
      credentialUrl
    },
    "designApproach": designApproach[]{_key, title, description},
    "workingPrinciples": workingPrinciples[]{_key, title, description}
  }
`);

export const experienceEntriesQuery = defineQuery(`
  array::compact(
    *[_type == "profile" && _id == "profile"][0].experience[]->{
      "_id": _id,
      position,
      company,
      startDate,
      endDate,
      currentlyWorking,
      "description": description[]${portableTextProjection},
      responsibilities
    }
  )
`);

export const skillsQuery = defineQuery(`
  array::compact(
    *[_type == "profile" && _id == "profile"][0].skills[]->{
      "_id": _id,
      name,
      category,
      proficiency,
      description,
      "serviceVisual": serviceVisual ${imageProjection},
      supportingContent,
      "relatedProjects": relatedProjects[]-> ${projectSummaryProjection}
    }
  )
`);

export const testimonialsQuery = defineQuery(`
  array::compact(
    *[_type == "profile" && _id == "profile"][0].testimonials[]->{
      "_id": _id,
      person,
      position,
      company,
      quote,
      "image": image ${imageProjection}
    }
  )
`);

export const portfolioMetricsQuery = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(year desc, title asc)[]{
      "_id": _id,
      title,
      "metrics": {
        "sections": caseStudy.sections[sectionType == "impact"].blocks[
          _type == "metricsBlock"
        ].metrics[]{
          _key,
          value,
          label,
          context
        },
        "legacy": caseStudy.impactAndOutcomes.blocks[
          _type == "metricsBlock"
        ].metrics[]{
          _key,
          value,
          label,
          context
        }
      }
    }
`);

export const insightsQuery = defineQuery(`
  *[_type == "insight" && featured == true && defined(publishedAt)]
    | order(displayOrder asc, publishedAt desc)[0...3]{
      "_id": _id,
      title,
      excerpt,
      publishedAt,
      href,
      "image": coverImage ${imageProjection}
    }
`);

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    "_id": _id,
    "navigation": navigation[]{_key, label, href},
    "partnerLogos": partnerLogos[]{
      _key,
      name,
      href,
      "image": image ${imageProjection}
    },
    "faqs": faqs[]{_key, category, question, answer},
    "socialLinks": socialLinks[]{_key, platform, url},
    "seoDefaults": seoDefaults{title, description},
    contactCtaTitle,
    contactCtaDescription,
    footerNote
  }
`);
