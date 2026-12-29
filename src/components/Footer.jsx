import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, FORM_ACTION, NEWSLETTER_CONSENT } from '../data/contact.mjs';
import { FaWhatsapp, FaTelegram, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const contacts = [
    { number: '+447400754677', type: 'whatsapp', label: 'UK' },
    { number: '+353899504694', type: 'both', label: 'Ireland' },
  ];

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/trading', label: 'Trading' },
    { to: '/academy', label: 'Academy' },
    { to: '/projects', label: 'CrypticX Originals' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="relative mt-auto border-t border-slate-200/80 bg-slate-950 text-slate-300 dark:border-white/10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-xl font-bold text-transparent">
              CrypticX
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              A venture studio that builds AI products, SaaS businesses, digital platforms, trading technology, educational programs, and future technology ventures.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Explore
            </h2>
            <ul className="space-y-2">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Contact
            </h2>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/30 transition-transform hover:scale-105"
                    title="WhatsApp"
                    aria-label="WhatsApp contact options"
                    aria-expanded={isDropdownOpen}
                  >
                    <FaWhatsapp className="text-lg" />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute bottom-full left-0 z-50 mb-2 w-48 rounded-xl border border-white/10 bg-slate-900 py-2 shadow-xl">
                      {contacts.map((contact, idx) => (
                        <a
                          key={idx}
                          href={`https://wa.me/${contact.number.replace('+', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
                        >
                          <FaWhatsapp className="mr-2 text-[#25D366]" />
                          {contact.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href="https://t.me/353899504694"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0088cc] text-white shadow-lg shadow-sky-900/30 transition-transform hover:scale-105"
                  title="Telegram"
                  aria-label="Contact us on Telegram"
                >
                  <FaTelegram className="text-lg" />
                </a>
              </div>

              <div className="flex items-start gap-2">
                <FaEnvelope className="mt-0.5 shrink-0 text-slate-400" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all text-sm text-slate-400 hover:text-cyan-300"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Updates
            </h2>
            <p className="mb-4 text-sm text-slate-400">
              Request product news and academy updates. We'll confirm your request before adding you to a mailing list.
            </p>
            <form action={FORM_ACTION} method="POST" className="space-y-3">
              <input type="hidden" name="_subject" value="CrypticX newsletter opt-in request" />
              <input type="hidden" name="_template" value="table" />
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <label className="block text-xs font-medium text-slate-300" htmlFor="newsletter-email">Email address</label>
              <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com"
                className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none ring-cyan-500/40 focus:ring-2" />
              <label className="flex items-start gap-2 text-xs leading-5 text-slate-300">
                <input type="checkbox" name="marketing_consent" value={NEWSLETTER_CONSENT} required className="mt-1 h-4 w-4 shrink-0 accent-cyan-500" />
                <span>{NEWSLETTER_CONSENT}</span>
              </label>
              <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-cyan-800 to-violet-700 px-4 py-2.5 text-sm font-semibold text-white">Request updates</button>
              <p className="text-xs leading-5 text-slate-400">This sends a request via FormSubmit, not an instant subscription. Withdraw by emailing <a className="underline" href={`mailto:${CONTACT_EMAIL}?subject=Unsubscribe`}>{CONTACT_EMAIL}</a>. <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">

  {/* Legal Links */}
  <div className="mb-6 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
    <a
      href="/privacy-policy"
      className="transition hover:text-cyan-400"
    >
      Privacy Policy
    </a>

    <a
      href="/terms-and-conditions"
      className="transition hover:text-cyan-400"
    >
      Terms & Conditions
    </a>

    <a
      href="/cookie-policy"
      className="transition hover:text-cyan-400"
    >
      Cookie Policy
    </a>

    <a
      href="/careers"
      className="transition hover:text-cyan-400"
    >
      Careers
    </a>
  </div>

  {/* Company Information */}
  <div className="space-y-2 text-sm text-slate-400">

    <p className="text-base font-semibold text-white">
      CRYPTICX TECHNOLOGIES Ltd
    </p>

    <p>
      Registered in England and Wales
    </p>

    <p>
      Company Number: <span className="text-slate-300">17374203</span>
    </p>

    <p>
      Registered Office:
      <br />
      <span className="text-slate-300">
        128 City Road, London, United Kingdom, EC1V 2NX
      </span>
    </p>

    <p>
      Email:&nbsp;
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="text-cyan-400 hover:text-cyan-300"
      >
        {CONTACT_EMAIL}
      </a>
    </p>

    <p className="pt-4 text-slate-400">
      © {new Date().getFullYear()} CrypticX Ltd. All rights reserved.
    </p>

  </div>

</div>
      </div>
    </footer>
  );
}

export default Footer;
