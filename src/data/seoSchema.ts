import {
  ARTICLES,
  BRAND,
  FAQ_ITEMS,
  LAST_UPDATED_ISO,
  SITE_URL,
  SOLUTIONS_BENTO,
  TEAM_MEMBERS,
  type Article,
} from './siteData'
import { FULL_FAQ_ITEMS } from './pagesData'

const ORG_ID = `${SITE_URL}/#organization`
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`
const WEBSITE_ID = `${SITE_URL}/#website`

function buildBaseEntities() {
  const personNodes = TEAM_MEMBERS.map((member) => ({
    '@type': 'Person',
    '@id': `${SITE_URL}/#${member.id}`,
    name: member.name,
    jobTitle: member.role,
    description: member.summary,
    identifier: member.registry,
    knowsAbout: member.knowsAbout,
    worksFor: { '@id': ORG_ID },
  }))

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Serviços de Engenharia de Segurança do Trabalho, Perícias e Psicologia',
    itemListElement: SOLUTIONS_BENTO.map((sol) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: sol.title,
        description: sol.description,
        url: `${SITE_URL}${sol.route}`,
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Feira de Santana e Região, Bahia, Brasil',
        },
        provider: { '@id': ORG_ID },
      },
    })),
  }

  return [
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': LOCAL_BUSINESS_ID,
      name: BRAND.fullName,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-souza-macedo.jpg`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.svg`,
        width: 64,
        height: 64,
      },
      description:
        'Consultoria técnica em Segurança e Saúde no Trabalho (SST), suporte técnico jurídico em perícias trabalhistas e avaliações psicológicas em Feira de Santana e região (BA).',
      telephone: BRAND.whatsappPrimary.e164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BRAND.streetAddress,
        addressLocality: BRAND.city,
        addressRegion: BRAND.state,
        addressCountry: 'BR',
      },
      areaServed: [
        { '@type': 'City', name: 'Feira de Santana' },
        { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Feira de Santana, Bahia' },
      ],
      sameAs: [BRAND.instagramUrl],
      knowsAbout: [
        'Segurança e Saúde no Trabalho (SST)',
        'Engenharia de Segurança do Trabalho',
        'PGR, PCMSO e LTCAT',
        'Laudos de Insalubridade e Periculosidade',
        'Assistência Técnica em Perícias Trabalhistas',
        'Adequação às Normas Regulamentadoras e eSocial',
        'Avaliações Psicossociais Ocupacionais (NR-01, NR-10, NR-33 e NR-35)',
        'Avaliações Psicológicas Clínicas',
        'Avaliação Psicológica para Porte de Arma de Fogo',
      ],
      hasOfferCatalog: offerCatalog,
      parentOrganization: { '@id': ORG_ID },
    },
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: BRAND.fullName,
      alternateName: BRAND.shortName,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.svg`,
        width: 64,
        height: 64,
      },
      description:
        'Engenharia de Segurança do Trabalho e Psicologia para empresas, advogados e atendimentos individuais em Feira de Santana e região.',
      founder: personNodes.map((p) => ({ '@id': p['@id'] })),
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: BRAND.whatsappPrimary.e164,
          contactType: 'customer service',
          areaServed: 'BR-BA',
          availableLanguage: ['Portuguese'],
        },
        {
          '@type': 'ContactPoint',
          telephone: BRAND.whatsappSecondary.e164,
          contactType: 'customer service',
          areaServed: 'BR-BA',
          availableLanguage: ['Portuguese'],
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: BRAND.streetAddress,
        addressLocality: BRAND.city,
        addressRegion: BRAND.state,
        addressCountry: 'BR',
      },
      sameAs: [BRAND.instagramUrl],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: BRAND.fullName,
      url: `${SITE_URL}/`,
      inLanguage: 'pt-BR',
      publisher: { '@id': ORG_ID },
    },
    ...personNodes,
  ]
}

export interface RouteSeoMeta {
  title: string
  description: string
  canonical: string
  robots?: string
  ogType?: 'website' | 'article'
  jsonLd: Record<string, unknown>
}

function buildBreadcrumb(items: { name: string; path: string }[], canonical: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function getHomeSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/`
  const title = 'SST, Perícias e Psicologia em Feira de Santana | Souza & Macedo'
  const description =
    'Engenharia de Segurança do Trabalho (PGR, PCMSO, LTCAT, laudos), suporte em perícias trabalhistas e avaliações psicológicas em Feira de Santana e região.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': LOCAL_BUSINESS_ID },
          dateModified: LAST_UPDATED_ISO,
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.sm-answer-block', 'h2'],
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: FAQ_ITEMS.slice(0, 4).map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    },
  }
}

export function getSolutionsHubSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/solucoes`
  const title = 'Soluções em SST, Perícias e Psicologia | Souza & Macedo'
  const description =
    'Conheça todas as soluções técnicas da Souza & Macedo em Feira de Santana e região: Engenharia de SST, suporte jurídico pericial e avaliações psicológicas.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'CollectionPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          dateModified: LAST_UPDATED_ISO,
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Soluções', path: '/solucoes' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getSstPageSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/solucoes/engenharia-sst`
  const title = 'Engenharia de SST em Feira de Santana: PGR, PCMSO e LTCAT | Souza & Macedo'
  const description =
    'Elaboração de PGR, PCMSO, LTCAT, laudos de insalubridade e periculosidade, adequação às NRs, eSocial e SIPAT em Feira de Santana com CREA 75047.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: 'Engenharia de Segurança e Saúde no Trabalho (SST)',
          serviceType: 'Consultoria e Laudos de Segurança do Trabalho',
          description,
          url: canonical,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'AdministrativeArea', name: 'Feira de Santana e Região, Bahia' },
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Soluções', path: '/solucoes' },
            { name: 'Engenharia e SST', path: '/solucoes/engenharia-sst' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getPericiasPageSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/solucoes/pericias-trabalhistas`
  const title = 'Perícias Trabalhistas em Feira de Santana: Assistência Técnica | Souza & Macedo'
  const description =
    'Suporte técnico jurídico para advogados e empresas em Feira de Santana e região: quesitos estratégicos, acompanhamento in loco e impugnação de laudos.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: 'Suporte Técnico Jurídico e Perícias Trabalhistas',
          serviceType: 'Assistência Técnica em Perícia Trabalhista',
          description,
          url: canonical,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'AdministrativeArea', name: 'Feira de Santana e Região, Bahia' },
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Soluções', path: '/solucoes' },
            { name: 'Perícias trabalhistas', path: '/solucoes/pericias-trabalhistas' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getPsychologyPageSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/solucoes/avaliacoes-psicologicas`
  const title = 'Avaliações Psicológicas em Feira de Santana: NR-01 a NR-35 e Porte de Arma | Souza & Macedo'
  const description =
    'Avaliações psicossociais ocupacionais (NR-01, NR-10, NR-33 e NR-35), avaliações clínicas e porte de arma de fogo em Feira de Santana com CRP 03/7301.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: 'Avaliações Psicológicas Ocupacionais, Clínicas e Porte de Arma de Fogo',
          serviceType: 'Avaliação Psicológica',
          description,
          url: canonical,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'AdministrativeArea', name: 'Feira de Santana e Região, Bahia' },
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Soluções', path: '/solucoes' },
            { name: 'Avaliações psicológicas', path: '/solucoes/avaliacoes-psicologicas' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getAboutSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/sobre`
  const title = 'Sobre a Souza & Macedo | Engenharia e Psicologia em Feira de Santana'
  const description =
    'Conheça Wilden Matos Macedo (CREA 75047) e Tayla Souza Macedo (CRP 03/7301). Mais de 10 anos unindo Engenharia de Segurança do Trabalho e Psicologia.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'AboutPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': ORG_ID },
          dateModified: LAST_UPDATED_ISO,
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Sobre', path: '/sobre' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getFaqPageSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/faq`
  const title = 'Perguntas Frequentes sobre SST, Perícias e Psicologia | Souza & Macedo'
  const description =
    'Tire dúvidas sobre PGR, PCMSO, LTCAT, assistência técnica em perícias trabalhistas e avaliações psicológicas em Feira de Santana e região.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          mainEntity: FULL_FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Perguntas frequentes', path: '/faq' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getContactSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/contato`
  const title = 'Contato e Orçamento em Feira de Santana | Souza & Macedo'
  const description =
    'Solicite proposta de SST, suporte pericial ou agende avaliação psicológica em Feira de Santana e região pelo WhatsApp (75) 99188-1666.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'ContactPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': LOCAL_BUSINESS_ID },
          dateModified: LAST_UPDATED_ISO,
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Contato', path: '/contato' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getBlogSeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/artigos`
  const title = 'Artigos de SST, NRs e Perícias | Souza & Macedo'
  const description =
    'Artigos técnicos sobre NR-01, NR-15, PGR, PCMSO, LTCAT, perícias trabalhistas e avaliações psicossociais para empresas e advogados em Feira de Santana.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'CollectionPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          dateModified: LAST_UPDATED_ISO,
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Artigos técnicos', path: '/artigos' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getArticleSeo(article: Article): RouteSeoMeta {
  const canonical = `${SITE_URL}/artigos/${article.slug}`

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    canonical,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'Article',
          '@id': `${canonical}#article`,
          headline: article.title,
          description: article.metaDescription,
          url: canonical,
          inLanguage: 'pt-BR',
          isAccessibleForFree: true,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          image: `${SITE_URL}/og-souza-macedo.jpg`,
          author: { '@id': `${SITE_URL}/#${article.authorId}` },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.sm-answer-block', 'h2'],
          },
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Artigos técnicos', path: '/artigos' },
            { name: article.title, path: `/artigos/${article.slug}` },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getPrivacySeo(): RouteSeoMeta {
  const canonical = `${SITE_URL}/privacidade`
  const title = 'Política de privacidade (LGPD) | Souza & Macedo'
  const description =
    'Entenda como a Souza & Macedo trata informações enviadas pelos canais de contato e WhatsApp em conformidade com a LGPD.'

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildBaseEntities(),
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': WEBSITE_ID },
          dateModified: LAST_UPDATED_ISO,
        },
        buildBreadcrumb(
          [
            { name: 'Início', path: '/' },
            { name: 'Política de privacidade', path: '/privacidade' },
          ],
          canonical,
        ),
      ],
    },
  }
}

export function getSeoForPathname(pathname: string): RouteSeoMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return getHomeSeo()
  if (clean === '/solucoes') return getSolutionsHubSeo()
  if (clean === '/solucoes/engenharia-sst') return getSstPageSeo()
  if (clean === '/solucoes/pericias-trabalhistas') return getPericiasPageSeo()
  if (clean === '/solucoes/avaliacoes-psicologicas') return getPsychologyPageSeo()
  if (clean === '/sobre') return getAboutSeo()
  if (clean === '/faq') return getFaqPageSeo()
  if (clean === '/contato') return getContactSeo()
  if (clean === '/artigos') return getBlogSeo()
  if (clean === '/privacidade') return getPrivacySeo()
  if (clean.startsWith('/artigos/')) {
    const slug = clean.replace('/artigos/', '')
    const found = ARTICLES.find((a) => a.slug === slug)
    if (found) return getArticleSeo(found)
  }
  return {
    title: 'Página não encontrada | Souza & Macedo',
    description: 'A página solicitada não foi encontrada no site da Souza & Macedo.',
    canonical: `${SITE_URL}${clean}`,
    robots: 'noindex, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': buildBaseEntities(),
    },
  }
}
