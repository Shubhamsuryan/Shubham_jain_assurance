// Used only at build time by scripts/prerender.js.
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { covers } from './data/covers.js'
import { services } from './data/services.js'
import { renderedMeta } from './lib/usePageMeta.js'

export const routes = [
  '/',
  '/about',
  '/awards',
  '/contact',
  '/services',
  ...Object.keys(services).map((s) => `/services/${s}`),
  ...covers.map((c) => `/services/${c.slug}`),
]

export function render(url) {
  const html = renderToString(createElement(StaticRouter, { location: url }, createElement(App)))
  return { html, ...renderedMeta }
}
