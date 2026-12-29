import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, buildWhatsAppUrl } from '../data/siteData'
import { BrandLogo } from './BrandLogo'

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const FOOTER_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Sobre a Souza & Macedo', to: '/sobre' },
  { label: 'Engenharia de Segurança e SST', to: '/solucoes/engenharia-sst' },
  { label: 'Perícias trabalhistas e suporte jurídico', to: '/solucoes/pericias-trabalhistas' },
  { label: 'Avaliações psicológicas', to: '/solucoes/avaliacoes-psicologicas' },
  { label: 'Artigos técnicos', to: '/artigos' },
  { label: 'Perguntas frequentes', to: '/faq' },
  { label: 'Contato e orçamento', to: '/contato' },
  { label: 'Política de privacidade (LGPD)', to: '/privacidade' },
]

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#062038] text-white">
      <div className="h-[4px] w-full bg-[#D49520]" />

      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link to="/" aria-label={BRAND.fullName} className="inline-block">
              <BrandLogo variant="dark-bg" showSubtitle />
            </Link>

            <p className="mt-6 max-w-[44ch] text-[14.5px] leading-[1.7] text-[#C5D3E3]">
              Unimos Engenharia de Segurança do Trabalho e Psicologia para oferecer
              soluções técnicas em SST, perícias trabalhistas e avaliações psicológicas,
              ajudando empresas e advogados a reduzir riscos trabalhistas, manter
              conformidade com as normas e promover saúde e segurança no trabalho.
            </p>

            <p className="mt-4 text-[13.5px] font-semibold text-[#E5A429]">
              {BRAND.experienceLabel} cuidando de empresas e pessoas.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Souza & Macedo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E5A429] hover:text-[#E5A429]"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Souza & Macedo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E5A429] hover:text-[#E5A429]"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[13.5px] font-bold uppercase tracking-[0.12em] text-white">
              Navegue
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-[#D49520]" />
            <ul className="mt-5 divide-y divide-white/10">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="block py-2 text-[14px] text-[#C5D3E3] transition-colors hover:text-[#E5A429]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-[13.5px] font-bold uppercase tracking-[0.12em] text-white">
              Contato
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-[#D49520]" />

            <div className="mt-5 space-y-3 text-[14.5px] text-[#C5D3E3]">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 transition-colors hover:text-[#E5A429]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#E5A429]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-white">{BRAND.whatsappPrimary.display}</strong>{' '}
                  <span className="text-[12.5px] text-[#9FB3C8]">(WhatsApp principal)</span>
                </span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Olá. Gostaria de falar com a equipe da Souza & Macedo.',
                  BRAND.whatsappSecondary.digits,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 transition-colors hover:text-[#E5A429]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E5A429]" aria-hidden="true" />
                <span className="font-semibold text-white">{BRAND.whatsappSecondary.display}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 transition-colors hover:text-[#E5A429]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#E5A429]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>

            <h3 className="mt-8 text-[13.5px] font-bold uppercase tracking-[0.12em] text-white">
              Endereço e abrangência
            </h3>
            <div className="mt-3 h-[2px] w-10 bg-[#D49520]" />

            <address className="mt-4 flex items-start gap-3 not-italic text-[14px] leading-[1.65] text-[#C5D3E3]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E5A429]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">
                  {BRAND.city}, {BRAND.state}
                </p>
                <p>{BRAND.streetAddress}</p>
                <p className="mt-1 text-[13px] text-[#9FB3C8]">
                  Atendimento presencial para {BRAND.region}
                </p>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pb-16 pt-6 text-[12.5px] text-[#9FB3C8] sm:flex-row sm:items-center sm:pb-2 sm:pr-24">
          <p>© 2026 {BRAND.fullName}. Todos os direitos reservados.</p>
          <p className="font-medium text-[#C5D3E3]">CREA 75047 · CRP 03/7301</p>
        </div>
      </div>
    </footer>
  )
}
