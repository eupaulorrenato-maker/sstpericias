import React from 'react'
import { MessageCircle } from 'lucide-react'
import { BRAND, buildWhatsAppUrl } from '../data/siteData'

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      id="floating-whatsapp-button"
      href={buildWhatsAppUrl(
        'Olá. Vim pelo site da Souza & Macedo e gostaria de mais informações.',
        BRAND.whatsappPrimary.digits,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp ${BRAND.whatsappPrimary.display}`}
      title={`WhatsApp ${BRAND.whatsappPrimary.display}`}
      className="group fixed bottom-4 right-4 z-50 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_rgba(8,42,77,0.3)] transition-transform duration-200 hover:scale-105 sm:bottom-7 sm:right-7 sm:h-[64px] sm:w-[64px]"
    >
      <MessageCircle className="h-7 w-7 fill-white/15 stroke-[2.2]" aria-hidden="true" />
      <span className="pointer-events-none absolute right-[74px] hidden whitespace-nowrap rounded-lg bg-[#082A4D] px-3.5 py-2 text-[12.5px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
        WhatsApp {BRAND.whatsappPrimary.display}
      </span>
    </a>
  )
}
