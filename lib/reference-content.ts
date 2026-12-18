import type {
  FaqEntry,
  ImageAsset,
  PortfolioMetric,
  Profile,
  SkillEntry,
  TestimonialEntry,
} from "@/types/portfolio";

export const HOME_CAPABILITIES: SkillEntry[] = [
  {
    id: "reference-product-design",
    name: "Product Design",
    category: "",
    proficiency: null,
    description: null,
    serviceVisual: {
      src: "/reference/capability-product-design.png",
      alt: "",
    },
  },
  {
    id: "reference-web-development",
    name: "Web Development",
    category: "",
    proficiency: null,
    description: null,
    serviceVisual: {
      src: "/reference/capability-web-development.png",
      alt: "",
    },
  },
  {
    id: "reference-digital-engineering",
    name: "Digital Engineering",
    category: "",
    proficiency: null,
    description: null,
    serviceVisual: {
      src: "/reference/capability-digital-engineering.png",
      alt: "",
    },
  },
];

export const ABOUT_CAPABILITIES: SkillEntry[] = [
  {
    id: "reference-about-web-development",
    name: "Web Development",
    category: "",
    proficiency: null,
    description:
      "Custom websites, platforms, and web applications built to support business operations and customer experiences.",
  },
  {
    id: "reference-about-product-design",
    name: "Product Design",
    category: "",
    proficiency: null,
    description:
      "Digital experiences designed around usability, clarity, and scalable product systems.",
    supportingContent: "Interface design · UX research · Prototyping",
  },
  {
    id: "reference-about-digital-marketing",
    name: "Digital Marketing",
    category: "",
    proficiency: null,
    description:
      "Content and campaign systems designed to strengthen digital presence and audience engagement.",
  },
];

export const SERVICES_CAPABILITIES: SkillEntry[] = [
  {
    id: "reference-business-web-applications",
    name: "Business Web Applications",
    category: "",
    proficiency: null,
    description:
      "Custom platforms built around your internal processes and operational needs.",
    supportingContent:
      "From inventory management to project tracking systems.",
    tags: ["Internal tools", "Operations", "Automation"],
  },
  {
    id: "reference-customer-portals",
    name: "Customer Portals",
    category: "",
    proficiency: null,
    description:
      "Secure user-facing systems for bookings, dashboards, and account management.",
    supportingContent: "Built for reliability and ease of use.",
    tags: ["User portals", "Authentication", "Dashboards"],
  },
  {
    id: "reference-api-integrations",
    name: "API Integrations",
    category: "",
    proficiency: null,
    description:
      "Connect your platform with payment gateways, CRMs, and third-party services.",
    supportingContent: "Seamless data flow between systems.",
    tags: ["APIs", "Integrations", "Webhooks"],
  },
  {
    id: "reference-performance-scalability",
    name: "Performance & Scalability",
    category: "",
    proficiency: null,
    description:
      "Architecture designed to handle growth without compromising speed or reliability.",
    supportingContent: "Built for thousands of users, not just dozens.",
    tags: ["Performance", "Scalability", "Optimization"],
  },
];

export const HOME_PROCESS: Profile["designApproach"] = [
  {
    id: "reference-discovery",
    title: "Discovery call + problem mapping",
    description: "We dig into your actual problem — not what you think the solution is.",
  },
  {
    id: "reference-architecture",
    title: "Architecture + user flows",
    description:
      "Tech stack, data models, and UX flows — all aligned before a line of code.",
  },
  {
    id: "reference-build",
    title: "Build in sprints, ship early",
    description: "Working software every 2 weeks. You test, we iterate.",
  },
  {
    id: "reference-launch",
    title: "Launch + ongoing support",
    description:
      "We don't disappear after delivery — real usage reveals what needs tuning.",
  },
];

export const SERVICES_PROCESS: Profile["designApproach"] = [
  {
    id: "reference-understand",
    title: "Understand workflows",
    description:
      "We analyze how your team actually works — identifying bottlenecks and automation opportunities before writing a line of code.",
  },
  {
    id: "reference-define",
    title: "Define architecture",
    description:
      "We design the system foundation — database schema, API structure, and technology stack built for your growth trajectory.",
  },
  {
    id: "reference-design",
    title: "Design interfaces",
    description:
      "Interfaces that match how your team thinks and works — reducing training time and improving adoption from day one.",
  },
  {
    id: "reference-secure",
    title: "Build & secure",
    description:
      "Clean code, proper security, and architecture that grows with your business — no costly rewrites down the line.",
  },
  {
    id: "reference-refine",
    title: "Launch & refine",
    description:
      "Staged deployment, real usage data, and continuous improvement based on actual user behavior and performance.",
  },
];

export const ABOUT_PRINCIPLES: Profile["workingPrinciples"] = [
  {
    id: "reference-purpose",
    title: "Helping businesses build digital systems that work",
    description:
      "Our work spans design, development, AI solutions, marketing, and digital growth initiatives, helping businesses move from ideas to usable and scalable digital products.",
  },
  {
    id: "reference-long-term",
    title: "Creating products that continue to deliver value over time",
    description:
      "Our vision is to help businesses move beyond short-term solutions and invest in digital systems that support sustainable growth and long-term impact.",
  },
];

export const SERVICES_PRINCIPLES: Profile["workingPrinciples"] = [
  {
    id: "reference-disconnected-workflows",
    title: "Disconnected workflows",
    description:
      "Generic platforms force teams to work around the software instead of the software working for them, creating bottlenecks and inefficiencies.",
  },
  {
    id: "reference-performance-at-scale",
    title: "Performance issues at scale",
    description:
      "Off-the-shelf solutions often slow down as data grows, impacting user experience and operational speed.",
  },
  {
    id: "reference-limited-integrations",
    title: "Limited integration capabilities",
    description:
      "Pre-built tools may not connect properly with your existing systems, requiring manual data transfer and duplicate entry.",
  },
  {
    id: "reference-inability-to-adapt",
    title: "Inability to adapt",
    description:
      "As your business evolves, rigid platforms cannot accommodate new processes without expensive workarounds or migrations.",
  },
];

export const REFERENCE_METRICS: PortfolioMetric[] = [
  {
    id: "reference-partners",
    value: "6+",
    label: "Years of Experience",
    context: null,
    projectTitle: "",
    secondaryValue: "40+",
    secondaryLabel: "Partners",
  },
  {
    id: "reference-retention",
    value: "94%",
    label: "Client Retention Rate",
    context:
      "Our 94% client retention rate reflects the trust we earn by delivering consistent results and building long-term partnerships.",
    projectTitle: "",
  },
  {
    id: "reference-projects",
    value: "150+",
    label: "Projects Delivered",
    context:
      "We've successfully delivered projects that solve real business challenges and create measurable impact for our clients.",
    projectTitle: "",
  },
];

export const REFERENCE_TESTIMONIALS: TestimonialEntry[] = [
  {
    id: "reference-sarah-chen",
    person: "Sarah Chen",
    position: "VP Engineering",
    company: "DataSync",
    quote:
      "They quickly grasped the complexities of our situation, even more clearly than we had. By taking the time to understand the underlying challenges, they developed a tailored solution that fit our needs perfectly.",
    image: null,
  },
  {
    id: "reference-michael-torres",
    person: "Michael Torres",
    position: "Product Lead",
    company: "TechFlow",
    quote:
      "They understood our challenges better than we did ourselves. From the very beginning, they took the time to deeply analyze our requirements, identify the root issues, and design a solution that addressed every critical need. The system they built has been running smoothly.",
    image: null,
  },
];

export const SERVICES_FAQS: FaqEntry[] = [
  {
    id: "reference-faq-timeline",
    category: "Process",
    question: "How long does a web application take to build?",
    answer:
      "It depends on scope. A focused internal tool typically takes 6–10 weeks. A full customer-facing platform with integrations can take 3–5 months. Timelines are defined clearly during scoping — before any work begins.",
  },
  {
    id: "reference-faq-existing-systems",
    category: "Process",
    question: "Do you work with existing systems or only new projects?",
    answer:
      "We work with both. We can improve an existing product, connect it with other systems, or build a new platform around your workflows.",
  },
  {
    id: "reference-faq-involvement",
    category: "Process",
    question: "How involved does our team need to be during development?",
    answer:
      "Your team shares context, reviews work at agreed milestones, and gives feedback. We keep the process structured so decisions and progress stay clear.",
  },
  {
    id: "reference-faq-changing-requirements",
    category: "Process",
    question: "What if our requirements change mid-project?",
    answer:
      "We review the change with you, explain its impact on scope and timing, then agree on how to update the plan before proceeding.",
  },
  {
    id: "reference-faq-design",
    category: "Process",
    question: "Can you work with our existing design or do we start from scratch?",
    answer:
      "We can work with an existing design system or create one with you, depending on what best supports your product and team.",
  },
];

export const REFERENCE_TECHNOLOGIES = [
  "Next.js",
  "Angular",
  "Strapi",
  "Node",
  "Laravel",
  "Django",
];

export const REFERENCE_INSIGHT = {
  date: "05 March",
  title: "Why Most Product Roadmaps Fail",
  excerpt:
    "Interface design has a direct and measurable impact on whether people adopt a product, continue using it, and how much effort an organization spends supporting them. Good design is not just about making software look attractive.",
};

export const REFERENCE_ABOUT_IMAGE: ImageAsset = {
  src: "/reference/about-hero.png",
  alt: "A woman reviewing a digital product on a tablet",
};

export const REFERENCE_STILL_LIFE_IMAGE: ImageAsset = {
  src: "/reference/about-still-life.png",
  alt: "A warm-toned still life of sculptural objects",
};

export const REFERENCE_INSIGHT_IMAGE: ImageAsset = {
  src: "/reference/insight-main.png",
  alt: "Mountain peaks beneath a colorful sunset",
};

export const REFERENCE_ABOUT_INSIGHT_IMAGE: ImageAsset = {
  src: "/reference/insight.png",
  alt: "Colorful modern architecture around a courtyard",
};
