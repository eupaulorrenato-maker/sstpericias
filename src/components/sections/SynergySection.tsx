import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Brain,
  Building2,
  FileCheck2,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'
import {
  SYNERGY_ENGINEERING,
  SYNERGY_PSYCHOLOGY,
  type SynergyItem,
} from '../../data/siteData'
import { BrandLogo } from '../BrandLogo'

const ICON_MAP: Record<SynergyItem['iconName'], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  scale: Scale,
  fileCheck: FileCheck2,
  building: Building2,
  brain: Brain,
  heart: HeartHandshake,
  target: Target,
  users: Users,
}

export const SynergySection: React.FC = () => {
  return (
    <section className="sm-eco-bg relative overflow-hidden py-20 text-white lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="sm-heading text-[clamp(28px,3.4vw,44px)] text-white">
            Engenharia protege a operação.{' '}
            <em className="block text-[#E5A429] sm:inline">
              Psicologia cuida das pessoas.
            </em>
          </h2>
          <p className="sm-answer-block mx-auto mt-4 max-w-[64ch] text-[15.5px] leading-[1.68] text-[#C6D5E5]">
            A Souza &amp; Macedo reúne Engenharia de Segurança do Trabalho e Psicologia no
            mesmo escritório para reduzir riscos trabalhistas, manter conformidade com as
            Normas Regulamentadoras e promover saúde no ambiente de trabalho.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[1fr_280px_1fr] lg:gap-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 540"
            fill="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            preserveAspectRatio="none"
          >
            <path d="M 415 80 C 485 80, 500 220, 560 250" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 415 210 C 485 210, 505 255, 555 268" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 415 340 C 485 340, 505 295, 555 282" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 415 470 C 485 470, 500 330, 560 300" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 640 250 C 700 220, 715 80, 785 80" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 645 268 C 695 255, 715 210, 785 210" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 645 282 C 695 295, 715 340, 785 340" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
            <path d="M 640 300 C 700 330, 715 470, 785 470" stroke="rgba(229,164,41,0.38)" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 space-y-4">
            <p className="text-left text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5A429] lg:text-right">
              Engenharia de Segurança · CREA 75047
            </p>
            {SYNERGY_ENGINEERING.map((item) => {
              const Icon = ICON_MAP[item.iconName]
              const target =
                item.iconName === 'scale'
                  ? '/solucoes/pericias-trabalhistas'
                  : '/solucoes/engenharia-sst'
              return (
                <Link
                  key={item.title}
                  to={target}
                  className="flex items-start gap-4 rounded-[18px] border border-[#9BB8D3]/20 bg-[#0F335A]/80 p-5 transition-colors duration-200 hover:border-[#E5A429]/60 lg:flex-row-reverse lg:text-right"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#D49520] text-[#051B33]">
                    <Icon className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#C6D5E5]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>

          <div className="relative z-10 flex justify-center py-2">
            <Link
              to="/sobre"
              className="relative flex h-[248px] w-[248px] flex-col items-center justify-center rounded-full border-[2.5px] border-[#D49520] bg-[#082A4D] p-6 text-center transition-transform duration-200 hover:scale-[1.02] sm:h-[268px] sm:w-[268px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10px] rounded-full border border-dashed border-[#E5A429]/50"
              />
              <BrandLogo variant="dark-bg" iconOnly />
              <p className="mt-3 text-[15px] font-extrabold uppercase tracking-[0.08em] text-white">
                Souza <span className="text-[#E5A429]">&amp;</span> Macedo
              </p>
              <p className="mt-1.5 max-w-[19ch] text-[12.5px] font-medium leading-[1.45] text-[#C6D5E5]">
                Engenharia e Psicologia atuando em conjunto
              </p>
            </Link>
          </div>

          <div className="relative z-10 space-y-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5A429]">
              Psicologia · CRP 03/7301
            </p>
            {SYNERGY_PSYCHOLOGY.map((item) => {
              const Icon = ICON_MAP[item.iconName]
              const target =
                item.iconName === 'users'
                  ? '/solucoes/engenharia-sst'
                  : '/solucoes/avaliacoes-psicologicas'
              return (
                <Link
                  key={item.title}
                  to={target}
                  className="flex items-start gap-4 rounded-[18px] border border-[#9BB8D3]/20 bg-[#0F335A]/70 p-5 transition-colors duration-200 hover:border-[#E5A429]/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border-[1.5px] border-[#E5A429]/65 bg-transparent text-[#E5A429]">
                    <Icon className="h-5 w-5 stroke-[2]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#C6D5E5]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-[#D49520]/45 bg-[#051B33]/65 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <p className="text-[14.5px] leading-[1.6] text-[#DCE6F0] sm:text-[15.5px]">
            <strong className="font-bold text-white">
              Reduzir riscos trabalhistas, manter conformidade com as normas
            </strong>{' '}
            e promover saúde e segurança no ambiente de trabalho.
          </p>
          <Link
            to="/solucoes"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[14px] font-bold text-[#E5A429] transition-colors hover:text-white"
          >
            <span>Explorar todas as soluções</span>
            <ArrowRight className="sm-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
