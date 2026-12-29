import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { getPrivacySeo } from '../data/seoSchema'
import { BRAND, buildWhatsAppUrl } from '../data/siteData'

export const PrivacyPage: React.FC = () => {
  const seo = getPrivacySeo()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-white">
        <section className="bg-[#082A4D] py-14 text-white lg:py-16">
          <div className="mx-auto max-w-[920px] px-5 sm:px-8">
            <nav aria-label="Navegação estrutural" className="text-[13px] text-[#C9D8E7]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#E5A429]">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#E5A429]">
                  Política de privacidade
                </li>
              </ol>
            </nav>

            <h1 className="sm-heading mt-5 text-[clamp(28px,3.2vw,42px)] text-white">
              Política de privacidade e <em>LGPD</em>
            </h1>
            <p className="mt-3 text-[15px] text-[#C9D8E7]">
              Transparência sobre o tratamento de dados pessoais conforme a Lei Geral de
              Proteção de Dados (Lei nº 13.709/2018).
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-[920px] space-y-8 px-5 py-12 text-[15.5px] leading-[1.75] text-[#35495E] sm:px-8 lg:py-16">
          <section>
            <h2 className="text-[20px] font-extrabold text-[#082A4D]">
              1. Quais informações são coletadas neste site
            </h2>
            <p className="mt-3">
              Este site institucional não utiliza cookies de rastreamento publicitário nem
              armazena formulários em banco de dados próprio. Os dados preenchidos no
              formulário de solicitação (nome ou empresa, perfil, serviço de interesse e
              resumo da demanda) são usados exclusivamente para montar a mensagem que o
              próprio visitante decide enviar pelo WhatsApp oficial da {BRAND.shortName}.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-extrabold text-[#082A4D]">
              2. Finalidade do atendimento
            </h2>
            <p className="mt-3">
              As informações enviadas pelos canais oficiais de WhatsApp ({BRAND.whatsappPrimary.display}{' '}
              e {BRAND.whatsappSecondary.display}) são utilizadas exclusivamente para
              responder dúvidas técnicas, elaborar propostas comerciais e agendar vistorias,
              perícias ou avaliações psicológicas em {BRAND.region}.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-extrabold text-[#082A4D]">
              3. Sigilo técnico e profissional
            </h2>
            <p className="mt-3">
              Os atendimentos conduzidos pelos responsáveis técnicos seguem os deveres de
              sigilo profissional previstos pelo CREA (Engenharia de Segurança do Trabalho)
              e pelo Conselho Federal de Psicologia (CFP).
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-extrabold text-[#082A4D]">
              4. Direitos do titular e canal de contato
            </h2>
            <p className="mt-3">
              O titular pode solicitar esclarecimentos, atualização ou exclusão de dados
              tratados durante o atendimento comercial entrando em contato diretamente pelo
              WhatsApp{' '}
              <a
                href={buildWhatsAppUrl(
                  'Olá. Gostaria de falar sobre a Política de Privacidade (LGPD) da Souza & Macedo.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#082A4D] underline hover:text-[#B57B14]"
              >
                {BRAND.whatsappPrimary.display}
              </a>{' '}
              ou presencialmente na {BRAND.fullAddress}.
            </p>
          </section>
        </article>
      </main>
    </>
  )
}
