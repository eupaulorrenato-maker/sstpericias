import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, ClipboardCheck, Scale } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getSolutionsHubSeo } from '../data/seoSchema'
import { AUDIENCE_COMPARISON, BRAND, IMAGES } from '../data/siteData'

const PILLAR_PAGES = [
  {
    route: '/solucoes/engenharia-sst',
    badge: 'Engenharia de Segurança · CREA 75047',
    title: 'Engenharia de Segurança e Saúde no Trabalho (SST)',
    description:
      'PGR, PCMSO, LTCAT, laudos de insalubridade e periculosidade, adequação às Normas Regulamentadoras e ao eSocial, além de palestras e SIPAT.',
    cta: 'Abrir página de Engenharia e SST',
    image: IMAGES.articleHygiene,
    icon: ClipboardCheck,
  },
  {
    route: '/solucoes/pericias-trabalhistas',
    badge: 'Suporte Jurídico · Advogados e Empresas',
    title: 'Perícias trabalhistas e assistência técnica',
    description:
      'Elaboração de quesitos estratégicos, acompanhamento presencial de perícia in loco e análise técnica para manifestação ou impugnação de laudos periciais.',
    cta: 'Abrir página de Perícias Trabalhistas',
    image: IMAGES.articleForensic,
    icon: Scale,
  },
  {
    route: '/solucoes/avaliacoes-psicologicas',
    badge: 'Psicologia · CRP 03/7301',
    title: 'Avaliações psicológicas',
    description:
      'Avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35, avaliações clínicas e avaliação psicológica para porte de arma de fogo.',
    cta: 'Abrir página de Avaliações Psicológicas',
    image: IMAGES.modulePsychology,
    icon: Brain,
  },
]

export const SolutionsHubPage: React.FC = () => {
  const seo = getSolutionsHubSeo()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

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
                  Soluções
                </li>
              </ol>
            </nav>

            <h1 className="sm-heading mt-5 max-w-[22ch] text-[clamp(30px,3.6vw,48px)] text-white">
              Soluções em SST, perícias <em>e avaliações psicológicas</em>
            </h1>
            <p className="sm-answer-block mt-4 max-w-[62ch] text-[15.5px] leading-[1.68] text-[#C9D8E7]">
              Escolha a frente técnica desejada para consultar escopo detalhado, normas
              aplicáveis, etapas de atendimento presencial em {BRAND.region} e responsável
              técnico.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="space-y-6">
              {PILLAR_PAGES.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <Link
                    key={pillar.route}
                    to={pillar.route}
                    className="sm-card-lift group grid grid-cols-1 items-center overflow-hidden rounded-[24px] border border-[#DFE6EE] bg-white lg:grid-cols-12"
                  >
                    <div className="p-7 sm:p-9 lg:col-span-7">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#FBF4E4] px-3.5 py-1 text-[12px] font-bold text-[#8E5D0D]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {pillar.badge}
                      </span>
                      <h2 className="mt-4 text-[24px] font-extrabold leading-[1.24] text-[#082A4D] group-hover:text-[#B57B14]">
                        {pillar.title}
                      </h2>
                      <p className="mt-3 text-[15px] leading-[1.68] text-[#42556B]">
                        {pillar.description}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#082A4D] group-hover:text-[#B57B14]">
                        <span>{pillar.cta}</span>
                        <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="h-full lg:col-span-5">
                      <img
                        src={pillar.image.src}
                        width={pillar.image.width}
                        height={pillar.image.height}
                        alt={pillar.image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                      />
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="mt-14 rounded-[22px] border border-[#DFE6EE] bg-white p-6 sm:p-8">
              <h2 className="text-[20px] font-extrabold text-[#082A4D]">
                Comparativo rápido por público
              </h2>
              <div className="mt-5 space-y-3 md:hidden">
                {AUDIENCE_COMPARISON.map((row) => (
                  <div
                    key={row.audience}
                    className="rounded-[16px] border border-[#DFE6EE] bg-[#F8FAFC] p-4"
                  >
                    <p className="text-[15px] font-extrabold text-[#082A4D]">{row.audience}</p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#164268]">{row.focus}</p>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#42556B]">
                      {row.deliverables}
                    </p>
                    <p className="mt-1.5 text-[12.5px] font-semibold text-[#B57B14]">
                      {row.responsible}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden overflow-x-auto md:block">
                <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-[#D5DFE9] text-[12px] font-bold uppercase tracking-[0.1em] text-[#082A4D]">
                      <th className="py-3 pr-4">Público</th>
                      <th className="py-3 pr-4">Objetivo principal</th>
                      <th className="py-3 pr-4">Entregas técnicas</th>
                      <th className="py-3">Responsabilidade técnica</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4ECF3] text-[#35495E]">
                    {AUDIENCE_COMPARISON.map((row) => (
                      <tr key={row.audience}>
                        <td className="py-4 pr-4 font-bold text-[#082A4D]">{row.audience}</td>
                        <td className="py-4 pr-4">{row.focus}</td>
                        <td className="py-4 pr-4">{row.deliverables}</td>
                        <td className="py-4 font-semibold text-[#164268]">{row.responsible}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
