import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const policies = [
  {
    id: 'environmental', title: 'Environmental and sustainability policy', code: 'CX-P01',
    intro: 'Our policy applies to our software development, remote working, hosting, purchasing and relevant supplier activities.',
    commitments: [
      'Identify material environmental impacts from equipment, energy, cloud hosting, travel, waste and purchased services, and establish a baseline.',
      'Prefer efficient cloud configurations, remove unused resources, consider hosting suppliers’ environmental information and avoid unsupported environmental claims.',
      'Reduce unnecessary travel, reuse and repair equipment where practical, and use appropriate electronic waste disposal channels.',
      'Communicate environmental expectations to staff and relevant suppliers and follow applicable environmental and waste obligations.',
      'Set measurable objectives after the baseline review, monitor progress and review the policy annually or after a material change.',
    ],
  },
  {
    id: 'equality', title: 'Equality, diversity and inclusion', code: 'CX-P03',
    intro: 'We are committed to fair treatment, equal opportunity and a respectful working environment.',
    commitments: ['Use fair recruitment and employment decisions, make reasonable adjustments where appropriate and prohibit discrimination, harassment and victimisation.', 'Provide confidential reporting routes, respond to concerns and deliver induction and periodic refresher training.'],
  },
  {
    id: 'fair-work', title: 'Ethical employment and fair work', code: 'CX-P04',
    intro: 'We aim to provide fair, transparent employment arrangements and responsible subcontracting.',
    commitments: ['Review employment terms, pay, working hours and leave; support fair treatment and worker voice.', 'Review any flexible or zero-hours arrangements for fairness and assess comparable standards for suppliers.'],
  },
  {
    id: 'modern-slavery', title: 'Modern slavery and human trafficking', code: 'CX-P05',
    intro: 'We will not knowingly tolerate forced labour, trafficking, coercion or exploitation in our operations or supply chain.',
    commitments: ['Assess recruitment and supplier labour risks and use proportionate contractual safeguards.', 'Provide confidential routes to report concerns, protect good-faith reporters and prioritise affected workers’ safety.'],
  },
  {
    id: 'welsh-language', title: 'Welsh language support', code: 'CX-P06',
    intro: 'We commit to supporting practical opportunities for employees to learn Welsh and to agreeing language requirements with clients.',
    commitments: ['Arrange suitable learning resources and agree realistic learning time with employees.', 'Agree translation, bilingual content, accessibility and maintenance requirements for relevant Welsh customer-facing projects; involve appropriately qualified professionals where required.'],
  },
  {
    id: 'anti-bribery', title: 'Anti-bribery and anti-corruption', code: 'CX-P07',
    intro: 'We prohibit bribery, kickbacks, facilitation payments and improper inducements.',
    commitments: ['Manage gifts, hospitality and conflicts of interest, exercise appropriate supplier and agent due diligence and retain accurate records.', 'Provide reporting routes for concerns and investigate them proportionately.'],
  },
  {
    id: 'data-protection', title: 'Data protection and privacy', code: 'CX-P08',
    intro: 'We commit to responsible handling of personal data in our operations, products and client engagements.',
    commitments: ['Identify processing purposes and appropriate lawful bases, minimise data collection, respect individual rights and honour marketing opt-outs.', 'Assess suppliers and transfers, apply appropriate safeguards and respond to suspected data breaches under applicable requirements.'],
  },
  {
    id: 'information-security', title: 'Information security', code: 'CX-P09',
    intro: 'We aim to protect company and client information through proportionate, risk-based controls.',
    commitments: ['Manage access, maintain secure development practices and protect sensitive information.', 'Review risks, address security incidents and vulnerabilities, and arrange appropriate security awareness training.'],
  },
  {
    id: 'health-safety', title: 'Health and safety', code: 'CX-P10',
    intro: 'We commit to safe and healthy working arrangements for staff and relevant contractors.',
    commitments: ['Assess work and remote-work risks, provide suitable guidance and communicate relevant emergency arrangements.', 'Encourage reporting, investigate incidents and review controls when working arrangements change.'],
  },
  {
    id: 'continuity', title: 'Business continuity and disaster recovery', code: 'CX-P11',
    intro: 'We aim to plan for disruption and recover critical services in line with agreed requirements.',
    commitments: ['Assess essential services and dependencies, agree recovery objectives where relevant and maintain appropriate recovery procedures.', 'Plan testing, communications and continuous improvement without promising unverified recovery capabilities.'],
  },
  {
    id: 'quality', title: 'Quality management', code: 'CX-P12',
    intro: 'We commit to delivering agreed, testable project outcomes and correcting defects transparently.',
    commitments: ['Agree scope and acceptance criteria, use proportionate review and testing, and obtain authorised release approval.', 'Record feedback and change requests, review results and improve delivery processes.'],
  },
  {
    id: 'suppliers', title: 'Supplier and subcontractor management', code: 'CX-P13',
    intro: 'We commit to assessing third parties and managing delivery, confidentiality and compliance risks.',
    commitments: ['Assess suitability, capability, data protection, labour practices and risks before engagement.', 'Agree responsibilities and contractual safeguards, obtain client consent where required, and monitor delivery performance.'],
  },
];

export default function CorporatePolicies() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Corporate Policies | CrypticX Technologies Ltd';
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link to="/" className="text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-300">← Home</Link>
      <header className="mb-10 mt-6 max-w-3xl">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">Corporate policies</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">Our commitments to responsible software delivery, fair employment, sustainability and ethical business practices.</p>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">CrypticX Technologies Ltd · Company no. 17374203 · Director approval recorded 29 December 2026 · Annual review</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">These are public-facing policy commitments, not certifications or evidence that all controls have been implemented. The Carbon Reduction Plan is not yet finalised or published.</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Corporate policy contents" className="glass-panel self-start p-5 lg:sticky lg:top-28">
          <h2 className="mb-3 text-base font-semibold">Policy contents</h2>
          <ul className="space-y-2 text-sm">
            {policies.map(({ id, title }) => (
              <li key={id}><a href={'#' + id} className="block rounded py-1 text-slate-600 hover:text-cyan-700 focus-visible:outline focus-visible:outline-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300">{title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-5">
          {policies.map(({ id, code, title, intro, commitments }) => (
            <section key={id} id={id} aria-labelledby={id + '-title'} className="glass-panel scroll-mt-28 p-6 sm:p-8">
              <p className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-400">{code} · Public summary</p>
              <h2 id={id + '-title'} className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
              <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">{intro}</p>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {commitments.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
          <section className="glass-panel p-6 sm:p-8">
            <h2 className="text-xl font-bold">Policy enquiries</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">For questions about these commitments or contract-specific evidence, contact <a className="font-medium text-cyan-700 underline dark:text-cyan-300" href="mailto:info@crypticx.io">info@crypticx.io</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
