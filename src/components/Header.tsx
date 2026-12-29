import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

const SOLUTION_LINKS = [
  {
    label: 'Engenharia de Segurança e SST',
    desc: 'PGR, PCMSO, LTCAT, laudos, NRs, eSocial e SIPAT',
    to: '/solucoes/engenharia-sst',
  },
  {
    label: 'Perícias trabalhistas e suporte jurídico',
    desc: 'Quesitos, acompanhamento in loco e impugnação de laudos',
    to: '/solucoes/pericias-trabalhistas',
  },
  {
    label: 'Avaliações psicológicas',
    desc: 'Psicossociais (NR-01 a NR-35), clínicas e porte de arma',
    to: '/solucoes/avaliacoes-psicologicas',
  },
]

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSolutionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setSolutionsOpen(false)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#082A4D] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_rgba(5,27,51,0.34)]' : 'border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[86px] sm:px-8 lg:h-[96px]">
        <Link
          to="/"
          id="nav-brand-logo"
          aria-label="Souza & Macedo | Engenharia e Psicologia, Página inicial"
          className="rounded-md"
        >
          <BrandLogo variant="dark-bg" showSubtitle compact />
        </Link>

        {/* Desktop Multi-Page Navigation matching corporate reference */}
        <nav aria-label="Navegação principal" className="hidden xl:flex items-center">
          <ul className="flex items-center">
            <li className="flex items-center">
              <Link
                to="/"
                className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                Início
              </Link>
            </li>

            <li className="flex items-center">
              <span aria-hidden="true" className="mx-4 h-3.5 w-px bg-white/20" />
              <Link
                to="/sobre"
                className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/sobre') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                Sobre
              </Link>
            </li>

            {/* Dropdown Soluções */}
            <li ref={dropdownRef} className="relative flex items-center">
              <span aria-hidden="true" className="mx-4 h-3.5 w-px bg-white/20" />
              <button
                type="button"
                id="nav-solucoes-trigger"
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
                onClick={() => setSolutionsOpen((prev) => !prev)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/solucoes') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                <span>Soluções</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    solutionsOpen ? 'rotate-180 text-[#E5A429]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {solutionsOpen && (
                <div className="absolute left-4 top-[calc(100%+10px)] w-[360px] overflow-hidden rounded-[18px] border border-[#DFE6EE] bg-white p-2 text-[#082A4D] shadow-[0_24px_50px_rgba(5,27,51,0.28)]">
                  {SOLUTION_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-[12px] px-4 py-3 transition-colors hover:bg-[#F3F6FA]"
                    >
                      <span className="block text-[14px] font-bold text-[#082A4D]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-[#55667B]">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-[#E6ECF2] pt-1">
                    <Link
                      to="/solucoes"
                      className="block rounded-[10px] px-4 py-2.5 text-[13px] font-bold text-[#B57B14] transition-colors hover:bg-[#FBF4E4]"
                    >
                      Ver visão geral de todas as soluções →
                    </Link>
                  </div>
                </div>
              )}
            </li>

            <li className="flex items-center">
              <span aria-hidden="true" className="mx-4 h-3.5 w-px bg-white/20" />
              <Link
                to="/artigos"
                className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/artigos') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                Blog
              </Link>
            </li>

            <li className="flex items-center">
              <span aria-hidden="true" className="mx-4 h-3.5 w-px bg-white/20" />
              <Link
                to="/faq"
                className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/faq') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                FAQ
              </Link>
            </li>

            <li className="flex items-center">
              <span aria-hidden="true" className="mx-4 h-3.5 w-px bg-white/20" />
              <Link
                to="/contato"
                className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#E5A429] ${
                  isActive('/contato') ? 'text-[#E5A429]' : 'text-white/90'
                }`}
              >
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        {/* Desktop Primary CTA -> opens dedicated Contact page */}
        <div className="hidden xl:flex items-center">
          <Link
            to="/contato"
            id="header-cta-proposta"
            className="sm-btn bg-[#D49520] px-6 py-3.5 text-[12.5px] font-extrabold uppercase tracking-[0.07em] text-[#051B33] hover:bg-[#E5A429]"
          >
            Solicitar proposta
          </Link>
        </div>

        {/* Tablet/Mobile Trigger */}
        <div className="flex items-center gap-3 xl:hidden">
          <Link
            to="/contato"
            className="hidden min-h-[44px] items-center rounded-[8px] bg-[#D49520] px-4 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#051B33] transition-colors hover:bg-[#E5A429] sm:inline-flex"
          >
            Proposta
          </Link>
          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#E5A429] hover:text-[#E5A429]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with real page links */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#06203B] px-5 pb-6 pt-4 xl:hidden">
          <nav aria-label="Menu mobile">
            <ul className="flex flex-col divide-y divide-white/10">
              <li>
                <Link
                  to="/"
                  className="flex min-h-[46px] items-center text-[15px] font-semibold text-white hover:text-[#E5A429]"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre"
                  className="flex min-h-[46px] items-center text-[15px] font-semibold text-white hover:text-[#E5A429]"
                >
                  Sobre a Souza &amp; Macedo
                </Link>
              </li>
              <li className="py-2">
                <p className="py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5A429]">
                  Soluções
                </p>
                <div className="space-y-1 pl-3">
                  {SOLUTION_LINKS.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      className="flex min-h-[44px] items-center text-[14.5px] font-medium text-white/90 hover:text-[#E5A429]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                  <Link
                    to="/solucoes"
                    className="flex min-h-[44px] items-center text-[13.5px] font-bold text-[#E5A429]"
                  >
                    Ver todas as soluções
                  </Link>
                </div>
              </li>
              <li>
                <Link
                  to="/artigos"
                  className="flex min-h-[46px] items-center text-[15px] font-semibold text-white hover:text-[#E5A429]"
                >
                  Blog e artigos técnicos
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="flex min-h-[46px] items-center text-[15px] font-semibold text-white hover:text-[#E5A429]"
                >
                  Perguntas frequentes
                </Link>
              </li>
              <li>
                <Link
                  to="/contato"
                  className="flex min-h-[46px] items-center text-[15px] font-semibold text-white hover:text-[#E5A429]"
                >
                  Contato
                </Link>
              </li>
            </ul>
            <Link
              to="/contato"
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-[#D49520] text-[13px] font-extrabold uppercase tracking-[0.07em] text-[#051B33]"
            >
              Solicitar proposta
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
