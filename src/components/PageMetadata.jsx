import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMetadata, jsonLd } from '../seo.mjs';

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(()=>{
    const production=document.querySelector('meta[name="crypticx-build-environment"]')?.content==='production';
    const m=getMetadata(pathname,production);
    document.title=m.title;
    function meta(attr,key,content) {
      let el=document.querySelector('meta['+attr+'="'+key+'"]');
      if(!content){el?.remove();return;}
      if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el);}
      el.content=content;
    }
    meta('name','description',m.description);meta('name','robots',m.robots);
    meta('property','og:title',m.title);meta('property','og:description',m.description);meta('property','og:url',m.canonical);
    meta('property','og:image',m.image);meta('name','twitter:title',m.title);meta('name','twitter:description',m.description);meta('name','twitter:image',m.image);
    let canonical=document.querySelector('link[rel="canonical"]');
    if(m.canonical){if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href=m.canonical;}
    else canonical?.remove();
    let schema=document.getElementById('crypticx-structured-data');
    if(m.schema){if(!schema){schema=document.createElement('script');schema.id='crypticx-structured-data';schema.type='application/ld+json';document.head.append(schema);}schema.textContent=jsonLd(m.schema);}
    else schema?.remove();
  },[pathname]);
  return null;
}
