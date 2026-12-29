import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, BookOpen, MessageCircle, Plus } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getHomeSeo } from '../data/seoSchema'
import { HeroSection } from '../components/sections/HeroSection'
import { SynergySection } from '../components/sections/SynergySection'
import { SolutionsBentoSection } from '../components/sections/SolutionsBentoSection'
import {
  ARTICLES,
  BRAND,
  CREDENTIALS_GRID,
  FAQ_ITEMS,
  TEAM_MEMBERS,
  buildWhatsAppUrl,
} from '../data/siteData'

export const HomePage: React.FC = () => {
  const seo = getHomeSeo()
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SeoHead meta={seo} />
      <main>
        <HeroSection />
        <SynergySection />
        <SolutionsBentoSection />

        {/* Dark 3x2 Verified Credentials Band */}
        <section className="bg-[#061D35] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-[700px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E5A429]">
                  Credenciais e responsabilidade técnica
                </p>
                <h2 className="sm-heading sm-heading-italic mt-3 text-[clamp(28px,3.4vw,44px)] text-white">
                  Rigor técnico <em>em cada entrega.</em>
                </h2>
              </div>
              <Link
                to="/sobre"
                className="sm-btn border-[1.5px] border-white/40 px-5 py-3 text-[13.5px] text-white hover:border-[#E5A429] hover:text-[#E5A429]"
              >
                <span>Conhecer a Souza &amp; Macedo</span>
                <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
              {CREDENTIALS_GRID.map((cell) => (
                <div
                  key={cell.index}
                  className="border-b border-white/10 px-6 py-8 md:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
                >
                  <span className="text-[12px] font-bold tracking-[0.22em] text-[#E5A429]">
                    {cell.index}
                  </span>
                  <p className="mt-3 text-[clamp(30px,3vw,40px)] font-extrabold leading-[1.08] text-[#E5A429]">
                    {cell.highlight}
                  </p>
                  <p className="mt-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
                    {cell.label}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#B9CBDD]">
                    {cell.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Executive Team Preview linking to /sobre */}
        <section className="bg-[#F3F6FA] py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-[700px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                  Responsáveis técnicos
                </p>
                <h2 className="sm-heading mt-3 text-[clamp(28px,3.4vw,42px)] text-[#082A4D]">
                  Quem assina e conduz <em>cada atendimento</em>
                </h2>
              </div>
              <Link
                to="/sobre"
                className="sm-btn border-[1.5px] border-[#082A4D] bg-white px-5 py-3 text-[13.5px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
              >
                <span>Ver página Sobre completa</span>
                <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {TEAM_MEMBERS.map((member) => (
                <Link
                  key={member.id}
                  to="/sobre"
                  className="sm-card-lift group flex flex-col gap-5 rounded-[22px] border border-[#DFE6EE] bg-white p-6 sm:flex-row sm:items-center sm:p-7"
                >
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-[16px] bg-[#082A4D] text-center">
                    <span className="text-[22px] font-extrabold text-[#E5A429]">
                      {member.initials}
                    </span>
                    <span className="text-[10.5px] font-semibold text-white/75">
                      {member.area}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF4E4] px-3 py-1 text-[12px] font-bold text-[#8E5D0D]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {member.registry}
                    </span>
                    <h3 className="mt-2 text-[20px] font-extrabold text-[#082A4D] group-hover:text-[#B57B14]">
                      {member.name}
                    </h3>
                    <p className="text-[14px] font-semibold text-[#164268]">{member.role}</p>
                    <p className="mt-2 line-clamp-2 text-[14px] leading-[1.6] text-[#55667B]">
                      {member.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Articles Preview linking to /artigos/:slug and /artigos */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-[680px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                  Conteúdo técnico
                </p>
                <h2 className="sm-heading mt-3 text-[clamp(28px,3.4vw,42px)] text-[#082A4D]">
                  Artigos sobre SST, <em>NRs e perícias</em>
                </h2>
              </div>
              <Link
                to="/artigos"
                className="sm-btn border-[1.5px] border-[#082A4D] px-5 py-3 text-[13.5px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
              >
                <span>Abrir o blog completo</span>
                <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ARTICLES.map((article) => (
                <Link
                  key={article.slug}
                  to={`/artigos/${article.slug}`}
                  className="sm-card-lift group flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#DFE6EE] bg-white"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F6FA]">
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
                    <div className="p-5 pb-4">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#164268]">
                        <BookOpen className="h-3.5 w-3.5 text-[#C98A1C]" aria-hidden="true" />
                        {article.category}
                      </span>
                      <h3 className="mt-3 text-[16px] font-extrabold leading-[1.35] text-[#082A4D] group-hover:text-[#B57B14]">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#EEF2F6] px-5 py-3.5 text-[13px] font-bold text-[#164268]">
                    <span>Ler artigo</span>
                    <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Compact FAQ Preview linking to /faq */}
        <section className="bg-[#F3F6FA] py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                  Dúvidas comuns
                </p>
                <h2 className="sm-heading mt-3 text-[clamp(28px,3.4vw,42px)] text-[#082A4D]">
                  Perguntas <em>frequentes</em>
                </h2>
                <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.68] text-[#55667B]">
                  Principais perguntas de empresas, advogados e clientes individuais antes
                  de solicitar atendimento.
                </p>
                <Link
                  to="/faq"
                  className="sm-btn mt-7 border-[1.5px] border-[#082A4D] bg-white px-5 py-3 text-[13.5px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
                >
                  <span>Ver todas as perguntas frequentes</span>
                  <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {FAQ_ITEMS.slice(0, 4).map((item) => {
                  const isOpen = openFaqId === item.id
                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-[18px] border border-[#DFE6EE] bg-white"
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`home-faq-${item.id}`}
                          onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                          className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                        >
                          <span className="text-[15.5px] font-bold text-[#082A4D]">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                              isOpen
                                ? 'rotate-45 bg-[#D49520] text-[#051B33]'
                                : 'bg-[#F3F6FA] text-[#082A4D]'
                            }`}
                          >
                            <Plus className="h-4 w-4 stroke-[2.5]" />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={`home-faq-${item.id}`}
                        hidden={!isOpen}
                        className="border-t border-[#EFF3F7] px-6 pb-6 pt-4 text-[14.5px] leading-[1.7] text-[#4B5E75]"
                      >
                        {item.answer}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Clean Conversion Banner leading to /contato & WhatsApp */}
        <section className="bg-[#D49520] py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-[660px]">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#082A4D]">
                  Atendimento presencial em {BRAND.region}
                </p>
                <h2 className="sm-heading mt-2 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                  Solicite uma proposta <em>ou agende seu atendimento</em>
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#14273C]">
                  Abra nossa página de contato para detalhar sua demanda ou converse
                  diretamente com a equipe pelo WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contato"
                  className="sm-btn bg-[#082A4D] px-6 py-4 text-[14px] text-white hover:bg-[#051B33]"
                >
                  Solicitar proposta
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Olá. Gostaria de falar com a equipe da Souza & Macedo.',
                    BRAND.whatsappPrimary.digits,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn border-[1.5px] border-[#082A4D] bg-transparent px-6 py-3.5 text-[14px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {BRAND.whatsappPrimary.display}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
