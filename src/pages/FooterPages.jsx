import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const company = 'CrypticX Technologies Ltd';
import { CONTACT_EMAIL as contact } from '../data/contact.mjs';

function ContactEmail() {
  return <a className="text-cyan-700 underline dark:text-cyan-300" href={`mailto:${contact}`}>{contact}</a>;
}

function Section({ title, children }) {
  return <section className="space-y-3">
    <h2 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h2>
    <div className="space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{children}</div>
  </section>;
}

function Page({ title, subtitle, draft = true, children }) {
  return <div className="min-h-screen px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm font-semibold text-cyan-700 hover:underline dark:text-cyan-300">← Back to home</Link>
      <article className="glass-panel space-y-8 p-6 sm:p-10">
        <header className="space-y-4">
          <span className="section-eyebrow">{company}</span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400">{subtitle}</p>
          {draft && <aside className="rounded-xl border border-amber-400/50 bg-amber-400/10 p-4 text-sm text-slate-800 dark:text-amber-100" role="note">
            <strong>Draft — for owner review only.</strong> This notice has not been approved for publication. Review notes identify decisions that must be confirmed before release.
          </aside>}
        </header>
        {children}
        <p className="border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400">
          {company} · Company number 17374203 · 128 City Road, London, EC1V 2NX, United Kingdom · <ContactEmail />
        </p>
      </article>
    </div>
  </div>;
}

export function PrivacyPolicy() {
  return <Page title="Privacy Policy" subtitle="How information submitted through the CrypticX corporate website is handled.">
    <Section title="Who we are and scope">
      <p>{company} is the operator of www.crypticx.io. This draft covers the corporate website, not separate products or services such as TradeMind AI, which may have their own notices.</p>
      <p>For privacy questions or requests, contact <ContactEmail />.</p>
    </Section>
    <Section title="Information collected and why">
      <p>When you contact us or request a project, the forms ask for your name, email address, telephone number and project description or message. They allow PDF project briefs to be attached. We use the information to consider your request, communicate with you, and plan or discuss potential services. Please do not include passwords, identity documents, payment card details or sensitive information in a brief.</p>
      <p>Hosting infrastructure may process connection and request information, such as IP addresses and browser information, to deliver and protect the website. Exact logging and retention settings require verification.</p>
      <p>The newsletter request form asks for your email address and explicit permission to receive CrypticX product news and academy updates. A request is forwarded to our inquiry inbox for review and confirmation; submitting it does not automatically subscribe you. You can withdraw permission at any time by emailing us.</p>
    </Section>
    <Section title="Proposed lawful bases">
      <p>Where you request a service for yourself, steps towards a contract may be an appropriate basis for assessing your inquiry. For general or business-to-business correspondence and website security, legitimate interests may apply, subject to a documented assessment. Legal obligations may apply to records we are required to keep. The newsletter request provides a separate affirmative marketing opt-in. Before mailing starts, the owner must establish confirmation, consent recording and withdrawal procedures.</p>
      <p><strong>Owner review:</strong> confirm and document the legal basis for each processing activity, including any external outreach, recruitment or marketing not covered by this notice.</p>
    </Section>
    <Section title="Service providers and sharing">
      <p>The website is hosted on Vercel. Contact, service inquiry and newsletter request forms post their contents to FormSubmit for delivery to info@crypticx.io. Project requests may include an attachment. FormSubmit may use Google reCAPTCHA to prevent spam. The provider documents a 30-day submission archive, excluding uploaded files; mailbox retention and contractual arrangements still require verification. The site also requests fonts from Google Fonts and decorative banner images from Unsplash. Clicking messaging links may open WhatsApp or Telegram; those providers have their own privacy notices.</p>
      <p><strong>Owner review:</strong> verify provider contracts, roles, authorised mailbox access, and any other recipients or disclosures. Confirm whether information is accessed or transferred outside the UK or EEA and the applicable safeguards, and how visitors can obtain details of those safeguards.</p>
    </Section>
    <Section title="How long information is kept">
      <p><strong>Owner review:</strong> define the retention period or deletion criteria for unsuccessful inquiries, project correspondence, uploaded briefs, hosting logs and any recruitment correspondence. Verify the retention practices of the form and email providers.</p>
    </Section>
    <Section title="Your rights">
      <p>Depending on applicable data protection law and the processing concerned, you may have rights to access, correct or erase personal information, restrict processing, obtain a portable copy, object to processing or withdraw consent where consent is used. Contact <ContactEmail /> to make a request.</p>
      <p><strong>Direct marketing:</strong> you have the right to object to processing for direct marketing at any time. A complaint may also be made to the UK Information Commissioner's Office (<a className="underline" href="https://ico.org.uk/">ico.org.uk</a>) or another competent supervisory authority, as applicable.</p>
    </Section>
    <Section title="Website storage">
      <p>See our <Link className="underline" to="/cookie-policy">Cookie Policy</Link> for information about the display preference stored in your browser and matters still being checked.</p>
    </Section>
  </Page>;
}

export function TermsAndConditions() {
  return <Page title="Terms & Conditions" subtitle="Proposed terms for use of the CrypticX corporate website.">
    <Section title="Website and inquiries">
      <p>The website introduces CrypticX services, projects, trading technology and educational activities. Sending an inquiry is a request for contact, not an order or guarantee that a project will be accepted.</p>
    </Section>
    <Section title="Project agreements">
      <p>For commissioned work, the scope, price, deliverables, intellectual property arrangements, schedules, support and payment terms should be set out in a separate written agreement. The details of cancellation and refunds should be made clear before a customer enters into a contract. Nothing in these proposed website terms is intended to remove statutory consumer rights.</p>
    </Section>
    <Section title="Acceptable use">
      <p>Visitors should not attempt unauthorised access, misuse website forms, transmit malicious files, impersonate others or interfere with the site's operation. Only share material you are authorised to provide.</p>
    </Section>
    <Section title="Trading and educational information">
      <p>General content about markets, technology and education is informational and does not guarantee investment returns or outcomes. Any separate trading or subscription product must provide its own applicable terms, risk disclosures and cancellation information. Consider your circumstances and seek independent professional advice where appropriate.</p>
    </Section>
    <Section title="External services and intellectual property">
      <p>External sites are subject to their own terms and privacy practices. Content on the website may be protected by intellectual property rights; third-party rights remain with their respective holders.</p>
    </Section>
    <Section title="Questions and review">
      <p>Contact <ContactEmail /> with questions. <strong>Owner review:</strong> finalise the applicable contracting entity, governing law, complaint process, liability provisions and consumer-specific terms with qualified legal advice before publication. This draft is not a customer service agreement.</p>
    </Section>
  </Page>;
}

export function CookiePolicy() {
  const { isDarkMode, themeReady, savedPreference, preferenceMessage, enableThemeMemory, disableThemeMemory } = useTheme();
  return <Page title="Cookie Policy" subtitle="Storage and similar technologies used by the corporate website.">
    <Section title="Your display preference">
      <p>Light and dark modes work without saving a preference on your device. By default, the display follows your system setting on a new page load; a change remains active during navigation within the site.</p>
      <p>If you choose to remember your display, the site stores the theme and expiry date in local storage using the key <code className="rounded bg-slate-200/60 px-1 dark:bg-white/10">crypticx.theme.v1</code>. It is used only to restore the appearance, not to recognise you for advertising. The choice expires 90 days after you enable it; the site removes expired records when it next checks your storage.</p>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40">
        <p className="font-semibold text-slate-900 dark:text-white">Remember my theme on this device</p>
        <p className="text-sm" aria-live="polite">{!themeReady ? 'Loading preference…' : savedPreference ? 'On — your theme is saved.' : 'Off — no persistent theme preference is saved.'}</p>
        <p className="text-sm">Current theme: {isDarkMode ? 'Dark' : 'Light'}. You can change or withdraw this choice at any time.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={!themeReady || !!savedPreference} onClick={enableThemeMemory}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50">Remember for 90 days</button>
          <button type="button" disabled={!themeReady || !savedPreference} onClick={disableThemeMemory}
            className="rounded-xl border border-slate-300 px-4 py-2 font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:text-white">Forget saved theme</button>
        </div>
        <p role="status" className="mt-3 text-sm">{preferenceMessage}</p>
      </div>
      <p>You may also clear site data using your browser settings. This can remove other website preferences or sign-in data.</p>
    </Section>
    <Section title="Third-party technology">
      <p>The website is hosted on Vercel, requests Google Fonts and Unsplash banner images, and links to external communications services. Submitting a form connects to FormSubmit. Those services may use their own storage or request information. Protected Vercel previews may use an authentication cookie; a protected preview is not the public production site.</p>
    </Section>
    <Section title="Analytics and optional cookies">
      <p>No advertising or analytics tags were identified in the inspected website entry file, and Vercel Web Analytics reports no activation for this project at the time of review. This is not a completed cookie audit. Before publication, confirm production response cookies, browser storage, and third-party scripts. If optional technologies require consent, enable them only after a valid choice and provide an accessible withdrawal mechanism.</p>
    </Section>
    <Section title="Further information">
      <p>See our <Link className="underline" to="/privacy-policy">Privacy Policy</Link> or contact <ContactEmail />.</p>
    </Section>
  </Page>;
}

export function Careers() {
  return <Page title="Careers" subtitle="Explore opportunities to work with CrypticX." draft={false}>
    <Section title="Build with us">
      <p>CrypticX works across software development, AI, digital platforms, trading technology and technology education. We welcome conversations with people interested in contributing to these areas.</p>
    </Section>
    <Section title="Opportunities">
      <p>Verified vacancies and their application requirements will be listed here when available. This page does not announce a current vacancy or promise employment.</p>
      <p>For general career or collaboration questions, email <ContactEmail />. Please do not send identity documents or other sensitive materials in an initial inquiry.</p>
      <Link to="/contact" className="btn-primary inline-flex">Contact our team</Link>
    </Section>
  </Page>;
}
