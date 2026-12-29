import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceInquiry from './pages/ServiceInquiry';
import Trading from './pages/Trading';
import Academy from './pages/Academy';
import About from './pages/About';
import OurProjects from './pages/OurProjects';
import Contact from './pages/Contact';
import { PrivacyPolicy, TermsAndConditions, CookiePolicy, Careers } from './pages/FooterPages';
import { services } from './data/services.js';

const pages = { Home, Services, ServiceInquiry, Trading, Academy, About, OurProjects, Contact, PrivacyPolicy, TermsAndConditions, CookiePolicy, Careers };

export const routes = ['/', '/services', '/trading', '/academy', '/about', '/projects', '/contact', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/careers', ...services.map(service => '/services/' + service.slug)];

export function render(path) {
  return renderToString(<App pages={pages} RouterComponent={StaticRouter} routerProps={{ location: path }} />);
}
