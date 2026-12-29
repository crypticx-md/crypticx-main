import React, { useState, useEffect } from 'react';
import {
  FaEnvelope,
  FaFileAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaUser
} from 'react-icons/fa';
import { FORM_ACTION } from '../data/contact.mjs';
import PdfAttachment from './PdfAttachment';

function ServiceInquiryForm({ serviceTitle, serviceSlug }) {
  const [origin, setOrigin] = useState('https://www.crypticx.io');
  useEffect(() => { setOrigin(window.location.origin); }, []);

  return (
    <form
      action={FORM_ACTION}
      method="POST"
      encType="multipart/form-data"
      className="glass-panel relative overflow-hidden p-6 md:p-8"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl dark:bg-cyan-400/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-8 h-52 w-52 rounded-full bg-violet-600/20 blur-3xl dark:bg-violet-500/10"
        aria-hidden
      />

      <input
        type="hidden"
        name="_subject"
        value={`New ${serviceTitle} inquiry from CrypticX`}
      />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="service" value={serviceTitle} />
      <input
        type="hidden"
        name="_next"
        value={`${origin}/services/${serviceSlug}?submitted=true`}
      />

      <div className="relative">
        <span className="section-eyebrow">Get in touch</span>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
          Tell us about your project
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
          Fill in your details and we&apos;ll review your {serviceTitle} request
          and contact you with the next steps.
        </p>
      </div>

      <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
        <label className="group block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <FaUser className="text-cyan-500" />
            Full name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
            className="w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
          />
        </label>

        <label className="group block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <FaEnvelope className="text-violet-500" />
            Email address
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className="w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
          />
        </label>

        <label className="group block sm:col-span-2">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <FaPhoneAlt className="text-emerald-500" />
            Contact number
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            placeholder="+353 89 950 4694"
            className="w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
          />
        </label>

        <label className="group block sm:col-span-2">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <FaFileAlt className="text-cyan-500" />
            Project description
          </span>
          <textarea
            name="description"
            required
            rows="5"
            placeholder="Describe your goals, timeline, budget, and any technical requirements."
            className="w-full resize-none rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
          />
        </label>

        <PdfAttachment id="service-pdf" />
      </div>

      <p className="relative mt-5 text-sm leading-6 text-slate-600 dark:text-slate-400">
        Your inquiry and any attachment are sent through FormSubmit for our team to review. Please do not include passwords, payment information, identity documents or other sensitive material. Read our <a className="font-semibold underline" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy (opens in a new tab)</a>.
      </p>

      <button type="submit" className="btn-primary relative mt-7 w-full gap-2 py-4 text-base">
        Submit inquiry
        <FaPaperPlane />
      </button>
    </form>
  );
}

export default ServiceInquiryForm;
