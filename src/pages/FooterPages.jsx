import React from 'react';
import { Link } from 'react-router-dom';

const company = 'CrypticX Technologies Ltd';
const contact = 'info@crypticx.io';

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
      <p>The website currently contains a newsletter email field, but its submission handler does not send the address to a mailing service. No newsletter subscription should be inferred from using that field.</p>
    </Section>
    <Section title="Proposed lawful bases">
      <p>Where you request a service for yourself, steps towards a contract may be an appropriate basis for assessing your inquiry. For general or business-to-business correspondence and website security, legitimate interests may apply, subject to a documented assessment. Legal obligations may apply to records we are required to keep. Marketing consent or another applicable basis must be assessed separately before mailing subscriptions are enabled.</p>
      <p><strong>Owner review:</strong> confirm and document the legal basis for each processing activity, including any external outreach, recruitment or marketing not covered by this notice.</p>
    </Section>
    <Section title="Service providers and sharing">
      <p>The website is hosted on Vercel. Contact and service inquiry forms post their contents, including any attachment, to FormSubmit, which forwards messages to designated Gmail inboxes. The site also requests fonts from Google Fonts. Clicking messaging links may open WhatsApp or Telegram; those providers have their own privacy notices.</p>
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
  return <Page title="Cookie Policy" subtitle="Storage and similar technologies used by the corporate website.">
    <Section title="Browser storage">
      <p>The current website code stores a light or dark display preference in local storage using the key <code className="rounded bg-slate-200/60 px-1 dark:bg-white/10">theme</code>. This setting can persist after the browser is closed and is used to restore the site's appearance. It is not a marketing identifier in the inspected code.</p>
      <p>You can clear this setting using your browser's site-data controls. The theme toggle changes the appearance. Clearing site data may also remove other settings or sign-in information.</p>
      <p><strong>Owner review:</strong> confirm the appropriate consent or exception for persistence, and implement an explicit remember-preference choice or session-only storage before production release as appropriate.</p>
    </Section>
    <Section title="Third-party technology">
      <p>The website is hosted on Vercel, uses Google Fonts and links to external communications services. Submitting a form connects to FormSubmit. Those services may use their own storage or request information. Protected Vercel previews may use an authentication cookie; a protected preview is not the public production site.</p>
    </Section>
    <Section title="Analytics and optional cookies">
      <p>No advertising or analytics tags were identified in the inspected website entry file. This is not a completed cookie audit. Before publication, confirm production response cookies, browser storage, any analytics enabled at the hosting layer, and third-party scripts. If optional technologies require consent, enable them only after a valid choice and provide an accessible withdrawal mechanism.</p>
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
