import lighthouse, { desktopConfig } from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { createServer } from 'node:http';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, join } from 'node:path';
import { gzipSync } from 'node:zlib';

const root=resolve('dist');
const routes=['/','/services','/contact'];
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.ico':'image/x-icon'};
const assetFiles=await readdir(join(root,'assets'));
const assets=await Promise.all(assetFiles.filter(name=>/\.(js|css)$/.test(name)).map(async name=>{
  const data=await readFile(join(root,'assets',name)); return {name,bytes:data.length,gzipBytes:gzipSync(data).length};
}));
const server=createServer(async(req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=resolve(root,'.'+pathname+(extname(pathname)?'':pathname.endsWith('/')?'index.html':'/index.html'));
  if(!file.startsWith(root+'/')){res.writeHead(403);res.end();return;}
  try{
    let data=await readFile(file); const type=mime[extname(file)]||'application/octet-stream';
    const headers={'Content-Type':type,'Cache-Control':pathname.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache','Vary':'Accept-Encoding'};
    if(/gzip/.test(req.headers['accept-encoding']||'')&&/text|javascript|svg/.test(type)){data=gzipSync(data);headers['Content-Encoding']='gzip';}
    res.writeHead(200,headers);res.end(data);
  }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const results=[];
await mkdir('qa-results/lighthouse',{recursive:true});
try{
  for(const mode of ['mobile','desktop']){
    for(const route of routes){
      const chrome=await chromeLauncher.launch({chromePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',chromeFlags:['--headless=new','--no-sandbox','--disable-dev-shm-usage'],logLevel:'silent'});
      try{
        const runner=await lighthouse(origin+route,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance']},mode==='desktop'?desktopConfig:undefined);
        const lhr=runner.lhr;
        if(lhr.runtimeError)throw Error(lhr.runtimeError.message);
        const n=id=>lhr.audits[id]?.numericValue??null;
        const requestItems=lhr.audits['network-requests']?.details?.items||[];
        const scripts=requestItems.filter(x=>x.resourceType==='Script'&&x.url.startsWith(origin)).map(x=>({file:new URL(x.url).pathname,transferBytes:x.transferSize??0}));
        const row={route,mode,scripts,initialJsTransferBytes:scripts.reduce((sum,x)=>sum+x.transferBytes,0),score:Math.round(lhr.categories.performance.score*100),fcpMs:n('first-contentful-paint'),lcpMs:n('largest-contentful-paint'),tbtMs:n('total-blocking-time'),cls:n('cumulative-layout-shift'),speedIndexMs:n('speed-index'),transferBytes:n('total-byte-weight'),warnings:lhr.runWarnings,failedRequests:(lhr.audits['network-requests']?.details?.items||[]).filter(x=>x.failed||x.statusCode>=400).map(x=>({url:x.url,status:x.statusCode,failed:x.failed}))};
        results.push(row);console.log('PERF_PAGE',JSON.stringify(row));
        await writeFile('qa-results/lighthouse/'+mode+'-'+(route==='/'?'home':route.slice(1))+'.json',runner.report);
      }finally{await chrome.kill();}
    }
  }
  console.log('PERF_SUMMARY',JSON.stringify({assets,results}));
  await writeFile('qa-results/performance-summary.json',JSON.stringify({assets,results},null,2));
}finally{server.close();}
