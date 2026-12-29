import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, FileCheck2, MessageCircle } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getSstPageSeo } from '../data/seoSchema'
import { SST_DOCUMENTS, SST_PROCESS_STEPS } from '../data/pagesData'
import { ARTICLES, BRAND, IMAGES, TEAM_MEMBERS, buildWhatsAppUrl } from '../data/siteData'

export const SstPage: React.FC = () => {
  const seo = getSstPageSeo()
  const wilden = TEAM_MEMBERS[0]
  const sstArticles = ARTICLES.filter(
    (a) =>
      a.slug === 'pgr-pcmso-ltcat-e-esocial-conformidade' ||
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
                  Engenharia de Segurança e SST
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="sm-heading text-[clamp(30px,3.6vw,48px)] text-white">
                  Engenharia de Segurança e Saúde no Trabalho{' '}
                  <em className="text-[#E5A429]">em Feira de Santana</em>
                </h1>
                <p className="sm-answer-block mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#D3DFEB]">
                  A área de SST da Souza &amp; Macedo elabora PGR, PCMSO, LTCAT, laudos de
                  insalubridade e periculosidade, adequação às Normas Regulamentadoras e ao
                  eSocial, além de palestras e SIPAT, com vistoria presencial em Feira de
                  Santana e região.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    to="/contato"
                    className="sm-btn bg-[#D49520] px-6 py-4 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Solicitar proposta de SST
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá. Gostaria de uma proposta de Engenharia de SST (PGR, PCMSO, LTCAT, laudos ou eSocial).',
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
                    src={IMAGES.articleHygiene.src}
                    width={IMAGES.articleHygiene.width}
                    height={IMAGES.articleHygiene.height}
                    alt={IMAGES.articleHygiene.alt}
                    fetchPriority="high"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Documents & Programs */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Programas, laudos e adequação normativa
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                O que entregamos em <em>Segurança e Saúde no Trabalho</em>
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#55667B]">
                Cada documento ocupa uma função específica perante a legislação trabalhista
                e previdenciária. Trabalhamos com diagnóstico integrado para eliminar
                contradições entre programas, laudos e eSocial.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SST_DOCUMENTS.map((doc) => (
                <article
                  key={doc.code}
                  className="sm-card-lift flex flex-col justify-between rounded-[22px] border border-[#DFE6EE] bg-[#F8FAFC] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#082A4D] px-3 py-1 text-[12px] font-extrabold text-[#E5A429]">
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {doc.code}
                      </span>
                      <span className="text-[12px] font-semibold text-[#55667B]">
                        {doc.norm}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-extrabold leading-[1.3] text-[#082A4D]">
                      {doc.name}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-[#42556B]">
                      {doc.purpose}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#E4ECF3] pt-4 text-[13px] leading-[1.55] text-[#164268]">
                    <strong className="font-bold text-[#082A4D]">Aplicação:</strong>{' '}
                    {doc.whenNeeded}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work Step-by-Step */}
        <section className="bg-[#F3F6FA] py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Etapas do atendimento
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                Como conduzimos a implantação <em>na sua empresa</em>
              </h2>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {SST_PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="rounded-[20px] border border-[#DFE6EE] bg-white p-6"
                >
                  <span className="text-[28px] font-extrabold text-[#C98A1C]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-[17px] font-extrabold text-[#082A4D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#55667B]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Technical Lead Card */}
            <div className="mt-12 rounded-[24px] bg-[#082A4D] p-7 text-white sm:p-9">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#D49520]/20 px-3.5 py-1 text-[12px] font-bold text-[#F5C55C]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Responsabilidade técnica ativa · {wilden.registry}
                  </span>
                  <h2 className="mt-3 text-[24px] font-extrabold text-white">
                    {wilden.name}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-[#C9D8E7]">
                    Engenheiro de Produção com pós-graduação em Engenharia de Segurança do
                    Trabalho e 17 anos de experiência em indústria. Conduz vistorias
                    técnicas presenciais, programas legais e laudos em {BRAND.region}.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-[13.5px] text-[#DCE6F0]">
                    {wilden.education.map((e) => (
                      <span key={e} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-[#E5A429]" aria-hidden="true" />
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <Link
                    to="/contato"
                    className="sm-btn bg-[#D49520] px-6 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                  >
                    Pedir orçamento de SST
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles + Cross-Links */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="sm-heading text-[26px] text-[#082A4D]">
                  Artigos técnicos <em>relacionados</em>
                </h2>
              </div>
              <Link
                to="/artigos"
                className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-[#082A4D] hover:text-[#B57B14]"
              >
                <span>Ver todos os artigos</span>
                <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {sstArticles.map((art) => (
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
