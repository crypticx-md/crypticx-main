# SEO-1.7.1 — Footer page release checklist

The three legal pages are private preview drafts, not approved for production. The careers page does not advertise an unverified vacancy.

Before merging to main:
- Confirm privacy contact, data controller and applicable markets.
- Approve lawful bases, documented retention periods/criteria, authorised email inboxes, FormSubmit and hosting contracts, recipient countries and transfer safeguards.
- Verify production cookies, storage and third-party scripts. Theme memory now defaults to off, requires explicit opt-in, expires after 90 days and can be withdrawn from the Cookie Policy. Vercel Web Analytics reported enabledAt=null on review; verify again before release.
- Review general website terms and any separate consumer/subscription terms with qualified legal counsel.
- Remove draft notes only after the actual practices and final language are approved.
- The preview routes all website inquiries to info@crypticx.io; activate FormSubmit for the new recipient and verify actual delivery before production. Newsletter requests require separate affirmative consent and manual confirmation; establish consent records, withdrawal/suppression handling and mailing process before sending marketing. No automatic subscription or newsletter campaign is enabled.
- Complete mobile and contact-form QA without transmitting real customer data.

Reference guidance: ICO right to be informed / storage and access technologies; GOV.UK online and distance selling. 

## SEO-1.7.2 — Theme preference

No persistent theme is written on initial page load. The old unconditional theme key is removed. Theme changes without opt-in remain in React state until reload. Explicit memory stores only the display choice, version and a fixed 90-day expiry. The control supports removal and errors without silently claiming success. Unit tests cover no default write, opt-in, withdrawal, expiry, corrupt records, legacy migration and fixed expiry. Production deployment remains blocked by the legal review above. Reference: ICO PECR storage and access technologies; Irish DPC cookies guidance.

## SEO-1.7.3 — Forms

FormSubmit default CAPTCHA is restored and honeypots added. Shared client-side PDF validation checks extension/MIME metadata, non-empty size, and a conservative 10,000,000-byte limit; the check is not malware scanning. PDFs are optional, with a way to remove an attachment. The newsletter submits an opt-in request to the same inbox; it is not a mailing list. FormSubmit documents a new-recipient activation requirement and a 30-day archive excluding uploaded files. Confirm the new destination and live delivery before promotion; no personal customer data or newsletter mailings should be used for testing.
