import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
} from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getArticleSeo } from '../data/seoSchema'
import { ARTICLES, BRAND, TEAM_MEMBERS, buildWhatsAppUrl } from '../data/siteData'
import { NotFoundPage } from './NotFoundPage'

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const article = ARTICLES.find((a) => a.slug === slug)
  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!article) {
    return <NotFoundPage />
  }

  const author = TEAM_MEMBERS.find((m) => m.id === article.authorId)
  const seo = getArticleSeo(article)

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-white">
        <section className="bg-[#082A4D] py-14 text-white lg:py-20">
          <div className="mx-auto max-w-[920px] px-5 sm:px-8">
            <nav aria-label="Navegação estrutural" className="text-[13px] text-[#C9D8E7]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#E5A429]">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/artigos" className="hover:text-[#E5A429]">
                    Artigos técnicos
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#E5A429]">
                  {article.category}
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D49520]/20 px-3.5 py-1 text-[12px] font-bold text-[#F5C55C]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#C9D8E7]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#C9D8E7]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={article.dateModified}>Atualizado em 29/12/2026</time>
              </span>
            </div>

            <h1 className="sm-heading mt-4 text-[clamp(26px,3.2vw,42px)] leading-[1.15] text-white">
              {article.title}
            </h1>

            {author && (
              <div className="mt-5 flex flex-wrap items-center gap-3 text-[13.5px] text-[#D0DCE8]">
                <Award className="h-4 w-4 text-[#E5A429]" aria-hidden="true" />
                <span>
                  Responsável técnico:{' '}
                  <strong className="font-bold text-white">{author.name}</strong> ({author.role},{' '}
                  {author.registry})
                </span>
              </div>
            )}
          </div>
        </section>

        <article className="mx-auto max-w-[920px] px-5 py-12 sm:px-8 lg:py-16">
          {/* Answer-First GEO Summary Block */}
          <div className="rounded-[20px] border border-[#DFE6EE] bg-[#F3F6FA] p-6 sm:p-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#B57B14]">
              Resumo técnico direto
            </p>
            <p className="sm-answer-block mt-2.5 text-[15.5px] leading-[1.72] text-[#082A4D]">
              {article.directAnswer}
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[24px] border border-[#DFE6EE] shadow-[0_14px_34px_rgba(8,42,77,0.08)]">
            <img
              src={article.image.src}
              width={article.image.width}
              height={article.image.height}
              alt={article.image.alt}
              fetchPriority="high"
              decoding="sync"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[22px] font-extrabold leading-[1.28] text-[#082A4D] sm:text-[24px]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-[#35495E]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-3 rounded-[18px] border border-[#DFE6EE] bg-[#F3F6FA] p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#1B2D44]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#C98A1C]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Normative References (E-E-A-T + GEO factual grounding) */}
          <div className="mt-10 rounded-[18px] border border-[#DFE6EE] bg-[#FAF6F0] p-6">
            <h2 className="text-[15px] font-extrabold text-[#082A4D]">
              Referências normativas citadas
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {article.normativeReferences.map((ref) => (
                <li
                  key={ref}
                  className="rounded-[8px] border border-[#E5D7BF] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#082A4D]"
                >
                  {ref}
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Consultation CTA */}
          <div className="mt-12 rounded-[22px] bg-[#082A4D] p-7 text-white sm:p-9">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5A429]">
              {BRAND.fullName}
            </p>
            <h2 className="mt-2 text-[22px] font-extrabold text-white">
              Precisa de apoio técnico neste tema?
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#C9D8E7]">
              Atendemos presencialmente em {BRAND.region}, oferecendo suporte técnico para
              empresas, advogados e demandas de avaliações psicológicas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Olá. Li o artigo "${article.title}" no site da Souza & Macedo e gostaria de conversar com um especialista.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-btn bg-[#D49520] px-6 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Falar no WhatsApp ({BRAND.whatsappPrimary.display})</span>
              </a>
            </div>
          </div>
        </article>

        <section className="border-t border-[#DFE6EE] bg-[#F3F6FA] py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="sm-heading text-[26px] text-[#082A4D]">
              Continue <em>lendo</em>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/artigos/${item.slug}`}
                  className="sm-card-lift group flex flex-col justify-between rounded-[20px] border border-[#DFE6EE] bg-white p-6"
                >
                  <div>
                    <span className="text-[12px] font-bold text-[#B57B14]">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-[17px] font-extrabold leading-[1.35] text-[#082A4D] transition-colors group-hover:text-[#B57B14]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#164268]">
                    <span>Ler artigo completo</span>
                    <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
