# CrypticX SEO release checklist

## Build and preview
- [x] Generate page-specific titles, descriptions, canonical URLs, sharing metadata and relevant Organization/WebSite/Service JSON-LD.
- [x] Generate sitemap from the prerendered route list; omit unapproved privacy, terms and cookie drafts.
- [x] Default non-production builds to noindex; only known, non-draft pages become indexable when VERCEL_ENV is production.
- [x] Add automated verification of preview and simulated production output. Tests run on local build artifacts and do not deploy.
- [x] Confirm CI and protected preview for technical baseline `e8d581c5cb82a31e8ec12de5d29bca49e7937250` (2026-12-29). See QA evidence below. Recheck the final candidate if additional changes affect code or configuration.

## Owner decisions before release
- [ ] Review and approve the privacy, cookie and terms notices; confirm provider contracts, data handling, retention and transfers, and obtain appropriate legal review. Remove the draft flags and update the sitemap/indexing policy only after approval.
- [ ] Activate FormSubmit for info@crypticx.io if needed, confirm real inquiry delivery, and verify an opt-in request and consent/withdrawal process. Test with non-sensitive synthetic data; client-side PDF validation is not malware scanning.
- [ ] Confirm the trading, community and project claims and product statuses in existing website copy are accurate and appropriate for publication. Metadata and structured data intentionally do not assert ratings, guaranteed returns or unverified statistics.
- [x] Owner approved an HTTP 308 redirect from crypticx.xyz to https://www.crypticx.io.
- [ ] Apply and verify that redirect in Vercel. Dashboard authentication succeeded, but Vercel prompted for 2FA enrollment; the owner has not chosen whether to enroll or defer. No domain configuration change has been made.
- [x] Public landing pages at https://workxora.com and https://trademind.crypticx.io rendered on 2026-12-29; authenticated product functionality was not tested.
- [ ] Review manual screen-reader and visual contrast findings. Automated scans are not proof of full accessibility compliance.

## After approved production deployment
- [ ] Verify public status codes, canonical host redirects, robots.txt, sitemap.xml, representative page content, and contact forms on production.
- [ ] Verify the crypticx.io property in Google Search Console and submit https://www.crypticx.io/sitemap.xml only after production is live.
- [ ] Inspect key URLs and monitor indexing and real-user Core Web Vitals. Sitemap submission does not guarantee indexing.

## QA evidence (technical baseline, 2026-12-29)
- [CI run](https://github.com/crypticx-md/crypticx-main/actions/runs/52425804883): 19/19 preview tests, 5/5 simulated production SEO tests, 90 mobile checks, 74 accessibility scans with no detected violations (manual review remains necessary), 395 internal link instances checked in both builds.
- [Performance run](https://github.com/crypticx-md/crypticx-main/actions/runs/52425804811): mobile Lighthouse home 93, services 94, contact 95; desktop 99 for each. Laboratory results, not field data.
- Vercel confirms `crypticx.io`, `www.crypticx.io`, and `crypticx.xyz` are verified and not DNS-misconfigured. Optional DNS changes are suggested, not required. The apex `.io` redirects to `www` (dashboard showed HTTP 307); only `.xyz` permanent redirect was approved. Preserve email DNS records.
- Older FormSubmit activation notices dated 2026-10-28 and a development-environment submission exist in the legacy company mailbox. Current delivery to info@crypticx.io is not verified. Do not treat historical email as proof of production delivery.
- Search Console ownership and sitemap submission remain unverified.

## Release gate
No production deployment or domain mutation has been performed. Keep the release blocked until owner decisions and delivery checks are recorded, then verify the actual production deployment. Do not publish policy drafts or infer approval from the existence of draft files.
