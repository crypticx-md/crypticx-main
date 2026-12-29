# CrypticX SEO release checklist

## Build and preview
- [x] Generate page-specific titles, descriptions, canonical URLs, sharing metadata and relevant Organization/WebSite/Service JSON-LD.
- [x] Generate sitemap from the prerendered route list; omit unapproved privacy, terms and cookie drafts.
- [x] Default non-production builds to noindex; only known, non-draft pages become indexable when VERCEL_ENV is production.
- [x] Add automated verification of preview and simulated production output. Tests run on local build artifacts and do not deploy.
- [ ] Confirm latest CI and protected preview pass before release.

## Owner decisions before release
- [ ] Review and approve the privacy, cookie and terms notices; confirm provider contracts, data handling, retention and transfers, and obtain appropriate legal review. Remove the draft flags and update the sitemap/indexing policy only after approval.
- [ ] Activate FormSubmit for info@crypticx.io if needed, confirm real inquiry delivery, and verify an opt-in request and consent/withdrawal process. Test with non-sensitive synthetic data; client-side PDF validation is not malware scanning.
- [ ] Confirm the trading, community and project claims and product statuses in existing website copy are accurate and appropriate for publication. Metadata and structured data intentionally do not assert ratings, guaranteed returns or unverified statistics.
- [ ] Decide whether crypticx.xyz (currently connected as a separate domain) should permanently redirect to https://www.crypticx.io; do not change production domain settings without approval.
- [ ] Confirm external project links remain live.
- [ ] Review manual screen-reader and visual contrast findings. Automated scans are not proof of full accessibility compliance.

## After approved production deployment
- [ ] Verify public status codes, canonical host redirects, robots.txt, sitemap.xml, representative page content, and contact forms on production.
- [ ] Verify the crypticx.io property in Google Search Console and submit https://www.crypticx.io/sitemap.xml only after production is live.
- [ ] Inspect key URLs and monitor indexing and real-user Core Web Vitals. Sitemap submission does not guarantee indexing.
