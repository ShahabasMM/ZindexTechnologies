# SEO implementation report

## Audit and issues found

- Next.js 16 App Router has five public content routes: `/`, `/services`, `/products`, `/contact`, `/book-demo`. `/confirmation` is private to form completion. No published About, Student App, portfolio, or separate service pages exist in this repository, so none were invented.
- The root metadata hardcoded an unverified domain. DNS for `zindextechnologies.com` and `www.zindextechnologies.com` did not resolve during this audit. Page canonicals, sitemap, robots, structured data and social images were absent or incomplete.
- The prior 404 rendered the homepage, creating duplicate-looking content. The public contact email differed from the supplied business email. Footer social links led to platform homepages rather than verified company accounts.
- The site uses client components. Contact and Book Demo headings initially fell inside empty Suspense fallbacks; query prefill now runs after hydration so all five public H1 headings render in static HTML. Service descriptions inside the accordion are revealed on interaction; this remains a content visibility limitation. The hero uses GSAP and the ERP showcase uses video, both retained.

## Changes

- Centralized company identity, page metadata, canonical and indexability logic in `src/lib/seo.tsx`. Every existing public page now has a distinct title, description, Open Graph and X/Twitter metadata and self canonical when the production origin is configured. `/confirmation` is noindex.
- Added Organization and WebSite JSON-LD with stable IDs, plus WebPage for each public route, Service for services and SoftwareApplication for Zindex ERP. Included only information supported by the site and brief. Social profiles are omitted pending verification.
- Added framework sitemap, robots and manifest routes. Only the five public canonical routes appear in the sitemap. No artificial `lastmod` dates are emitted. Unconfigured or Vercel preview environments are noindex.
- Added a real 404 page; a semantic `<main>` landmark; updated homepage, services and ERP copy; aligned visible contact email; removed generic social links; added logo dimensions and Next Image for the navigation mark.
- Generated branded `og-image.png` (1200×630), `apple-touch-icon.png` (180×180), and `favicon.ico` from existing brand artwork. The 20 MB ERP film now starts loading shortly before its showcase enters view. Existing motion graphics and backend integrations remain in place.

## Metadata by route

| Route | Title |
| --- | --- |
| `/` | Zindex Technologies \| Software Development & ERP Solutions |
| `/services` | Custom Software Development in Kerala \| Zindex Technologies |
| `/products` | Zindex ERP \| College Management Software in Kerala |
| `/contact` | Contact Zindex Technologies \| Software & ERP Enquiries |
| `/book-demo` | Book a Zindex ERP Demo \| Zindex Technologies |

Descriptions are defined beside each page's metadata export and match the page content.

## Validation and remaining work

- `npm run build`: passed, all public routes statically prerendered.
- `npm run lint` (TypeScript check): passed.
- A test build with `NEXT_PUBLIC_SITE_URL=https://example.test` confirmed one H1, index/follow, self canonicals and Open Graph images on all five public pages; confirmation remained noindex. The XML sitemap contained exactly those five routes, and static HTML internal links resolved to existing routes. The test origin is not a deployment domain.
- Local HTTP smoke test returned 200 for the five public routes, confirmation, robots, sitemap and social image; an unknown path returned 404.
- Live Lighthouse, Core Web Vitals, mobile browser tests, Google's Rich Results Test and Schema Markup Validator were not measurable from this environment. No score is claimed.
- Confirm production domain and set `NEXT_PUBLIC_SITE_URL`, then verify live HTML canonicals, social image, `/robots.txt`, `/sitemap.xml`, hostname redirects, HTTPS and 404 status. Domain/DNS and Vercel hostname assignment cannot be completed in source code alone.
- Follow `SEO_SETUP.md` to verify Search Console and submit the sitemap. Add dedicated Student App, About or portfolio routes only when genuine publishable content is available. Confirm whether the public business email receives mail and set `ENQUIRY_TO_EMAIL` independently for form notifications.
