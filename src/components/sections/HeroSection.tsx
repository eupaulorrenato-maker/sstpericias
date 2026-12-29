import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import { BRAND, IMAGES, buildWhatsAppUrl } from '../../data/siteData'

const TRUST_HIGHLIGHTS = [
  { icon: ShieldCheck, text: 'SST, perícias e avaliações psicológicas' },
  { icon: CheckCircle2, text: 'Suporte técnico para empresas e advogados' },
  { icon: MapPin, text: 'Atendimento presencial em Feira de Santana e região' },
  { icon: CheckCircle2, text: 'CREA 75047 e CRP 03/7301' },
]

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="relative bg-[#082A4D]">
      <div className="relative flex min-h-[560px] items-center overflow-hidden lg:min-h-[630px]">
        <img
          src={IMAGES.heroBanner.src}
          width={IMAGES.heroBanner.width}
          height={IMAGES.heroBanner.height}
          alt={IMAGES.heroBanner.alt}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
        />

        <div className="sm-hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-[640px]">
            <h1 className="sm-heading text-[clamp(32px,3.7vw,54px)] text-white drop-shadow-[0_1px_18px_rgba(5,27,51,0.38)]">
              Engenharia de SST, perícias e psicologia{' '}
              <em className="text-[#E5A429]">em Feira de Santana.</em>
            </h1>

            <p className="sm-answer-block mt-6 max-w-[56ch] text-[clamp(16px,1.35vw,18px)] leading-[1.68] text-[#D3DFEB]">
              A Souza &amp; Macedo elabora PGR, PCMSO, LTCAT e laudos de insalubridade e
              periculosidade, presta suporte técnico jurídico em perícias trabalhistas e
              realiza avaliações psicológicas presenciais em Feira de Santana e região.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contato"
                id="hero-cta-proposta"
                className="sm-btn bg-[#D49520] px-7 py-4 text-[14.5px] font-bold text-[#051B33] hover:bg-[#E5A429]"
              >
                Solicitar proposta técnica
              </Link>

              <a
                id="hero-cta-whatsapp"
                href={buildWhatsAppUrl(
                  'Olá. Vim pelo site da Souza & Macedo e gostaria de conversar sobre um atendimento.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-btn border-[1.5px] border-white/60 bg-white/5 px-6 py-3.5 text-[14.5px] font-semibold text-white hover:border-[#E5A429] hover:bg-white/10"
              >
                <MessageCircle className="h-[18px] w-[18px] text-[#E5A429]" aria-hidden="true" />
                <span>Falar no WhatsApp ({BRAND.whatsappPrimary.display})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-[#DFE6EE] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-3 text-[13.5px] font-semibold text-[#082A4D]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F3F6FA] text-[#C98A1C]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="leading-[1.35]">{item.text}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
