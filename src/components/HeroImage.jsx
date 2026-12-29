import React from 'react';

// Keep the existing artwork and let the browser choose the smallest suitable
// CDN rendition. Only the active slide is mounted; the first visible hero is eager.
export default function HeroImage({ image, className = '' }) {
  const url = new URL(image);
  const maxWidth = Number(url.searchParams.get('w')) || 1600;
  const widths = [...new Set([480, 768, 1024, 1280, maxWidth].filter(w => w <= maxWidth))].sort((a,b) => a-b);
  function rendition(width) {
    const variant = new URL(url);
    variant.searchParams.set('w', String(width));
    variant.searchParams.set('q', '70');
    return variant.toString();
  }
  return <img alt="" aria-hidden="true" src={rendition(Math.min(768,maxWidth))}
    srcSet={widths.map(width => rendition(width)+' '+width+'w').join(', ')}
    sizes="100vw" loading="eager" fetchpriority="high" decoding="async"
    className={className+' h-full w-full object-cover object-center'} />;
}
