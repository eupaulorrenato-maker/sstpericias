import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js')

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const { render, getPrerenderRoutes } = await import(pathToFileURL(ssrEntryPath).href)

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function buildHeadTags(meta) {
  const ogImage = 'https://souzamacedosst.com.br/og-souza-macedo.jpg'
  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(meta.robots || 'index, follow')}" />`,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:type" content="${escapeAttr(meta.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="Souza &amp; Macedo | Engenharia e Psicologia" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<script type="application/ld+json" data-sm-jsonld="true">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join('\n    ')
}

const routes = getPrerenderRoutes()
for (const route of routes) {
  const { html, meta } = render(route)
  const pageHtml = template
    .replace('<!--SEO_HEAD-->', buildHeadTags(meta))
    .replace('<!--APP_HTML-->', html)

  const outPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\//, ''), 'index.html')

  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, pageHtml, 'utf-8')
  console.log(`Prerendered: ${route} -> ${path.relative(rootDir, outPath)} (${(pageHtml.length / 1024).toFixed(1)} KB)`)
}

// Generate static 404.html with noindex, follow to prevent Soft 404s
const notFound = render('/404')
const notFoundHtml = template
  .replace('<!--SEO_HEAD-->', buildHeadTags(notFound.meta))
  .replace('<!--APP_HTML-->', notFound.html)
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8')
console.log(`Prerendered: /404 -> dist/404.html (${(notFoundHtml.length / 1024).toFixed(1)} KB)`)
