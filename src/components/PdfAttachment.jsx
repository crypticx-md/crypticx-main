import React, { useRef, useState } from 'react';
import { FaFilePdf, FaUpload } from 'react-icons/fa';
import { validatePdf } from '../data/contact.mjs';

export default function PdfAttachment({ id }) {
  const inputRef = useRef(null);
  const [filename, setFilename] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    const message = validatePdf(file);
    event.target.setCustomValidity(message);
    setError(message);
    setFilename(file?.name || '');
  };

  const clear = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.setCustomValidity('');
    }
    setFilename('');
    setError('');
  };

  return <div className="sm:col-span-2">
    <label htmlFor={id} className="group block cursor-pointer">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        <FaFilePdf className="text-rose-500" aria-hidden="true" /> Upload PDF <span className="text-xs font-normal text-slate-600 dark:text-slate-300">(optional)</span>
      </span>
      <span className="block rounded-2xl border border-dashed border-cyan-300/80 bg-cyan-50/60 p-5 text-center transition group-hover:border-violet-400 group-focus-within:ring-2 group-focus-within:ring-cyan-400 dark:border-cyan-400/30 dark:bg-cyan-400/5">
        <input ref={inputRef} id={id} type="file" name="attachment" accept="application/pdf,.pdf" className="sr-only" onChange={handleChange} aria-describedby={id+'-help '+id+'-error'} aria-invalid={!!error} />
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-cyan-600 shadow-md dark:bg-slate-950/70 dark:text-cyan-300"><FaUpload aria-hidden="true" /></span>
        <span className="mt-3 block break-all text-sm font-semibold text-slate-800 dark:text-white">{filename || 'Attach a PDF brief if you have one'}</span>
        <span id={id+'-help'} className="mt-1 block text-xs text-slate-600 dark:text-slate-300">PDF files only, up to 10 MB</span>
      </span>
    </label>
    <p id={id+'-error'} role="status" className="mt-2 text-sm text-red-700 dark:text-red-300">{error}</p>
    {filename && <button type="button" onClick={clear} className="mt-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-white/20 dark:text-slate-200">Remove attachment</button>}
  </div>;
}
