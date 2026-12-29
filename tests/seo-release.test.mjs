import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { SITE_ORIGIN, SEO_ROUTES, DRAFT_ROUTES, getMetadata, buildRobots, buildSitemap, escapeHtml } from '../src/seo.mjs';

const production=process.env.VERCEL_ENV==='production';
const dist=resolve('dist');
const routeSet=new Set(SEO_ROUTES);
function decode(s){return s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'");}
function htmlPath(route){return resolve(dist,'.'+route,'index.html');}

test('SEO metadata matches all 18 routes and stays unique',()=>{
  assert.equal(SEO_ROUTES.length,18);
  const metas=SEO_ROUTES.map(route=>getMetadata(route,true));
  assert.equal(new Set(metas.map(m=>m.title)).size,18);
  assert.equal(new Set(metas.map(m=>m.description)).size,18);
  assert.equal(new Set(metas.map(m=>m.canonical)).size,18);
  assert.equal(metas.filter(m=>m.robots==='index, follow').length,15);
  for(const route of SEO_ROUTES){
    const preview=getMetadata(route,false);
    assert.equal(preview.robots,'noindex, follow');
    assert.equal(preview.canonical,SITE_ORIGIN+route);
    assert.equal(getMetadata(route,true).robots,DRAFT_ROUTES.includes(route)?'noindex, follow':'index, follow');
  }
  assert.equal(getMetadata('/missing',true).canonical,null);
  assert.equal(getMetadata('/missing',true).robots,'noindex, follow');
});
test('built HTML has complete, unique metadata and crawlable content',async()=>{
  for(const route of SEO_ROUTES){
    const html=await readFile(htmlPath(route),'utf8');
    const m=getMetadata(route,production);
    assert.equal((html.match(/<title>/g)||[]).length,1,route+' title count');
    assert.ok(html.includes('<title>'+escapeHtml(m.title)+'</title>'),route+' title');
    assert.ok(html.includes('<meta name="description" content="'+escapeHtml(m.description)+'"'),route+' description');
    assert.ok(html.includes('<meta name="robots" content="'+m.robots+'"'),route+' robots');
    assert.equal((html.match(/rel="canonical"/g)||[]).length,1,route+' canonical count');
    assert.ok(html.includes('rel="canonical" href="'+m.canonical+'"'),route+' canonical');
    assert.ok(html.includes('property="og:title"')&&html.includes('name="twitter:title"'),route+' social');
    assert.ok(html.includes('<main')&&html.includes('<h1'),route+' content');
    const schema=html.match(/<script id="crypticx-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if(m.schema)assert.deepEqual(JSON.parse(schema?.[1]),m.schema,route+' schema');
    else assert.equal(schema,null,route+' unexpected schema');
  }
  await access(resolve(dist,'logo1.png'));
});
test('generated sitemap contains canonical eligible URLs and robots settings match target',async()=>{
  const sitemap=await readFile(resolve(dist,'sitemap.xml'),'utf8');
  const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(locations.length,15);
  assert.deepEqual(new Set(locations),new Set(SEO_ROUTES.filter(r=>!DRAFT_ROUTES.includes(r)).map(r=>SITE_ORIGIN+r)));
  const robots=await readFile(resolve(dist,'robots.txt'),'utf8');
  assert.equal(robots,buildRobots(production));
  assert.ok(buildRobots(true).includes('Sitemap: '+SITE_ORIGIN+'/sitemap.xml'));
  assert.ok(!buildRobots(false).includes('Sitemap:'));
});
test('all rendered internal navigation links resolve to prerendered pages or local fragments',async()=>{
  let checked=0;
  for(const route of SEO_ROUTES){
    const html=await readFile(htmlPath(route),'utf8');
    for(const a of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)){
      const href=decode(a[1]);
      if(href.startsWith('#')){assert.ok(html.includes('id="'+href.slice(1)+'"'),route+' '+href);checked++;continue;}
      const u=new URL(href,SITE_ORIGIN+route);
      if(u.origin!==SITE_ORIGIN)continue;
      const path=u.pathname.replace(/\/+$/,'')||'/';
      assert.ok(routeSet.has(path),route+' broken link '+href);await access(htmlPath(path));checked++;
    }
  }
  console.log('SEO_INTERNAL_LINKS',checked);
  assert.ok(checked>100);
});
test('previous blockchain route redirects and all secondary prerender routes are configured',async()=>{
  const config=JSON.parse(await readFile('vercel.json','utf8'));
  for(const route of SEO_ROUTES.filter(r=>r!=='/'))assert.ok(config.rewrites.some(r=>r.source===route&&r.destination===route+'/index.html'),route);
  assert.ok(config.redirects.some(r=>r.source==='/services/blockchain-web3-solutions'&&r.destination==='/services/blockchain-development'&&r.permanent===true));
});
