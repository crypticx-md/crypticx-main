import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { services } from './data/services.js';

export const routes = ['/', '/services', '/trading', '/academy', '/about', '/projects', '/contact', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/careers', ...services.map(service => '/services/' + service.slug)];

export function render(path) {
  return renderToString(<App RouterComponent={StaticRouter} routerProps={{ location: path }} />);
}
