# Souza & Macedo | Engenharia e Psicologia

Site institucional multi-página desenvolvido em **React + Vite + TypeScript + Tailwind CSS v4** com pré-renderização estática (**SSG**) para máxima performance e indexação em **SEO, SEO Local e GEO**.

- **Domínio oficial:** `https://souzamacedosst.com.br`
- **Atuação:** SST, Perícias Trabalhistas e Avaliações Psicológicas em Feira de Santana e região (BA)
- **Responsáveis técnicos:** Wilden Matos Macedo (`CREA 75047`) e Tayla Souza Macedo (`CRP 03/7301`)

## Rotas pré-renderizadas (SSG)

- `/` — Página inicial institucional
- `/sobre` — Sobre a empresa, responsáveis técnicos e atendimento presencial
- `/solucoes` — Hub geral de soluções
- `/solucoes/engenharia-sst` — PGR, PCMSO, LTCAT, Insalubridade, Periculosidade, NRs, eSocial e SIPAT
- `/solucoes/pericias-trabalhistas` — Suporte técnico jurídico, quesitos, acompanhamento in loco e impugnação de laudos
- `/solucoes/avaliacoes-psicologicas` — Avaliações psicossociais (NR-01, NR-10, NR-33 e NR-35), clínicas e porte de arma de fogo
- `/artigos` e `/artigos/:slug` — Blog e artigos técnicos
- `/faq` — Perguntas frequentes por área
- `/contato` — Solicitação de orçamento e canais oficiais
- `/privacidade` — Política de privacidade (LGPD)

## Comandos locais

```bash
npm install
npm run dev
npm run build
```

## Deploy na Vercel

O projeto já está pronto para importação direta na Vercel via [vercel.json](./vercel.json) (`buildCommand: "npm run build"`, `outputDirectory: "dist"`, `cleanUrls: true`, `trailingSlash: false` e headers de segurança HTTP).
