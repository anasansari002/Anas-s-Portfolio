This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Manrope.

## Sanity Studio deployment

The Studio is available at `/studio` in the Next.js app and deploys with the
site. A separate Sanity-hosted Studio is optional; to publish one at a
`*.sanity.studio` URL, configure the project ID and dataset in the environment,
then run:

```bash
npx sanity login
npx sanity deploy
```

## Portfolio content

Public pages query published Sanity documents through server-side data accessors.
Projects use an ordered, editor-managed array of approved case-study sections.
Editors can add, remove, and reorder sections, then compose each section from
supported rich-text, image, gallery, text-and-image, metric, quote, video, and
prototype blocks. Legacy fixed sections remain readable while existing content
is migrated. Project live URLs and related-project references are optional.
Homepage metrics come from project outcome blocks, testimonials from the Profile
references, and Insights from published Insight documents. Empty optional
sections are omitted rather than filled with demo claims.

## Temporary demo preview

The public pages normally use published Sanity content. To preview the page
layouts with fictional fixtures, set `PORTFOLIO_DEMO_MODE=true` in `.env.local`
and restart the development server. A visible notice labels the entire public
site as demo content. The temporary fixtures are isolated in
`lib/sanity/demo-content.ts`; they do not create or publish Sanity documents.

Demo content is disabled in production by default. A production deployment
requires both `PORTFOLIO_DEMO_MODE=true` and
`PORTFOLIO_DEMO_CONTENT_IN_PRODUCTION=true` before building to serve the
fixtures. Do not set these in the Production environment unless a demo
deployment is intentional. The demo contains no testimonials or claimed
business results.

## Contact form email delivery

Set `RESEND_API_KEY`, `CONTACT_EMAIL`, and `RESEND_FROM_EMAIL` in `.env.local`
and in the server environment for deployment. `RESEND_FROM_EMAIL` must use a
sender/domain verified with Resend. Never use a `NEXT_PUBLIC_` prefix for the
API key. The route validates submissions, checks a honeypot, and applies a
best-effort in-memory limit of five requests per IP per minute. The limiter is
per server process; use a shared rate-limit service or platform-level rules if
the deployment needs consistent limits across multiple instances.

## Sanity publish webhook

Set `SANITY_WEBHOOK_SECRET` in `.env.local` for local endpoint testing and in the deployment's server environment. Generate a unique value with `openssl rand -base64 32`; use the same value in the Sanity webhook's **Secret** field. Do not use a `NEXT_PUBLIC_` prefix.

In Sanity project settings, create a webhook with:

- **URL:** `https://<site-origin>/api/sanity/revalidate`
- **Method:** `POST`
- **Triggers:** create, update, and delete
- **Drafts and versions:** disabled
- **Filter:**

  ```groq
  coalesce(after()._type, before()._type) in ["project", "profile", "experience", "skill", "testimonial", "insight", "siteSettings"]
  ```

- **Projection:**

  ```groq
  {
    "_id": coalesce(after()._id, before()._id),
    "_type": coalesce(after()._type, before()._type),
    "projectId": sanity::projectId(),
    "dataset": sanity::dataset(),
    "slug": after().slug.current,
    "previousSlug": before().slug.current
  }
  ```

The endpoint verifies Sanity's signature against the raw request body and immediately expires the affected Next.js cache tags. Sanity unpublishing is delivered as a delete event. Repeated deliveries are safe because invalidation is idempotent.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
