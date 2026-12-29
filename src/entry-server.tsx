import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './AppRoutes'
import { getSeoForPathname } from './data/seoSchema'
import { ARTICLES } from './data/siteData'

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/sobre',
    '/solucoes',
    '/solucoes/engenharia-sst',
    '/solucoes/pericias-trabalhistas',
    '/solucoes/avaliacoes-psicologicas',
    '/artigos',
    '/faq',
    '/contato',
    '/privacidade',
    ...ARTICLES.map((a) => `/artigos/${a.slug}`),
  ]
}

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
  const meta = getSeoForPathname(url)
  return { html, meta }
}
