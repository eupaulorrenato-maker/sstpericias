import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { getSeoForPathname } from '../data/seoSchema'

export const NotFoundPage: React.FC = () => {
  const seo = getSeoForPathname('/404')

  return (
    <>
      <SeoHead meta={seo} />
      <main className="bg-[#F3F6FA] py-24">
        <div className="mx-auto max-w-[720px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#B57B14]">
            Erro 404
          </p>
          <h1 className="sm-heading mt-3 text-[clamp(28px,3.2vw,40px)] text-[#082A4D]">
            Página não encontrada
          </h1>
          <p className="mt-4 text-[15.5px] leading-[1.68] text-[#55667B]">
            O endereço acessado não existe ou foi alterado. Volte à página inicial ou
            consulte nossos artigos técnicos.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="sm-btn bg-[#082A4D] px-6 py-3.5 text-[14px] text-white hover:bg-[#103A66]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao início</span>
            </Link>
            <Link
              to="/artigos"
              className="sm-btn border-[1.5px] border-[#082A4D] bg-white px-6 py-3.5 text-[14px] text-[#082A4D] hover:bg-[#082A4D] hover:text-white"
            >
              Ver artigos técnicos
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
