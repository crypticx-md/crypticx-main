import test from 'node:test';
import assert from 'node:assert/strict';
import { getPageKey, pageModules } from '../src/route-map.mjs';
test('page module mapping supports direct requests and service slugs',()=>{
  const cases={'/':'Home','/services/':'Services','/services/web-development':'ServiceInquiry','/trading':'Trading','/academy':'Academy','/about':'About','/projects':'OurProjects','/contact':'Contact','/privacy-policy':'PrivacyPolicy','/terms-and-conditions':'TermsAndConditions','/cookie-policy':'CookiePolicy','/careers':'Careers'};
  for(const [route,key] of Object.entries(cases)){assert.equal(getPageKey(route),key);assert.ok(pageModules[key]);}
  assert.equal(getPageKey('/missing'),null);
});
