const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(process.cwd(), 'dist');
const paths=['/','/services','/services/web-development','/services/ai-solutions','/services/mobile-applications','/services/blockchain-development','/services/cloud-integration','/services/ui-ux-design','/services/nfts-smart-contracts','/trading','/academy','/about','/projects','/contact','/privacy-policy','/cookie-policy','/terms-and-conditions','/careers'];
const viewports=[{width:320,height:568},{width:375,height:667},{width:390,height:844},{width:430,height:932},{width:768,height:1024}];
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp'};
(async()=>{
  const server=http.createServer(async(req,res)=>{
    const u=new URL(req.url,'http://localhost');let file=path.join(root,u.pathname);
    if(!path.extname(file)) file=path.join(file,'index.html');
    try{ const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(bytes) }
    catch{res.writeHead(404);res.end('Not found')}
  });await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
  let browser;
  try { browser=await chromium.launch({headless:true,args:['--no-sandbox']}); } catch (error) { server.close(); throw error; }
  let all=[];
  try{
    await Promise.all(viewports.map(async viewport=>{
      const context=await browser.newContext({viewport,deviceScaleFactor:1,isMobile:viewport.width<768,hasTouch:true});
      await context.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
      const page=await context.newPage();let errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
      for(const route of paths){
        errors=[];await page.goto(origin+route,{waitUntil:'domcontentloaded'});await page.waitForTimeout(800);
        const metrics=await page.evaluate(()=>{
          const root=document.documentElement;
          const header=document.querySelector('header');
          const menu=header.querySelector('button[aria-label="Toggle menu"]');
          const main=document.querySelector('main');
          const rect=e=>e.getBoundingClientRect();
          const visible=e=>Boolean(e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none');
          const controls=[...document.querySelectorAll('header a,header button, main input:not([type=hidden]):not([type=file]), main textarea, main button, footer input:not([type=hidden]):not([name="_honey"]), footer button, footer a')].filter(e=>visible(e)&&rect(e).width>0&&rect(e).height>0);
          const clipped=controls.filter(e=>rect(e).left<-1||rect(e).right>innerWidth+1).map(e=>({label:(e.getAttribute('aria-label')||e.innerText||e.name||e.tagName).slice(0,40),left:Math.round(rect(e).left),right:Math.round(rect(e).right)}));
          const navbar=header.querySelector('nav');
          return {width:innerWidth,scrollWidth:root.scrollWidth,mainText:main.innerText.trim().length,h1:[...main.querySelectorAll('h1')].map(e=>e.textContent).slice(0,2),menu:visible(menu),navScroll:navbar.scrollWidth,navWidth:navbar.clientWidth,clipped};
        });
        all.push({viewport:viewport.width,route,errors:[...errors],...metrics});
      }
      if(viewport.width===390){
        const initialScripts=[];const track=req=>{if(req.resourceType()==='script')initialScripts.push(req.url());};
        page.on('request',track);
        await page.goto(origin+'/',{waitUntil:'networkidle'});
        assert.ok(!initialScripts.some(url=>/\/Trading-[^/]+\.js/.test(url)),'Trading bundle must not load on the homepage');
        await page.getByRole('button',{name:'Toggle menu'}).click();
        await page.locator('header').getByRole('link',{name:'Trading',exact:true}).click();
        await page.waitForURL(origin+'/trading');
        await page.getByRole('heading',{name:'Professional Trading Solutions'}).waitFor();
        assert.ok(initialScripts.some(url=>/\/Trading-[^/]+\.js/.test(url)),'Trading module loads on navigation');
        console.log('ROUTE_LOADING',JSON.stringify({initialTrading:false,navigationTrading:true}));
        page.off('request',track);
        await page.goto(origin+'/',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Toggle menu'}).click();await page.waitForTimeout(350);
        assert.equal(await page.getByRole('button',{name:'Toggle menu'}).getAttribute('aria-expanded'),'true');
        await page.locator('header').getByRole('link',{name:'Services',exact:true}).click();
        await page.waitForURL(origin+'/services');await page.waitForTimeout(350);
        assert.equal(await page.getByRole('button',{name:'Toggle menu'}).getAttribute('aria-expanded'),'false');
        let checked=[];
        const links=await page.locator('main a[href^="/services/"]').evaluateAll(es=>[...new Set(es.map(e=>e.getAttribute('href')))]);
        for(const link of links){
          await page.locator('main a[href="'+link+'"]').first().click();await page.waitForURL(origin+link);
          await page.getByRole('heading',{name:'Tell us about your project'}).waitFor();
          checked.push({link,submit:await page.getByRole('button',{name:'Submit inquiry'}).isVisible()});
          await page.getByRole('link',{name:'Back to services'}).click();await page.waitForURL(origin+'/services');
        }
        assert.equal(checked.length,7);assert.ok(checked.every(item=>item.submit));
        await page.locator('footer').getByRole('link',{name:'Contact',exact:true}).click();await page.waitForURL(origin+'/contact');
        await page.getByRole('button',{name:'Send project request'}).click();
        const validation=await page.evaluate(()=>({active:document.activeElement?.name,contactValid:document.querySelector('main form').checkValidity(),attachmentRequired:document.querySelector('main input[type=file]').required,newsletterConsentRequired:document.querySelector('footer input[name=marketing_consent]').required}));
        assert.equal(validation.active,'name');assert.equal(validation.contactValid,false);assert.equal(validation.attachmentRequired,false);assert.equal(validation.newsletterConsentRequired,true);
        await fs.mkdir('qa-results',{recursive:true}); await page.screenshot({path:'qa-results/contact-mobile.png',fullPage:true});
        console.log('INTERACTION',JSON.stringify({menu:'opened, navigated, closed',checked,validation}));
      }
      await context.close();
    }));
    await fs.mkdir('qa-results',{recursive:true}); await fs.writeFile('qa-results/mobile-results.json',JSON.stringify(all,null,2));
    const issues=all.filter(x=>x.scrollWidth>x.width||x.navScroll>x.navWidth+1||x.clipped.length||x.errors.length||!x.mainText||x.menu!==(x.viewport<768));
    console.log('SUMMARY',JSON.stringify({pages:paths.length,viewports:viewports.map(x=>x.width),checks:all.length,issues:issues.map(x=>({viewport:x.viewport,route:x.route,scrollWidth:x.scrollWidth,width:x.width,navScroll:x.navScroll,navWidth:x.navWidth,clipped:x.clipped,errors:x.errors,menu:x.menu,mainText:x.mainText}))}));
    if(issues.length) process.exitCode=1;
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
