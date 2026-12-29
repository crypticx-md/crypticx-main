export const SITE_ORIGIN = 'https://www.crypticx.io';
export const SITE_NAME = 'CrypticX';
export const DRAFT_ROUTES = Object.freeze(['/privacy-policy','/terms-and-conditions','/cookie-policy']);
const entries = {
  "/": [
    "Software, AI & Digital Ventures | CrypticX",
    "CrypticX Technologies Ltd is a venture studio building software, AI products, digital platforms, trading technology and educational initiatives."
  ],
  "/services": [
    "Software Development & Technology Services | CrypticX",
    "Explore web development, AI solutions, mobile applications, cloud integration, UI/UX design, blockchain and smart contract services."
  ],
  "/trading": [
    "Trading Technology & Market Analysis | CrypticX",
    "Explore CrypticX trading technology, market analysis, risk management resources and trading-related services. Learn about available offerings."
  ],
  "/academy": [
    "Technology & Trading Education | CrypticX Academy",
    "Explore the CrypticX Academy vision for programming, trading education and career-focused learning. Contact the team for information."
  ],
  "/about": [
    "About CrypticX Technologies Ltd",
    "Learn about CrypticX Technologies Ltd, its mission, team and vision for technology, digital products, trading and education."
  ],
  "/projects": [
    "Original Products & Ventures | CrypticX",
    "Explore CrypticX Originals, including TradeMind AI, WorkXora, AI assignment management and the Conqueror ecosystem."
  ],
  "/contact": [
    "Contact CrypticX | Discuss Your Project",
    "Contact CrypticX Technologies Ltd about software development, AI solutions, digital projects, trading technology and partnerships."
  ],
  "/privacy-policy": [
    "Privacy Policy | CrypticX",
    "Learn how information submitted through the CrypticX corporate website is handled. Draft pending owner approval."
  ],
  "/terms-and-conditions": [
    "Terms & Conditions | CrypticX",
    "Review the proposed website terms for CrypticX Technologies Ltd. Draft pending owner approval."
  ],
  "/cookie-policy": [
    "Cookie & Website Storage Policy | CrypticX",
    "Learn about website storage, theme preferences and third-party technologies on CrypticX. Draft pending owner approval."
  ],
  "/careers": [
    "Careers & Opportunities | CrypticX",
    "Explore potential career and collaboration opportunities with CrypticX Technologies Ltd. Contact the team for general inquiries."
  ],
  "/services/web-development": [
    "Web Development Services | CrypticX",
    "Discuss a responsive website, e-commerce project or content management system with CrypticX. Request web development services."
  ],
  "/services/ai-solutions": [
    "AI Solutions & Machine Learning | CrypticX",
    "Explore machine learning, natural language processing and computer vision services for your project. Discuss AI solutions with CrypticX."
  ],
  "/services/mobile-applications": [
    "Mobile App Development | CrypticX",
    "Discuss native iOS, Android or cross-platform mobile application development with CrypticX. Request a project consultation."
  ],
  "/services/blockchain-development": [
    "Blockchain Development Services | CrypticX",
    "Explore blockchain development, decentralised applications, smart contracts and token development services. Discuss your project with CrypticX."
  ],
  "/services/cloud-integration": [
    "Cloud Integration Services | CrypticX",
    "Discuss cloud integration for AWS, Azure or Google Cloud with CrypticX. Explore solutions for scalability and reliability."
  ],
  "/services/ui-ux-design": [
    "UI/UX Design Services | CrypticX",
    "Discuss user research, wireframing, prototyping and interface design with CrypticX. Request a UI/UX design project."
  ],
  "/services/nfts-smart-contracts": [
    "NFT & Smart Contract Development | CrypticX",
    "Explore NFT development, smart contract development and blockchain integration services with CrypticX. Discuss your project requirements."
  ]
};
const services = {
  "/services/web-development": "Web Development",
  "/services/ai-solutions": "AI Solutions",
  "/services/mobile-applications": "Mobile Applications",
  "/services/blockchain-development": "Blockchain Development",
  "/services/cloud-integration": "Cloud Integration",
  "/services/ui-ux-design": "UI/UX Design",
  "/services/nfts-smart-contracts": "NFTs & Smart Contracts"
};
export const SEO_ROUTES = Object.freeze(Object.keys(entries));
export function normalizePath(path) { return path.toLowerCase().replace(/\/+$/, '') || '/'; }
export function getMetadata(path, production = false) {
  path=normalizePath(path);
  const known=Object.hasOwn(entries,path);
  const [title,description]=known?entries[path]:['Page not found | CrypticX','This page is not available.'];
  const canonical=known?SITE_ORIGIN+path:null;
  const robots=production&&known&&!DRAFT_ROUTES.includes(path)?'index, follow':'noindex, follow';
  let schema=null;
  if(path==='/') schema={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':SITE_ORIGIN+'/#organization',name:'CrypticX',legalName:'CrypticX Technologies Ltd',url:SITE_ORIGIN+'/',logo:SITE_ORIGIN+'/logo1.png',email:'info@crypticx.io'},
    {'@type':'WebSite','@id':SITE_ORIGIN+'/#website',name:'CrypticX',url:SITE_ORIGIN+'/',publisher:{'@id':SITE_ORIGIN+'/#organization'}}
  ]};
  else if(Object.hasOwn(services,path)) schema={'@context':'https://schema.org','@type':'Service',name:services[path],serviceType:services[path],description,url:canonical,provider:{'@type':'Organization','@id':SITE_ORIGIN+'/#organization',name:'CrypticX Technologies Ltd',url:SITE_ORIGIN+'/'}};
  return {title,description,canonical,robots,schema,image:SITE_ORIGIN+'/logo1.png'};
}
export function escapeHtml(value) { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function jsonLd(schema) { return JSON.stringify(schema).replace(/</g,'\\u003c'); }
export function buildHead(path,production) {
  const m=getMetadata(path,production);
  const e=escapeHtml;
  const tags=[
    '<title>'+e(m.title)+'</title>',
    '<meta name="description" content="'+e(m.description)+'" />',
    '<meta name="robots" content="'+e(m.robots)+'" />',
    '<meta name="crypticx-build-environment" content="'+(production?'production':'preview')+'" />',
    ...(m.canonical?['<link rel="canonical" href="'+e(m.canonical)+'" />']:[]),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="CrypticX" />',
    '<meta property="og:title" content="'+e(m.title)+'" />',
    '<meta property="og:description" content="'+e(m.description)+'" />',
    ...(m.canonical?['<meta property="og:url" content="'+e(m.canonical)+'" />']:[]),
    '<meta property="og:image" content="'+e(m.image)+'" />',
    '<meta name="twitter:card" content="summary" />',
    '<meta name="twitter:title" content="'+e(m.title)+'" />',
    '<meta name="twitter:description" content="'+e(m.description)+'" />',
    '<meta name="twitter:image" content="'+e(m.image)+'" />',
    ...(m.schema?['<script id="crypticx-structured-data" type="application/ld+json">'+jsonLd(m.schema)+'</script>']:[])
  ];
  return tags.join('\n    ');
}
export function buildSitemap(routes) {
  const urls=routes.filter(path=>getMetadata(path,true).robots==='index, follow').map(path=>'<url><loc>'+escapeHtml(SITE_ORIGIN+path)+'</loc></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  '+urls.join('\n  ')+'\n</urlset>\n';
}
export function buildRobots(production) {
  // Permit crawlers to read the noindex directive on accessible preview/draft pages.
  return 'User-agent: *\nDisallow:\n'+(production?'Sitemap: '+SITE_ORIGIN+'/sitemap.xml\n':'# Preview HTML is marked noindex.\n');
}
