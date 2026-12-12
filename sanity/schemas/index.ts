import {
  caseStudy,
  caseStudyContentBlockTypes,
  caseStudySection,
  portableText,
} from "./blocks";
import {
  certificationEntry,
  contactDetails,
  designApproachItem,
  educationEntry,
  imageWithAlt,
  metric,
  navigationItem,
  seoMetadata,
  socialLink,
  tool,
  workingPrinciple,
} from "./objects";
import {
  experience,
  profile,
  project,
  siteSettings,
  skill,
  testimonial,
} from "./documents";

export const schemaTypes = [
  project,
  profile,
  experience,
  skill,
  testimonial,
  siteSettings,
  imageWithAlt,
  tool,
  educationEntry,
  certificationEntry,
  designApproachItem,
  workingPrinciple,
  socialLink,
  navigationItem,
  seoMetadata,
  contactDetails,
  metric,
  portableText,
  caseStudySection,
  caseStudy,
  ...caseStudyContentBlockTypes,
];

