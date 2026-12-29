import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, MessageCircle, Scale } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getPericiasPageSeo } from '../data/seoSchema'
import { PERICIA_STAGES, PERICIA_WHEN_TABLE } from '../data/pagesData'
import { ARTICLES, BRAND, IMAGES, TEAM_MEMBERS, buildWhatsAppUrl } from '../data/siteData'

export const PericiasPage: React.FC = () => {
  const seo = getPericiasPageSeo()
  const wilden = TEAM_MEMBERS[0]
  const related = ARTICLES.filter(
    (a) =>
      a.slug === 'suporte-tecnico-juridico-em-pericias-trabalhistas' ||
      a.slug === 'camara-fria-e-adicional-de-insalubridade',
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-white">
        {/* Page Hero */}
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
                <li>
                  <Link to="/solucoes" className="hover:text-[#E5A429]">
                    Soluções
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#E5A429]">
                  Perícias trabalhistas e suporte jurídico
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="sm-heading text-[clamp(30px,3.6vw,48px)] text-white">
                  Suporte técnico jurídico em perícias{' '}
                  <em className="text-[#E5A429]">para advogados e empresas</em>
                </h1>
                <p className="sm-answer-block mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#D3DFEB]">
                  Atuamos como assistentes técnicos em perícias trabalhistas de
                  insalubridade (NR-15) e periculosidade (NR-16) em Feira de Santana e
                  região, cobrindo elaboração de quesitos estratégicos, acompanhamento
                  presencial in loco e análise ou impugnação de laudos periciais.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    to="/contato"
                    className="sm-btn bg-[#D49520] px-6 py-4 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Consultar assistência pericial
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá. Preciso de suporte técnico jurídico / assistência técnica em uma perícia trabalhista.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-btn border-[1.5px] border-white/55 bg-white/5 px-6 py-3.5 text-[14px] font-semibold text-white hover:border-[#E5A429]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E5A429]" aria-hidden="true" />
                    <span>WhatsApp {BRAND.whatsappPrimary.display}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[22px] border border-white/15 shadow-[0_20px_50px_rgba(4,18,34,0.45)]">
                  <img
                    src={IMAGES.articleForensic.src}
                    width={IMAGES.articleForensic.width}
                    height={IMAGES.articleForensic.height}
                    alt={IMAGES.articleForensic.alt}
                    fetchPriority="high"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Stages of Forensic Assistance */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[760px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Como funciona na prática
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                Atuação técnica em cada etapa <em>da prova pericial</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#55667B]">
                A assistência técnica traduz a rotina operacional do ambiente de trabalho
                para critérios objetivos das Normas Regulamentadoras, fortalecendo a
                argumentação técnica nos autos do processo.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {PERICIA_STAGES.map((stage) => (
                <article
                  key={stage.step}
                  className="rounded-[24px] border border-[#DFE6EE] bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#082A4D] text-[14px] font-extrabold text-[#E5A429]">
                          {stage.step}
                        </span>
                        <span className="rounded-full bg-[#FBF4E4] px-3 py-1 text-[12px] font-bold text-[#8E5D0D]">
                          {stage.summary}
                        </span>
                      </div>
                      <h3 className="mt-4 text-[22px] font-extrabold text-[#082A4D]">
                        {stage.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#42556B]">
                        {stage.description}
                      </p>
                    </div>

                    <div className="rounded-[18px] border border-[#E4ECF3] bg-white p-5 lg:col-span-5">
                      <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#B57B14]">
                        Entregas desta etapa
                      </p>
                      <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.6] text-[#1B2D44]">
                        {stage.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A1C]"
                              aria-hidden="true"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* When to Call Table + Responsible Lead */}
        <section className="bg-[#F3F6FA] py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="rounded-[24px] border border-[#DFE6EE] bg-white p-6 sm:p-9">
              <div className="flex items-center gap-3">
                <Scale className="h-5 w-5 text-[#C98A1C]" aria-hidden="true" />
                <h2 className="text-[22px] font-extrabold text-[#082A4D]">
                  Quando acionar o assistente técnico trabalhista?
                </h2>
              </div>

              <div className="mt-5 space-y-3 md:hidden">
                {PERICIA_WHEN_TABLE.map((row) => (
                  <div
                    key={row.moment}
                    className="rounded-[16px] border border-[#DFE6EE] bg-[#F8FAFC] p-4"
                  >
                    <p className="text-[14px] font-extrabold text-[#082A4D]">{row.moment}</p>
                    <p className="mt-1 text-[13.5px] text-[#42556B]">{row.situation}</p>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-[#164268]">
                      {row.action}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 hidden overflow-x-auto md:block">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14.5px]">
                  <thead>
                    <tr className="border-b border-[#D5DFE9] text-[12px] font-bold uppercase tracking-[0.1em] text-[#082A4D]">
                      <th className="py-3 pr-4">Fase do processo</th>
                      <th className="py-3 pr-4">Situação técnica</th>
                      <th className="py-3">Atuação da Souza &amp; Macedo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4ECF3] text-[#35495E]">
                    {PERICIA_WHEN_TABLE.map((row) => (
                      <tr key={row.moment}>
                        <td className="py-4 pr-4 font-bold text-[#082A4D]">{row.moment}</td>
                        <td className="py-4 pr-4">{row.situation}</td>
                        <td className="py-4 font-semibold text-[#164268]">{row.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 rounded-[24px] bg-[#082A4D] p-7 text-white sm:p-9">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#D49520]/20 px-3.5 py-1 text-[12px] font-bold text-[#F5C55C]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Assistência técnica conduzida por {wilden.registry}
                  </span>
                  <h2 className="mt-3 text-[24px] font-extrabold text-white">
                    {wilden.name}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-[#C9D8E7]">
                    Engenheiro de Segurança do Trabalho (CREA 75047) e Engenheiro de
                    Produção com 17 anos de experiência em indústria. Vivência direta em
                    chão de fábrica e análise criteriosa de normas regulamentadoras.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá. Sou advogado(a) / empresa e gostaria de conversar sobre assistência técnica em perícia trabalhista.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-btn bg-[#D49520] px-6 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Falar sobre uma perícia
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="sm-heading text-[26px] text-[#082A4D]">
              Leituras técnicas sobre <em>perícias e insalubridade</em>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((art) => (
                <Link
                  key={art.slug}
                  to={`/artigos/${art.slug}`}
                  className="sm-card-lift group flex flex-col justify-between rounded-[20px] border border-[#DFE6EE] bg-[#F8FAFC] p-6"
                >
                  <div>
                    <span className="text-[12px] font-bold text-[#B57B14]">
                      {art.category}
                    </span>
                    <h3 className="mt-2.5 text-[18px] font-extrabold text-[#082A4D] group-hover:text-[#B57B14]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#55667B]">{art.excerpt}</p>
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
