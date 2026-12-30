// Runs after `vite build`. Writes a finished HTML file for every page, so
// visitors see content before any JavaScript has loaded and search engines can
// read it. Also writes 404.html and sitemap.xml.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, routes } from '../node_modules/.prerender/entry-server.js'

const SITE = 'https://jainassure.com'
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const cssFile = readdirSync('dist/assets').find((f) => /^index-.*\.css$/.test(f))
const css = readFileSync(`dist/assets/${cssFile}`, 'utf8')

// The stylesheet is small, so it goes in the page and saves a round trip.
const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet"[^>]*>/,
  () => `<style>${css}</style>`,
)
if (!template.includes('<style>')) throw new Error('Stylesheet link not found in dist/index.html')

function page(url, { indexable = true } = {}) {
  const { html, title, description } = render(url)
  if (!html.includes('<h1')) throw new Error(`${url} rendered without a heading`)
  let out = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${escape(title)}</title>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (description) {
    out = out.replace(/(<meta\s+name="description"\s+content=")[^"]*/, (_, start) => start + escape(description))
  }
  if (url !== '/') {
    out = out
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + escape(title))
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*/, (m, start) => (description ? start + escape(description) : m))
      .replace(/(<meta property="og:url" content=")[^"]*/, (_, start) => start + SITE + url)
  }
  return out.replace(
    '</head>',
    () => (indexable ? `<link rel="canonical" href="${SITE}${url}" />` : '<meta name="robots" content="noindex" />') + '\n  </head>',
  )
}

for (const url of routes) {
  const file = url === '/' ? 'dist/index.html' : `dist${url}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(url))
}
writeFileSync('dist/404.html', page('/404', { indexable: false }))
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
console.log(`Prerendered ${routes.length} pages and 404.html`)
