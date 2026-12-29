import { useEffect } from 'react'
import { type RouteSeoMeta } from '../data/seoSchema'

interface SeoHeadProps {
  meta: RouteSeoMeta
}

export const SeoHead: React.FC<SeoHeadProps> = ({ meta }) => {
  useEffect(() => {
    document.title = meta.title

    const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attrName, attrValue)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('meta[name="description"]', 'name', 'description', meta.description)
    setMeta('meta[name="robots"]', 'name', 'robots', meta.robots || 'index, follow')
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical)
    setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType || 'website')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = meta.canonical

    let ld = document.head.querySelector('script[data-sm-jsonld="true"]') as HTMLScriptElement | null
    if (!ld) {
      ld = document.createElement('script')
      ld.type = 'application/ld+json'
      ld.setAttribute('data-sm-jsonld', 'true')
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify(meta.jsonLd)
  }, [meta])

  return null
}
