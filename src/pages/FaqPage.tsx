import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Plus } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getFaqPageSeo } from '../data/seoSchema'
import { FULL_FAQ_ITEMS, type CategorizedFaq } from '../data/pagesData'
import { BRAND, buildWhatsAppUrl } from '../data/siteData'

const CATEGORIES: ('Todas' | CategorizedFaq['category'])[] = [
  'Todas',
  'Engenharia e SST',
  'Perícias trabalhistas',
  'Avaliações psicológicas',
  'Atendimento',
]

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | CategorizedFaq['category']>('Todas')
  const [openId, setOpenId] = useState<string>(FULL_FAQ_ITEMS[0].id)
  const seo = getFaqPageSeo()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const items =
    selectedCategory === 'Todas'
      ? FULL_FAQ_ITEMS
      : FULL_FAQ_ITEMS.filter((item) => item.category === selectedCategory)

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
                  Perguntas frequentes
                </li>
              </ol>
            </nav>

            <h1 className="sm-heading mt-5 max-w-[22ch] text-[clamp(30px,3.6vw,48px)] text-white">
              Perguntas frequentes sobre SST, <em>perícias e psicologia</em>
            </h1>
            <p className="sm-answer-block mt-4 max-w-[62ch] text-[15.5px] leading-[1.68] text-[#C9D8E7]">
              Reunimos as principais dúvidas técnicas de empresas, advogados e clientes
              individuais sobre os serviços da Souza &amp; Macedo em {BRAND.region}.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => {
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
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <div className="space-y-3.5">
              {items.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-[18px] border border-[#DFE6EE] bg-white"
                  >
                    <h2 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`full-faq-${item.id}`}
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <div>
                          <span className="block text-[11.5px] font-bold text-[#B57B14]">
                            {item.category}
                          </span>
                          <span className="mt-1 block text-[16px] font-bold leading-[1.4] text-[#082A4D]">
                            {item.question}
                          </span>
                        </div>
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
                    </h2>

                    <div
                      id={`full-faq-${item.id}`}
                      hidden={!isOpen}
                      className="border-t border-[#EFF3F7] px-6 pb-6 pt-4"
                    >
                      <p className="sm-answer-block text-[15px] leading-[1.72] text-[#42556B]">
                        {item.answer}
                      </p>
                      <Link
                        to={item.relatedRoute}
                        className="group mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-bold text-[#164268] hover:text-[#B57B14]"
                      >
                        <span>{item.relatedLabel}</span>
                        <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-[#082A4D] p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <div>
                <h2 className="text-[22px] font-extrabold text-white">
                  Não encontrou sua dúvida?
                </h2>
                <p className="mt-2 max-w-[50ch] text-[14.5px] text-[#C9D8E7]">
                  Envie sua pergunta diretamente pelo WhatsApp ou acesse nossa página de
                  contato para solicitar uma proposta técnica.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Olá. Tenho uma dúvida técnica sobre os serviços da Souza & Macedo.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm-btn bg-[#D49520] px-5 py-3.5 text-[14px] text-[#051B33] hover:bg-[#E5A429]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {BRAND.whatsappPrimary.display}</span>
                </a>
                <Link
                  to="/contato"
                  className="sm-btn border-[1.5px] border-white/40 px-5 py-3.5 text-[14px] text-white hover:border-[#E5A429]"
                >
                  Página de contato
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
