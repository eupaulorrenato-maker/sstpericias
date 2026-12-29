import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getContactSeo } from '../data/seoSchema'
import { BRAND, buildWhatsAppUrl } from '../data/siteData'

const SERVICE_OPTIONS = [
  'Programas e laudos de SST (PGR, PCMSO, LTCAT, NRs e eSocial)',
  'Laudos de insalubridade e periculosidade',
  'Suporte técnico jurídico e perícias trabalhistas',
  'Avaliações psicossociais ocupacionais (NR-01, NR-10, NR-33 e NR-35)',
  'Avaliação psicológica clínica ou porte de arma de fogo',
  'Palestras e SIPAT',
]

export const ContactPage: React.FC = () => {
  const seo = getContactSeo()
  const [nome, setNome] = useState('')
  const [perfil, setPerfil] = useState<'Empresa' | 'Advogado(a)' | 'Atendimento individual'>('Empresa')
  const [servico, setServico] = useState(SERVICE_OPTIONS[0])
  const [mensagem, setMensagem] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim()) {
      setErrorMsg('Informe seu nome ou o nome da empresa para iniciar o atendimento.')
      return
    }
    setErrorMsg('')

    const texto = [
      'Olá, Souza & Macedo. Gostaria de solicitar um atendimento ou orçamento:',
      `• Nome: ${nome.trim()}`,
      `• Perfil: ${perfil}`,
      `• Interesse: ${servico}`,
      mensagem.trim() ? `• Detalhes: ${mensagem.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const url = buildWhatsAppUrl(texto, BRAND.whatsappPrimary.digits)
    setSubmittedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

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
                  Contato e orçamento
                </li>
              </ol>
            </nav>

            <h1 className="sm-heading mt-5 max-w-[22ch] text-[clamp(30px,3.6vw,48px)] text-white">
              Fale com a Souza &amp; Macedo <em>e solicite sua proposta</em>
            </h1>
            <p className="sm-answer-block mt-4 max-w-[60ch] text-[15.5px] leading-[1.68] text-[#C9D8E7]">
              Atendimento presencial para empresas, advogados e avaliações psicológicas em{' '}
              {BRAND.region}. Envie sua solicitação pelo formulário ou fale diretamente pelo
              WhatsApp.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-[22px] border border-[#DFE6EE] bg-white p-6 sm:p-7">
                  <h2 className="text-[18px] font-extrabold text-[#082A4D]">
                    Canais diretos de atendimento
                  </h2>
                  <div className="mt-5 space-y-4">
                    <a
                      href={buildWhatsAppUrl(
                        'Olá. Gostaria de solicitar uma proposta com a Souza & Macedo.',
                        BRAND.whatsappPrimary.digits,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-[14px] border border-[#DFE6EE] bg-[#F8FAFC] p-4 transition-colors hover:border-[#D49520]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#082A4D] text-[#E5A429]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12px] font-bold text-[#B57B14]">
                          WhatsApp principal
                        </p>
                        <p className="text-[16px] font-extrabold text-[#082A4D]">
                          {BRAND.whatsappPrimary.display}
                        </p>
                      </div>
                    </a>

                    <a
                      href={buildWhatsAppUrl(
                        'Olá. Gostaria de falar com a equipe da Souza & Macedo.',
                        BRAND.whatsappSecondary.digits,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-[14px] border border-[#DFE6EE] bg-[#F8FAFC] p-4 transition-colors hover:border-[#D49520]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#F3F6FA] text-[#082A4D]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12px] font-bold text-[#55667B]">
                          Telefone e WhatsApp
                        </p>
                        <p className="text-[16px] font-extrabold text-[#082A4D]">
                          {BRAND.whatsappSecondary.display}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="rounded-[22px] border border-[#DFE6EE] bg-white p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C98A1C]" aria-hidden="true" />
                    <address className="not-italic">
                      <h2 className="text-[17px] font-extrabold text-[#082A4D]">
                        Endereço presencial
                      </h2>
                      <p className="mt-2 text-[14.5px] font-semibold text-[#1B2D44]">
                        {BRAND.streetAddress}
                      </p>
                      <p className="text-[14px] text-[#55667B]">
                        {BRAND.city}, {BRAND.state}
                      </p>
                      <p className="mt-2 text-[13.5px] text-[#55667B]">
                        Vistorias técnicas, acompanhamento de perícias e atendimentos
                        presenciais em {BRAND.region}.
                      </p>
                    </address>
                  </div>
                </div>

                <div className="rounded-[22px] border border-[#DFE6EE] bg-[#FAF6F0] p-6">
                  <h2 className="text-[15.5px] font-extrabold text-[#082A4D]">
                    O que enviar para agilizar seu orçamento
                  </h2>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[#42556B]">
                    <li>
                      <strong className="text-[#082A4D]">Empresas:</strong> ramo de
                      atividade, cidade e documentos ou treinamentos desejados.
                    </li>
                    <li>
                      <strong className="text-[#082A4D]">Advogados:</strong> fase da
                      perícia (quesitos, vistoria in loco ou impugnação) e prazo.
                    </li>
                    <li>
                      <strong className="text-[#082A4D]">Psicologia:</strong> modalidade
                      (psicossocial NR, clínica ou porte de arma de fogo).
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Form Card */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] bg-[#082A4D] p-7 text-white shadow-[0_24px_50px_rgba(8,42,77,0.22)] sm:p-9">
                  <h2 className="text-[24px] font-extrabold text-white">
                    Solicitar proposta ou agendamento
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#C2D2E2]">
                    Preencha os campos abaixo para iniciar o atendimento já estruturado no
                    WhatsApp comercial {BRAND.whatsappPrimary.display}.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="page-contato-nome"
                          className="mb-1.5 block text-[12.5px] font-semibold text-[#D6E2EE]"
                        >
                          Seu nome ou empresa *
                        </label>
                        <input
                          id="page-contato-nome"
                          type="text"
                          required
                          value={nome}
                          onChange={(e) => {
                            setNome(e.target.value)
                            if (errorMsg) setErrorMsg('')
                          }}
                          placeholder="Seu nome completo ou razão social"
                          className="min-h-[48px] w-full rounded-[10px] border border-white/15 bg-white px-4 py-3 text-[16px] text-[#082A4D] sm:text-[14px] placeholder:text-[#6B7C90]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="page-contato-perfil"
                          className="mb-1.5 block text-[12.5px] font-semibold text-[#D6E2EE]"
                        >
                          Perfil do atendimento
                        </label>
                        <select
                          id="page-contato-perfil"
                          value={perfil}
                          onChange={(e) =>
                            setPerfil(
                              e.target.value as
                                | 'Empresa'
                                | 'Advogado(a)'
                                | 'Atendimento individual',
                            )
                          }
                          className="min-h-[48px] w-full rounded-[10px] border border-white/15 bg-white px-4 py-3 text-[16px] text-[#082A4D] sm:text-[14px]"
                        >
                          <option value="Empresa">Empresa</option>
                          <option value="Advogado(a)">Advogado(a) ou jurídico</option>
                          <option value="Atendimento individual">Atendimento individual</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="page-contato-servico"
                        className="mb-1.5 block text-[12.5px] font-semibold text-[#D6E2EE]"
                      >
                        Serviço de interesse
                      </label>
                      <select
                        id="page-contato-servico"
                        value={servico}
                        onChange={(e) => setServico(e.target.value)}
                        className="min-h-[48px] w-full rounded-[10px] border border-white/15 bg-white px-4 py-3 text-[16px] text-[#082A4D] sm:text-[14px]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="page-contato-mensagem"
                        className="mb-1.5 block text-[12.5px] font-semibold text-[#D6E2EE]"
                      >
                        Detalhes da demanda (opcional)
                      </label>
                      <textarea
                        id="page-contato-mensagem"
                        rows={4}
                        value={mensagem}
                        onChange={(e) => setMensagem(e.target.value)}
                        placeholder="Informe cidade, tipo de programa ou laudo, fase da perícia ou modalidade da avaliação psicológica"
                        className="w-full resize-none rounded-[10px] border border-white/15 bg-white px-4 py-3 text-[16px] text-[#082A4D] placeholder:text-[#6B7C90] sm:text-[14px]"
                      />
                    </div>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-[10px] border border-[#F59E0B]/60 bg-[#3B2608]/70 px-4 py-3 text-[13px] font-semibold text-[#FDE68A]"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="sm-btn w-full bg-[#D49520] px-6 py-4 text-[14px] font-extrabold uppercase tracking-[0.07em] text-[#051B33] hover:bg-[#E5A429]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar solicitação pelo WhatsApp</span>
                    </button>

                    <p className="text-[12px] leading-[1.55] text-[#B7C9DC]">
                      Seus dados seguem diretamente para o WhatsApp comercial da Souza &amp;
                      Macedo, sem armazenamento em banco de dados. Leia nossa{' '}
                      <Link
                        to="/privacidade"
                        className="font-semibold text-[#E5A429] underline hover:text-white"
                      >
                        Política de privacidade
                      </Link>
                      .
                    </p>

                    {submittedUrl && (
                      <div
                        role="status"
                        className="flex items-start gap-2.5 rounded-[10px] border border-[#E5A429]/40 bg-white/8 p-3.5 text-[13px] text-[#E6EFF8]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A429]"
                          aria-hidden="true"
                        />
                        <p>
                          Mensagem pronta. Se o WhatsApp não abriu automaticamente,{' '}
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#E5A429] underline"
                          >
                            clique aqui para iniciar a conversa
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
