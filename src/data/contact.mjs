export const CONTACT_EMAIL = 'info@crypticx.io';
export const FORM_ACTION = 'https://formsubmit.co/' + CONTACT_EMAIL;
export const MAX_PDF_BYTES = 10_000_000;
export const NEWSLETTER_CONSENT = 'I agree to receive CrypticX product news and academy updates by email. I can withdraw this consent at any time.';

// Client-side usability check only; it is not content verification or malware scanning.
export function validatePdf(file) {
  if (!file) return '';
  if (!/\.pdf$/i.test(file.name || '') || (file.type && !['application/pdf','application/octet-stream'].includes(file.type))) {
    return 'Please choose a PDF file.';
  }
  if (!Number.isFinite(file.size) || file.size <= 0) return 'Please choose a non-empty PDF.';
  if (file.size > MAX_PDF_BYTES) return 'The PDF must be no larger than 10 MB.';
  return '';
}
