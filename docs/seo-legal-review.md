# SEO-1.7.1 — Footer page release checklist

The three legal pages are private preview drafts, not approved for production. The careers page does not advertise an unverified vacancy.

Before merging to main:
- Confirm privacy contact, data controller and applicable markets.
- Approve lawful bases, documented retention periods/criteria, authorised email inboxes, FormSubmit and hosting contracts, recipient countries and transfer safeguards.
- Verify production cookies, storage and third-party scripts. Theme memory now defaults to off, requires explicit opt-in, expires after 90 days and can be withdrawn from the Cookie Policy. Vercel Web Analytics reported enabledAt=null on review; verify again before release.
- Review general website terms and any separate consumer/subscription terms with qualified legal counsel.
- Remove draft notes only after the actual practices and final language are approved.
- Resolve inconsistent destination mailboxes and inactive newsletter form separately; never imply an inquiry or subscription was delivered if not verified.
- Complete mobile and contact-form QA without transmitting real customer data.

Reference guidance: ICO right to be informed / storage and access technologies; GOV.UK online and distance selling. 

## SEO-1.7.2 — Theme preference

No persistent theme is written on initial page load. The old unconditional theme key is removed. Theme changes without opt-in remain in React state until reload. Explicit memory stores only the display choice, version and a fixed 90-day expiry. The control supports removal and errors without silently claiming success. Unit tests cover no default write, opt-in, withdrawal, expiry, corrupt records, legacy migration and fixed expiry. Production deployment remains blocked by the legal review above. Reference: ICO PECR storage and access technologies; Irish DPC cookies guidance.
