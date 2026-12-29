import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  AUDIENCE_COMPARISON,
  SOLUTIONS_BENTO,
  type BentoSolution,
} from '../../data/siteData'

function getCardStyles(variant: BentoSolution['variant']) {
  switch (variant) {
    case 'navy':
      return {
        card: 'bg-[#082A4D] text-white border-transparent',
        desc: 'text-[#C9D8E7]',
        chip: 'bg-white/10 text-white border border-white/12',
        tag: 'bg-white/10 text-white/90',
        link: 'text-[#E5A429] group-hover:text-white',
      }
    case 'slate':
      return {
        card: 'bg-[#164268] text-white border-transparent',
        desc: 'text-[#D0E0EE]',
        chip: 'bg-white/12 text-white border border-white/15',
        tag: 'bg-white/12 text-white/95',
        link: 'text-[#F5C55C] group-hover:text-white',
      }
    case 'gold':
      return {
        card: 'bg-[#D49520] text-[#051B33] border-transparent',
        desc: 'text-[#182F48]',
        chip: 'bg-[#082A4D]/12 text-[#051B33] border border-[#082A4D]/15',
        tag: 'bg-[#082A4D]/12 text-[#051B33]',
        link: 'text-[#051B33] group-hover:text-white',
      }
    case 'petrol':
      return {
        card: 'bg-[#0D314F] text-white border-transparent',
        desc: 'text-[#C9D8E7]',
        chip: 'bg-white/10 text-white border border-white/12',
        tag: 'bg-white/10 text-white/90',
        link: 'text-[#E5A429] group-hover:text-white',
      }
    case 'ink':
      return {
        card: 'bg-[#061D35] text-white border-transparent',
        desc: 'text-[#C5D5E4]',
        chip: 'bg-white/10 text-white border border-white/12',
        tag: 'bg-white/10 text-white/90',
        link: 'text-[#E5A429] group-hover:text-white',
      }
    case 'ice':
    default:
      return {
        card: 'bg-[#F3F6FA] text-[#082A4D] border border-[#DFE6EE]',
        desc: 'text-[#4B5E75]',
        chip: 'bg-white text-[#082A4D] border border-[#D8E2EC]',
        tag: 'bg-white text-[#082A4D] border border-[#D8E2EC]',
        link: 'text-[#082A4D] group-hover:text-[#B57B14]',
      }
  }
}

const AUDIENCE_LINKS = [
  '/solucoes/engenharia-sst',
  '/solucoes/pericias-trabalhistas',
  '/solucoes/avaliacoes-psicologicas',
]

export const SolutionsBentoSection: React.FC = () => {
  return (
    <section id="solucoes" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
              Nossas soluções
            </p>
            <h2 className="sm-heading mt-3 text-[clamp(28px,3.4vw,44px)] text-[#082A4D]">
              SST, perícias e psicologia{' '}
              <em className="text-[#164268]">em um só parceiro</em>
            </h2>
            <p className="sm-answer-block mt-4 text-[15.5px] leading-[1.68] text-[#55667B]">
              Selecione uma área para abrir a página completa com escopo técnico, base
              normativa e etapas de atendimento em Feira de Santana e região.
            </p>
          </div>

          <Link
            to="/solucoes"
            className="sm-btn shrink-0 border-[1.5px] border-[#082A4D] px-5 py-3 text-[13.5px] font-bold text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
          >
            <span>Todas as soluções</span>
            <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS_BENTO.map((item) => {
            const styles = getCardStyles(item.variant)
            const spanClass =
              item.colSpan === 2 ? 'md:col-span-2 lg:col-span-2' : 'md:col-span-1 lg:col-span-1'

            return (
              <Link
                key={item.id}
                to={item.route}
                className={`sm-card-lift group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[22px] p-6 sm:p-7 ${spanClass} ${styles.card}`}
              >
                {item.number && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-4 select-none text-[64px] font-extrabold leading-none text-white/[0.06]"
                  >
                    {item.number}
                  </span>
                )}

                <div>
                  <h3 className="relative z-10 text-[20px] font-extrabold leading-[1.24] tracking-[-0.01em] sm:text-[21px]">
                    {item.title}
                  </h3>
                  <p className={`mt-3 text-[14.5px] leading-[1.62] ${styles.desc}`}>
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-[8px] px-3 py-1.5 text-[12px] font-semibold ${styles.chip}`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${styles.tag}`}
                  >
                    {item.footerTag}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[13.5px] font-bold transition-colors ${styles.link}`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-14 rounded-[22px] border border-[#DFE6EE] bg-[#F8FAFC] p-6 sm:p-8">
          <h3 className="text-[20px] font-extrabold text-[#082A4D]">
            Qual atendimento atende melhor sua demanda?
          </h3>
          <p className="mt-2 text-[14.5px] text-[#55667B]">
            Resumo direto do escopo técnico oferecido conforme o perfil do solicitante em
            Feira de Santana e região.
          </p>

          {/* Mobile Stacked Cards (zero horizontal scroll on phones) */}
          <div className="mt-5 space-y-3 md:hidden">
            {AUDIENCE_COMPARISON.map((row, idx) => (
              <div
                key={row.audience}
                className="rounded-[16px] border border-[#DFE6EE] bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[15.5px] font-extrabold text-[#082A4D]">{row.audience}</p>
                  <Link
                    to={AUDIENCE_LINKS[idx]}
                    className="text-[13px] font-bold text-[#B57B14] underline"
                  >
                    Ver detalhes
                  </Link>
                </div>
                <p className="mt-1.5 text-[13.5px] font-semibold text-[#164268]">{row.focus}</p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#42556B]">
                  {row.deliverables}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Semantic Table */}
          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#D5DFE9] text-[12px] font-bold uppercase tracking-[0.1em] text-[#082A4D]">
                  <th className="py-3 pr-4">Público</th>
                  <th className="py-3 pr-4">Objetivo principal</th>
                  <th className="py-3 pr-4">Entregas técnicas</th>
                  <th className="py-3">Página dedicada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4ECF3] text-[#35495E]">
                {AUDIENCE_COMPARISON.map((row, idx) => (
                  <tr key={row.audience}>
                    <td className="py-4 pr-4 font-bold text-[#082A4D]">{row.audience}</td>
                    <td className="py-4 pr-4">{row.focus}</td>
                    <td className="py-4 pr-4">{row.deliverables}</td>
                    <td className="py-4">
                      <Link
                        to={AUDIENCE_LINKS[idx]}
                        className="font-bold text-[#164268] underline hover:text-[#B57B14]"
                      >
                        Ver detalhes
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
