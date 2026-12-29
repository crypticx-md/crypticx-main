import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { render, routes } from '../dist-server/entry-server.mjs';

const template = await readFile('dist/index.html', 'utf8');
const marker = '<div id="app"></div>';
if (!template.includes(marker)) throw new Error('Missing app mount point');
for (const route of routes) {
  const markup = render(route);
  if (!markup.includes('<main') || !markup.includes('<h1')) throw new Error('Missing page content: ' + route);
  const pageTemplate = ['/', '/services', '/trading', '/about'].includes(route)
    ? template.replace('</head>', '<link rel="preconnect" href="https://images.unsplash.com" />\n  </head>')
    : template;
  const html = pageTemplate.replace(marker, () => '<div id="app">' + markup + '</div>');
  const target = resolve('dist', '.' + route, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log('Pre-rendered ' + route);
}
