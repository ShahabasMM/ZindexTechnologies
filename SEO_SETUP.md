# SEO deployment and Search Console setup

1. Confirm the domain that serves the production site. The repository previously hardcoded `https://zindextechnologies.com`, but DNS did not resolve during this audit. Verify domain ownership, DNS, the Vercel production assignment, and HTTPS before using it.
2. Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS origin (without a path or trailing slash) in the production environment. `APP_URL` is accepted as a fallback when it is a valid HTTPS origin. Rebuild and deploy. Without a valid origin, the site deliberately emits `noindex` and an empty sitemap. Vercel preview deployments also emit `noindex`.
3. Configure the verified domain as the primary hostname in Vercel and redirect alternate hostnames (including `www`) to it. Check both HTTP and HTTPS. Keep the same hostname in `NEXT_PUBLIC_SITE_URL`. Next.js uses the default no-trailing-slash route style.
4. In Google Search Console, add a Domain property and complete DNS verification, or add a URL-prefix property and set `GOOGLE_SITE_VERIFICATION` to the HTML tag's `content` token. Deploy and use Search Console's Verify action. This repository does not contain a verified token.
5. Open the live `/robots.txt` and `/sitemap.xml`, then submit `https://<verified-origin>/sitemap.xml` under **Sitemaps**. Inspect `/`, `/services`, `/products`, `/contact` and `/book-demo` with **URL Inspection**. Use **Test Live URL** and **Request Indexing** if eligible.
6. Monitor **Performance** for queries, impressions, clicks, CTR and page position; use **Page indexing** for crawl and indexing errors. Investigate excluded URLs and verify canonical URLs in URL Inspection before requesting indexing again.
7. Run Google's Rich Results Test and Schema Markup Validator against the live pages. The structured data has no reviews, ratings, prices, address or unverified social profiles. Add confirmed profiles to `SEO.socialProfiles` only after checking account ownership.
8. If eligible for Google Business Profile, use the same company name, logo, email and actual service area. Do not publish an unverified office address.

The contact email shown on public pages and in structured data is `zindextechnologies@gmail.com`, per the SEO brief. The enquiry backend's default notification recipient remains separate; configure `ENQUIRY_TO_EMAIL` for the mailbox that actually receives form notifications.
