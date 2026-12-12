# Project Instructions

## Project Overview
This is a personal portfolio website for a Product Designer. It should communicate design thinking, showcase detailed case studies, establish professional credibility, and generate career and freelance opportunities.

The public website is built with Next.js. Sanity CMS and its authenticated Studio at `/studio` manage content; do not build a custom admin dashboard.

## Technology
- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Sanity for content management and file assets
- Vercel for deployment

Use TypeScript throughout. Do not introduce JavaScript files unless explicitly required.

## Engineering Standards
- Write clean, maintainable, production-quality code.
- Prefer simple solutions over unnecessary abstractions.
- Use clear, conventional file and component names.
- Keep components focused and reusable where reuse is justified.
- Avoid duplicated logic.
- Use server components by default. Use client components only when interactivity requires them.
- Handle loading, empty, and error states appropriately.
- Validate user input and handle errors explicitly.
- Never expose secrets, service-role keys, or private credentials in client-side code.
- Do not install dependencies without a clear reason.

## Design Standards
- The visual direction combines minimal, premium, editorial, bold, and creative design.
- Prioritize typography, layout, spacing, hierarchy, and strong visual storytelling.
- Avoid generic SaaS layouts, template-like portfolio designs, and generic AI-generated layouts.
- Avoid unnecessary gradients, decorative cards, excessive borders, and meaningless animations.
- Use consistent design tokens and reusable UI patterns.
- Animations should be purposeful and subtle.
- Ensure responsive behavior across mobile, tablet, and desktop.
- Build for accessibility with semantic HTML, keyboard navigation, sufficient color contrast, and respect for reduced-motion preferences.

## Portfolio Content
- Case studies use a consistent predefined structure.
- Each project has a fixed set of sections.
- Sections may support different approved content layouts.
- Do not build an unrestricted page builder.
- Projects support draft and published states.
- Publishing must be an intentional action.

## Sanity Content Management
- Use Sanity Studio for all content creation, editing, and publishing. Do not implement a custom CMS or admin dashboard.
- Keep Studio authentication and permissions within Sanity; never expose tokens or private credentials in client-side code.
- Public pages must query published Sanity content only.
- Keep schemas constrained to approved document types, fixed case-study sections, and explicitly supported content blocks. Do not create an unrestricted page builder.
- Keep Sanity clients, GROQ queries, and mapping functions behind server-side data accessors. Presentation components should consume UI-facing TypeScript types, not raw Sanity responses.
- Use strong validation for slugs, references, image alt text, controlled options, and embedded media URLs.

## Working Process
- Inspect the existing code before changing it.
- Understand the current project structure before creating new files.
- Make focused changes rather than rewriting unrelated code.
- Explain important implementation decisions briefly.
- Run relevant checks after making changes.
- Do not generate unnecessary documentation, comments, components, or files.
- Never replace existing working code without understanding its purpose.