import test from 'node:test';
import assert from 'node:assert/strict';
import {CONTACT_EMAIL,FORM_ACTION,MAX_PDF_BYTES,NEWSLETTER_CONSENT,validatePdf} from '../src/data/contact.mjs';
test('single corporate inquiry destination',()=>{assert.equal(CONTACT_EMAIL,'info@crypticx.io');assert.equal(FORM_ACTION,'https://formsubmit.co/'+CONTACT_EMAIL)});
test('attachment optional',()=>assert.equal(validatePdf(null),''));
test('valid PDF and size boundary',()=>{assert.equal(validatePdf({name:'Brief.PDF',type:'application/pdf',size:MAX_PDF_BYTES}),'');assert.equal(validatePdf({name:'brief.pdf',type:'',size:100}),'')});
test('reject other formats and invalid metadata',()=>{assert.notEqual(validatePdf({name:'brief.exe',type:'application/pdf',size:1}),'');assert.notEqual(validatePdf({name:'brief.pdf',type:'image/png',size:1}),'')});
test('reject oversized and empty files',()=>{assert.notEqual(validatePdf({name:'brief.pdf',type:'application/pdf',size:MAX_PDF_BYTES+1}),'');assert.notEqual(validatePdf({name:'brief.pdf',type:'application/pdf',size:0}),'')});
test('consent identifies purpose and withdrawal',()=>{assert.match(NEWSLETTER_CONSENT,/CrypticX/);assert.match(NEWSLETTER_CONSENT,/email/);assert.match(NEWSLETTER_CONSENT,/withdraw/)});
