import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock, MessageCircle } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getBlogSeo } from '../data/seoSchema'
import { ARTICLES, BRAND, buildWhatsAppUrl } from '../data/siteData'

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos')
  const seo = getBlogSeo()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(ARTICLES.map((a) => a.category)))
    return ['Todos', ...unique]
  }, [])

  const filtered =
    selectedCategory === 'Todos'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-[#F3F6FA]">
        <section className="bg-[#082A4D] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <nav aria-label="Navegação estrutural" className="text-[13px] text-[#C9D8E7]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#E5A429]">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#E5A429]">
                  Artigos técnicos
                </li>
              </ol>
            </nav>

            <h1 className="sm-heading mt-5 max-w-[20ch] text-[clamp(30px,3.6vw,48px)] text-white">
              Artigos técnicos sobre SST, <em>NRs e perícias</em>
            </h1>
            <p className="sm-answer-block mt-4 max-w-[60ch] text-[15.5px] leading-[1.68] text-[#C9D8E7]">
              Conteúdo técnico produzido pela equipe da Souza &amp; Macedo em {BRAND.region}
              {' '}sobre programas legais, laudos de insalubridade e periculosidade, assistência
              pericial trabalhista e avaliações psicológicas ocupacionais.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                      active
                        ? 'bg-[#D49520] text-[#051B33]'
                        : 'border border-white/20 bg-white/5 text-white/85 hover:border-[#E5A429] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  to={`/artigos/${article.slug}`}
                  className="sm-card-lift group flex flex-col overflow-hidden rounded-[22px] border border-[#DFE6EE] bg-white"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#082A4D]/5">
                    <img
                      src={article.image.src}
                      width={article.image.width}
                      height={article.image.height}
                      alt={article.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#B57B14]">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#55667B]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3.5 text-[21px] font-extrabold leading-[1.28] text-[#082A4D] transition-colors group-hover:text-[#B57B14]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.65] text-[#55667B]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#EEF2F6] pt-4 text-[14px] font-bold text-[#082A4D]">
                      <span>Ler artigo completo</span>
                      <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#082A4D] p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <div>
                <h2 className="text-[22px] font-extrabold text-white">
                  Precisa de orientação técnica para um caso específico?
                </h2>
                <p className="mt-2 max-w-[54ch] text-[14.5px] text-[#C9D8E7]">
                  Fale diretamente com a equipe da Souza &amp; Macedo pelo WhatsApp para
                  esclarecer dúvidas ou solicitar uma proposta.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Olá. Li os artigos no site da Souza & Macedo e gostaria de tirar uma dúvida técnica.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-btn shrink-0 bg-[#D49520] px-6 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Falar no WhatsApp ({BRAND.whatsappPrimary.display})</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
