import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { getPageKey, pageModules } from '../src/route-map.mjs';
import { render, routes } from '../dist-server/entry-server.mjs';

import { SEO_ROUTES, buildHead, buildSitemap, buildRobots } from '../src/seo.mjs';

const production = process.env.VERCEL_ENV === 'production';
if (routes.length !== SEO_ROUTES.length || routes.some(route => !SEO_ROUTES.includes(route))) throw new Error('SEO metadata does not match prerendered routes');
const template = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json','utf8'));
function preloads(route, html) {
  const visited = new Set(), files = new Set();
  function visit(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error('Missing client chunk: '+key);
    for(const dependency of chunk.imports ?? []) visit(dependency);
    if(chunk.file.endsWith('.js')) files.add(chunk.file);
  }
  visit(pageModules[getPageKey(route)]);
  return [...files].filter(file=>!html.includes('href="/'+file+'"')&&!html.includes('src="/'+file+'"')).map(file=>'<link rel="modulepreload" crossorigin href="/'+file+'" />').join('\n    ');
}
const marker = '<div id="app"></div>';
if (!template.includes(marker)) throw new Error('Missing app mount point');
for (const route of routes) {
  const markup = render(route);
  if (!markup.includes('<main') || !markup.includes('<h1')) throw new Error('Missing page content: ' + route);
  const pageTemplate = ['/', '/services', '/trading', '/about'].includes(route)
    ? template.replace('</head>', '<link rel="preconnect" href="https://images.unsplash.com" />\n  </head>')
    : template;
  const withPreloads = pageTemplate.replace('</head>', preloads(route,pageTemplate) + '\n  </head>');
  const withMetadata = withPreloads.replace('<title>CrypticX</title>', () => buildHead(route,production));
  const html = withMetadata.replace(marker, () => '<div id="app">' + markup + '</div>');
  const target = resolve('dist', '.' + route, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log('Pre-rendered ' + route);
}

await writeFile(resolve('dist','sitemap.xml'), buildSitemap(routes));
await writeFile(resolve('dist','robots.txt'), buildRobots(production));
console.log('SEO output:', production ? 'production' : 'preview', routes.length+' pages');
