import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { SolutionsHubPage } from './pages/SolutionsHubPage'
import { SstPage } from './pages/SstPage'
import { PericiasPage } from './pages/PericiasPage'
import { PsychologyPage } from './pages/PsychologyPage'
import { BlogPage } from './pages/BlogPage'
import { ArticleDetailPage } from './pages/ArticleDetailPage'
import { FaqPage } from './pages/FaqPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const AppRoutes: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1B2D44]">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/solucoes" element={<SolutionsHubPage />} />
          <Route path="/solucoes/engenharia-sst" element={<SstPage />} />
          <Route path="/solucoes/pericias-trabalhistas" element={<PericiasPage />} />
          <Route path="/solucoes/avaliacoes-psicologicas" element={<PsychologyPage />} />
          <Route path="/artigos" element={<BlogPage />} />
          <Route path="/artigos/:slug" element={<ArticleDetailPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
