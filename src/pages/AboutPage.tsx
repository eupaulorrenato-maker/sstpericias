import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getAboutSeo } from '../data/seoSchema'
import { BRAND, CREDENTIALS_GRID, IMAGES, TEAM_MEMBERS, buildWhatsAppUrl } from '../data/siteData'

const PILLARS = [
  {
    number: '01',
    title: 'Reduzir riscos trabalhistas',
    description:
      'Atuação preventiva em SST e suporte técnico preciso em perícias judiciais para evitar passivos evitáveis e sustentar decisões técnicas com lastro nas NRs.',
  },
  {
    number: '02',
    title: 'Manter conformidade com as normas',
    description:
      'Documentação coerente entre PGR, PCMSO, LTCAT, laudos de insalubridade e periculosidade e eventos de SST no eSocial, sempre sob registro profissional ativo.',
  },
  {
    number: '03',
    title: 'Promover saúde e segurança no trabalho',
    description:
      'Integração prática entre Engenharia de Segurança do Trabalho e Psicologia para cuidar das condições físicas do ambiente e do equilíbrio psicossocial das equipes.',
  },
]

export const AboutPage: React.FC = () => {
  const seo = getAboutSeo()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-white">
        {/* Hero */}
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
                  Sobre a Souza &amp; Macedo
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="sm-heading text-[clamp(30px,3.6vw,48px)] text-white">
                  Engenharia de Segurança e Psicologia{' '}
                  <em className="text-[#E5A429]">cuidando de empresas e pessoas</em>
                </h1>
                <p className="sm-answer-block mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#D3DFEB]">
                  Com mais de 10 anos de experiência, a Souza &amp; Macedo une Engenharia de
                  Segurança do Trabalho e Psicologia em Feira de Santana e região para
                  entregar um trabalho técnico, ético e comprometido com resultados.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[22px] border border-white/15">
                  <img
                    src={IMAGES.aboutDesk.src}
                    width={IMAGES.aboutDesk.width}
                    height={IMAGES.aboutDesk.height}
                    alt={IMAGES.aboutDesk.alt}
                    fetchPriority="high"
                    decoding="sync"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Institutional Pillars */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Nosso propósito técnico
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                Como ajudamos empresas, advogados <em>e pessoas</em>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="rounded-[22px] border border-[#DFE6EE] bg-[#F8FAFC] p-7"
                >
                  <span className="text-[28px] font-extrabold text-[#C98A1C]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 text-[19px] font-extrabold text-[#082A4D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#42556B]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Professionals */}
        <section className="bg-[#F3F6FA] py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
                Responsáveis técnicos
              </p>
              <h2 className="sm-heading mt-3 text-[clamp(26px,3.2vw,40px)] text-[#082A4D]">
                Profissionais com registros ativos <em>no CREA e no CRP</em>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DFE6EE] bg-white"
                >
                  <div className="flex flex-col gap-5 border-b border-[#DFE6EE] bg-[#082A4D] p-7 text-white sm:flex-row sm:items-center">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        width={96}
                        height={96}
                        alt={`${member.name}, ${member.role}`}
                        loading="lazy"
                        decoding="async"
                        className="h-24 w-24 shrink-0 rounded-[18px] border-2 border-[#E5A429]/60 object-cover"
                      />
                    ) : (
                      <div
                        aria-label={`Espaço reservado para foto profissional de ${member.name}`}
                        className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-[18px] border border-[#E5A429]/45 bg-[#0F355C] text-center"
                      >
                        <span className="text-[24px] font-extrabold text-[#E5A429]">
                          {member.initials}
                        </span>
                        <span className="mt-1 text-[11px] font-semibold text-white/70">
                          {member.area}
                        </span>
                      </div>
                    )}

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D49520]/18 px-3 py-1 text-[12px] font-bold text-[#F5C55C]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {member.registry}
                      </span>
                      <h3 className="mt-2.5 text-[22px] font-extrabold text-white">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#C9D8E7]">{member.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="text-[14.5px] leading-[1.7] text-[#42556B]">
                        {member.summary}
                      </p>
                      <div className="mt-6 space-y-2.5">
                        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#B57B14]">
                          Formação e registro
                        </p>
                        {member.education.map((edu) => (
                          <div
                            key={edu}
                            className="flex items-start gap-2.5 text-[14px] font-semibold text-[#082A4D]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A1C]"
                              aria-hidden="true"
                            />
                            <span>{edu}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E6ECF2] pt-5">
                      <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#55667B]">
                        Especialidades
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {member.specialties.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-[8px] border border-[#DFE6EE] bg-[#F3F6FA] px-3 py-1.5 text-[12px] font-semibold text-[#082A4D]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Credentials Band */}
        <section className="bg-[#061D35] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
              {CREDENTIALS_GRID.map((cell) => (
                <div
                  key={cell.index}
                  className="border-b border-white/10 px-6 py-8 md:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
                >
                  <span className="text-[12px] font-bold tracking-[0.22em] text-[#E5A429]">
                    {cell.index}
                  </span>
                  <p className="mt-3 text-[32px] font-extrabold text-[#E5A429]">
                    {cell.highlight}
                  </p>
                  <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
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

        {/* Address & Regional Coverage */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="rounded-[24px] border border-[#DFE6EE] bg-[#F8FAFC] p-7 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FBF4E4] px-3.5 py-1.5 text-[12px] font-bold text-[#8E5D0D]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Atendimento presencial
                  </span>
                  <h2 className="sm-heading mt-4 text-[clamp(24px,2.8vw,34px)] text-[#082A4D]">
                    Feira de Santana <em>e região</em>
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#42556B]">
                    Nosso escritório e sala de atendimento ficam localizados na{' '}
                    <strong className="text-[#082A4D]">{BRAND.fullAddress}</strong>.
                    Realizamos vistorias técnicas nas instalações das empresas,
                    acompanhamento de perícias in loco e atendimentos agendados.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to="/contato"
                      className="sm-btn bg-[#082A4D] px-6 py-3.5 text-[14px] text-white hover:bg-[#103A66]"
                    >
                      Ir para a página de contato
                    </Link>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-btn border-[1.5px] border-[#082A4D] bg-white px-5 py-3 text-[14px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      <span>WhatsApp {BRAND.whatsappPrimary.display}</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#DFE6EE] bg-white p-6 lg:col-span-5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#B57B14]">
                    Acesse nossas soluções
                  </p>
                  <ul className="mt-4 divide-y divide-[#EEF2F6] text-[14.5px] font-bold text-[#082A4D]">
                    <li>
                      <Link
                        to="/solucoes/engenharia-sst"
                        className="group flex items-center justify-between py-3.5 hover:text-[#B57B14]"
                      >
                        <span>Engenharia de SST (PGR, PCMSO, LTCAT)</span>
                        <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/solucoes/pericias-trabalhistas"
                        className="group flex items-center justify-between py-3.5 hover:text-[#B57B14]"
                      >
                        <span>Suporte técnico jurídico e perícias</span>
                        <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/solucoes/avaliacoes-psicologicas"
                        className="group flex items-center justify-between py-3.5 hover:text-[#B57B14]"
                      >
                        <span>Avaliações psicológicas</span>
                        <ArrowRight className="sm-arrow h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                      </Link>
                    </li>
                  </ul>
                  <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] text-[#55667B]">
                    <ShieldCheck className="h-4 w-4 text-[#C98A1C]" aria-hidden="true" />
                    CREA 75047 · CRP 03/7301
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
