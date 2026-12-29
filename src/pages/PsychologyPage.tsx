import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, MessageCircle } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getPsychologyPageSeo } from '../data/seoSchema'
import { PSYCHOLOGY_MODALITIES } from '../data/pagesData'
import { ARTICLES, BRAND, IMAGES, TEAM_MEMBERS, buildWhatsAppUrl } from '../data/siteData'

export const PsychologyPage: React.FC = () => {
  const seo = getPsychologyPageSeo()
  const tayla = TEAM_MEMBERS[1]
  const related = ARTICLES.find(
    (a) => a.slug === 'avaliacoes-psicossociais-nr01-nr10-nr33-nr35',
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
                  Avaliações psicológicas
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="sm-heading text-[clamp(30px,3.6vw,48px)] text-white">
                  Avaliações psicológicas ocupacionais, clínicas{' '}
                  <em className="text-[#E5A429]">e porte de arma de fogo</em>
                </h1>
                <p className="sm-answer-block mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#D3DFEB]">
                  Sob responsabilidade técnica da psicóloga Tayla Souza Macedo (CRP
                  03/7301), realizamos avaliações psicossociais ocupacionais (NR-01, NR-10,
                  NR-33 e NR-35), avaliações psicológicas clínicas e avaliação psicológica
                  para porte de arma de fogo em Feira de Santana e região.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    to="/contato"
                    className="sm-btn bg-[#D49520] px-6 py-4 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Agendar avaliação psicológica
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá. Gostaria de agendar uma Avaliação Psicológica com a Souza & Macedo.',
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
                    src={IMAGES.modulePsychology.src}
                    width={IMAGES.modulePsychology.width}
                    height={IMAGES.modulePsychology.height}
                    alt={IMAGES.modulePsychology.alt}
                    fetchPriority="high"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Modalities */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Modalidades realizadas
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                Atendimento psicológico com <em>rigor técnico e ética</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#55667B]">
                Cada avaliação segue as diretrizes do Conselho Federal de Psicologia (CFP),
                com atendimento presencial agendado na Avenida Getúlio, Edifício Premier,
                Sala 1004, em Feira de Santana.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {PSYCHOLOGY_MODALITIES.map((mod) => (
                <article
                  key={mod.id}
                  className="rounded-[24px] border border-[#DFE6EE] bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <span className="inline-block rounded-full bg-[#FBF4E4] px-3.5 py-1 text-[12px] font-bold text-[#8E5D0D]">
                        {mod.tag}
                      </span>
                      <h3 className="mt-4 text-[22px] font-extrabold leading-[1.25] text-[#082A4D]">
                        {mod.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#42556B]">
                        {mod.description}
                      </p>
                      <div className="mt-6">
                        <a
                          href={buildWhatsAppUrl(mod.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#D49520] pb-1 text-[14.5px] font-bold text-[#082A4D] hover:text-[#B57B14]"
                        >
                          <span>{mod.cta}</span>
                          <ArrowRight
                            className="sm-arrow h-4 w-4 text-[#C98A1C]"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>

                    <div className="rounded-[18px] border border-[#E4ECF3] bg-white p-5 lg:col-span-5">
                      <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#B57B14]">
                        Escopo e referências
                      </p>
                      <ul className="mt-3.5 space-y-3 text-[14px] leading-[1.6] text-[#1B2D44]">
                        {mod.norms.map((n) => (
                          <li key={n.code} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A1C]"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-bold text-[#082A4D]">{n.code}:</strong>{' '}
                              {n.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-[18px] border border-[#DFE6EE] bg-[#FAF6F0] p-5 text-[14px] leading-[1.65] text-[#42556B]">
              <strong className="font-bold text-[#082A4D]">Observação transparente:</strong>{' '}
              as avaliações psicológicas realizadas pela Souza &amp; Macedo contemplam
              avaliações psicossociais ocupacionais (NR-01, NR-10, NR-33 e NR-35),
              avaliações clínicas e avaliação psicológica para porte de arma de fogo. Não
              realizamos avaliações psicológicas para concursos.
            </div>
          </div>
        </section>

        {/* Technical Lead Card + Related Article */}
        <section className="bg-[#F3F6FA] py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="rounded-[24px] bg-[#082A4D] p-7 text-white sm:p-9">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#D49520]/20 px-3.5 py-1 text-[12px] font-bold text-[#F5C55C]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Responsabilidade técnica ativa · {tayla.registry}
                  </span>
                  <h2 className="mt-3 text-[24px] font-extrabold text-white">
                    {tayla.name}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-[#C9D8E7]">
                    {tayla.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <Link
                    to="/contato"
                    className="sm-btn bg-[#D49520] px-6 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Agendar atendimento
                  </Link>
                </div>
              </div>
            </div>

            {related && (
              <div className="mt-10 rounded-[22px] border border-[#DFE6EE] bg-white p-6 sm:p-8">
                <span className="text-[12px] font-bold text-[#B57B14]">
                  Artigo técnico relacionado · {related.category}
                </span>
                <h2 className="mt-2 text-[21px] font-extrabold text-[#082A4D]">
                  {related.title}
                </h2>
                <p className="mt-2 max-w-[70ch] text-[14.5px] text-[#55667B]">
                  {related.directAnswer}
                </p>
                <Link
                  to={`/artigos/${related.slug}`}
                  className="group mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#164268] hover:text-[#B57B14]"
                >
                  <span>Ler artigo completo</span>
                  <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
