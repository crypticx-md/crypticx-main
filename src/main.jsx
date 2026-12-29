import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { getPageKey } from './route-map.mjs';
import './index.css';

const loaders = {
  Home: () => import('./pages/Home.jsx'),
  Services: () => import('./pages/Services.jsx'),
  ServiceInquiry: () => import('./pages/ServiceInquiry.jsx'),
  Trading: () => import('./pages/Trading.jsx'),
  Academy: () => import('./pages/Academy.jsx'),
  About: () => import('./pages/About.jsx'),
  OurProjects: () => import('./pages/OurProjects.jsx'),
  Contact: () => import('./pages/Contact.jsx'),
  PrivacyPolicy: () => import('./pages/FooterPages.jsx').then(m=>({default:m.PrivacyPolicy})),
  TermsAndConditions: () => import('./pages/FooterPages.jsx').then(m=>({default:m.TermsAndConditions})),
  CookiePolicy: () => import('./pages/FooterPages.jsx').then(m=>({default:m.CookiePolicy})),
  Careers: () => import('./pages/FooterPages.jsx').then(m=>({default:m.Careers}))
};

async function start() {
  const pages = Object.fromEntries(Object.entries(loaders).map(([key,load])=>[key,React.lazy(load)]));
  const initialKey = getPageKey(window.location.pathname);
  // Load only the current route before hydration so prerendered content is preserved.
  if (initialKey) pages[initialKey] = (await loaders[initialKey]()).default;
  const container = document.getElementById('app');
  const app = <React.StrictMode><App pages={pages} /></React.StrictMode>;
  if (container.hasChildNodes()) hydrateRoot(container, app);
  else createRoot(container).render(app);
}
start().catch(error => {
  console.error('Unable to initialise page', error);
  const notice = document.createElement('p');
  notice.setAttribute('role','alert');
  notice.textContent = 'Interactive features could not load. Please refresh the page.';
  document.getElementById('app').prepend(notice);
});
