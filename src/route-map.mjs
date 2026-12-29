// Route-to-module mapping shared by browser initialization and prerendering.
export const pageModules = {
  Home: 'src/pages/Home.jsx', Services: 'src/pages/Services.jsx',
  ServiceInquiry: 'src/pages/ServiceInquiry.jsx', Trading: 'src/pages/Trading.jsx',
  Academy: 'src/pages/Academy.jsx', About: 'src/pages/About.jsx',
  OurProjects: 'src/pages/OurProjects.jsx', Contact: 'src/pages/Contact.jsx',
  PrivacyPolicy: 'src/pages/FooterPages.jsx', TermsAndConditions: 'src/pages/FooterPages.jsx',
  CookiePolicy: 'src/pages/FooterPages.jsx', Careers: 'src/pages/FooterPages.jsx'
};
const routes = {
  '/': 'Home', '/services': 'Services', '/trading': 'Trading', '/academy': 'Academy',
  '/about': 'About', '/projects': 'OurProjects', '/contact': 'Contact',
  '/privacy-policy': 'PrivacyPolicy', '/terms-and-conditions': 'TermsAndConditions',
  '/cookie-policy': 'CookiePolicy', '/careers': 'Careers'
};
export function getPageKey(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return routes[path.toLowerCase()] ?? (/^\/services\/[^/]+$/i.test(path) ? 'ServiceInquiry' : null);
}
