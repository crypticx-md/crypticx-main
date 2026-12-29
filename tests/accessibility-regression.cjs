const { chromium } = require('playwright');
const { source: axe } = require('axe-core');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve('dist');
const routes = ['/','/services','/services/web-development','/services/ai-solutions','/services/mobile-applications','/services/blockchain-development','/services/cloud-integration','/services/ui-ux-design','/services/nfts-smart-contracts','/trading','/academy','/about','/projects','/contact','/privacy-policy','/cookie-policy','/terms-and-conditions','/careers'];
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2'};
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'];
(async () => {
  const server = http.createServer(async (req,res) => {
    const url = new URL(req.url,'http://localhost');
    let file = path.join(root,url.pathname);
    if (!path.extname(file)) file=path.join(file,'index.html');
    try {const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(bytes);}
    catch {res.writeHead(404);res.end('Not found');}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  let browser;
  const results=[];
  const keyboardErrors=[];
  try {
    browser=await chromium.launch({headless:true,args:['--no-sandbox']});
    const configs=[{width:390,height:844},{width:1440,height:900}].flatMap(viewport=>['light','dark'].map(colorScheme=>({viewport,colorScheme})));
    await Promise.all(configs.map(async ({viewport,colorScheme})=>{
      const context=await browser.newContext({viewport,colorScheme,reducedMotion:'reduce'});
      await context.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
      const page=await context.newPage();
      async function scan(route,state='default'){
        await page.addScriptTag({content:axe});
        const data=await page.evaluate(async tags=>{
          const report=await window.axe.run(document,{runOnly:{type:'tag',values:tags}});
          const concise=r=>({id:r.id,impact:r.impact,description:r.description,helpUrl:r.helpUrl,nodes:r.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html.slice(0,350)}))});
          return {violations:report.violations.map(concise),incomplete:report.incomplete.map(concise),passedRules:report.passes.length,heading:[...document.querySelectorAll('main h1')].map(e=>e.textContent),theme:document.documentElement.className};
        },tags);
        results.push({route,state,width:viewport.width,colorScheme,...data});
      }
      for(const route of routes){
        await page.goto(origin+route,{waitUntil:'domcontentloaded'});
        await page.locator('main h1').first().waitFor({state:'attached',timeout:10000}).catch(()=>{});
        await page.waitForTimeout(500);
        await scan(route);
      }
      if(viewport.width===390){
        try {
        await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(()=>document.activeElement.textContent.trim()),'Skip to main content');
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(()=>document.activeElement.id),'main-content');
        const toggle=page.getByRole('button',{name:'Toggle menu'});
        await toggle.focus();await page.keyboard.press('Enter');
        assert.equal(await toggle.getAttribute('aria-expanded'),'true');
        await page.waitForTimeout(400);
        await scan('/','menu-open');
        await page.keyboard.press('Escape');
        const menu=page.getByRole('button',{name:'Toggle menu'});
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.equal(await menu.evaluate(e=>document.activeElement===e),true);
        const slide=page.getByRole('button',{name:'Slide 2',exact:true});
        await slide.focus();await page.keyboard.press('Enter');
        assert.equal(await slide.getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator('main section').first().getByRole('link',{name:'Trading Solutions',exact:true}).count(),1);
        assert.equal(await page.locator('main section').first().getByRole('link',{name:'Explore Services',exact:true}).count(),0);
        console.log('KEYBOARD_MENU',JSON.stringify({colorScheme,skipLink:true,escape:true,focusReturned:true,slideSelection:true}));
        } catch (error) {keyboardErrors.push({colorScheme,error:String(error.message)});console.error('KEYBOARD_ERROR',colorScheme,error);}
      }
      await context.close();
    }));
    await fs.mkdir('qa-results',{recursive:true});
    await fs.writeFile('qa-results/accessibility-results.json',JSON.stringify(results,null,2));
    const groups={};
    for(const result of results) for(const violation of result.violations){
      const group=groups[violation.id]??={impact:violation.impact,scans:0,examples:[]};
      group.scans++;
      for(const node of violation.nodes) if(group.examples.length<8&&!group.examples.some(x=>JSON.stringify(x.target)===JSON.stringify(node.target)))group.examples.push({route:result.route,width:result.width,colorScheme:result.colorScheme,...node});
    }
    console.log('A11Y_SUMMARY',JSON.stringify({scans:results.length,keyboardErrors,headingIssues:results.filter(x=>x.heading.length!==1).map(x=>({route:x.route,heading:x.heading})),violations:groups,incompleteScans:results.filter(x=>x.incomplete.length).length,observedThemes:[...new Set(results.map(x=>x.theme))]}));
    if(keyboardErrors.length||Object.keys(groups).length||results.some(x=>x.heading.length!==1))process.exitCode=1;
  }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
