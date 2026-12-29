import heroBannerImg from '../assets/images/inspecao-seguranca-trabalho-industria.webp'
import aboutDeskImg from '../assets/images/mesa-engenharia-seguranca-trabalho.webp'
import articleHygieneImg from '../assets/images/medidor-higiene-ocupacional-industria.webp'
import articleForensicImg from '../assets/images/analise-tecnica-pericia-trabalhista.webp'
import articleIndustrialImg from '../assets/images/ambiente-industrial-seguranca-trabalho.webp'
import modulePsychologyImg from '../assets/images/consultorio-avaliacao-psicologica.webp'
import moduleColdChamberImg from '../assets/images/camara-fria-avaliacao-insalubridade.webp'

export const SITE_URL = 'https://souzamacedosst.com.br'
export const LAST_UPDATED_ISO = '2026-12-29'

export const BRAND = {
  shortName: 'Souza & Macedo',
  fullName: 'Souza & Macedo | Engenharia e Psicologia',
  subtitle: 'Engenharia de Segurança e Psicologia',
  pillarsLine: 'SST | Perícias | Avaliações Psicológicas',
  positioning: 'Suporte técnico para empresas e advogados',
  region: 'Feira de Santana e região',
  city: 'Feira de Santana',
  state: 'BA',
  streetAddress: 'Avenida Getúlio, Edifício Premier, Sala 1004',
  fullAddress: 'Avenida Getúlio, Edifício Premier, Sala 1004, Feira de Santana, BA',
  experienceLabel: 'Mais de 10 anos de experiência',
  instagramHandle: '@souza_e_macedo_sst',
  instagramUrl: 'https://instagram.com/souza_e_macedo_sst',
  whatsappPrimary: {
    display: '(75) 99188-1666',
    e164: '+55-75-99188-1666',
    digits: '5575991881666',
  },
  whatsappSecondary: {
    display: '(75) 99191-5501',
    e164: '+55-75-99191-5501',
    digits: '5575991915501',
  },
} as const

export function buildWhatsAppUrl(
  message = 'Olá. Gostaria de solicitar mais informações sobre os serviços da Souza & Macedo.',
  digits: string = BRAND.whatsappPrimary.digits,
) {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export const IMAGES = {
  heroBanner: {
    src: heroBannerImg,
    width: 1344,
    height: 756,
    alt: 'Profissionais de Engenharia de Segurança do Trabalho e Psicologia analisando documentos técnicos e equipamento de medição com vista para planta industrial',
  },
  aboutDesk: {
    src: aboutDeskImg,
    width: 960,
    height: 720,
    alt: 'Mesa de trabalho com decibelímetro calibrado, óculos de proteção e documentação de engenharia',
  },
  articleHygiene: {
    src: articleHygieneImg,
    width: 960,
    height: 540,
    alt: 'Equipamento calibrado de higiene ocupacional instalado em ambiente industrial',
  },
  articleForensic: {
    src: articleForensicImg,
    width: 960,
    height: 540,
    alt: 'Mesa de análise documental para elaboração de quesitos e revisão de laudos periciais',
  },
  articleIndustrial: {
    src: articleIndustrialImg,
    width: 960,
    height: 540,
    alt: 'Instalação industrial organizada com sinalização de segurança no piso',
  },
  modulePsychology: {
    src: modulePsychologyImg,
    width: 960,
    height: 540,
    alt: 'Consultório preparado para avaliações psicológicas ocupacionais, clínicas e porte de arma de fogo',
  },
  moduleColdChamber: {
    src: moduleColdChamberImg,
    width: 960,
    height: 540,
    alt: 'Porta de acesso a câmara fria industrial com painéis em aço inox',
  },
} as const

export interface BentoSolution {
  id: string
  number?: string
  title: string
  description: string
  chips: string[]
  footerTag: string
  ctaLabel: string
  route: string
  whatsappSubject: string
  variant: 'navy' | 'slate' | 'ice' | 'gold' | 'petrol' | 'ink'
  colSpan: 1 | 2
}

export const SOLUTIONS_BENTO: BentoSolution[] = [
  {
    id: 'sst-programas',
    number: '01',
    title: 'Engenharia de Segurança e Saúde no Trabalho',
    description:
      'Elaboramos o Programa de Gerenciamento de Riscos (PGR), o Programa de Controle Médico de Saúde Ocupacional (PCMSO) e o Laudo Técnico das Condições Ambientais do Trabalho (LTCAT) com foco em conformidade normativa e redução de riscos trabalhistas.',
    chips: ['PGR (NR-01)', 'PCMSO (NR-07)', 'LTCAT', 'Adequação às NRs e eSocial'],
    footerTag: 'Gestão de SST',
    ctaLabel: 'Ver página de SST',
    route: '/solucoes/engenharia-sst',
    whatsappSubject: 'Olá. Gostaria de solicitar uma proposta de SST (PGR, PCMSO, LTCAT e eSocial).',
    variant: 'navy',
    colSpan: 2,
  },
  {
    id: 'pericias-juridico',
    title: 'Suporte técnico jurídico e perícias trabalhistas',
    description:
      'Atuamos como assistentes técnicos para empresas e advogados em ações trabalhistas, elaborando quesitos direcionados, acompanhando a perícia no local e analisando laudos oficiais para manifestação ou impugnação.',
    chips: [
      'Quesitos estratégicos',
      'Acompanhamento in loco',
      'Análise e impugnação de laudos',
    ],
    footerTag: 'Empresas e advogados',
    ctaLabel: 'Ver suporte pericial',
    route: '/solucoes/pericias-trabalhistas',
    whatsappSubject: 'Olá. Preciso de suporte técnico jurídico em uma perícia trabalhista.',
    variant: 'slate',
    colSpan: 2,
  },
  {
    id: 'laudos-insalubridade',
    title: 'Laudos de insalubridade e periculosidade',
    description:
      'Avaliações técnicas presenciais fundamentadas na NR-15 e na NR-16 para caracterizar ou descaracterizar adicionais ocupacionais.',
    chips: ['Insalubridade (NR-15)', 'Periculosidade (NR-16)'],
    footerTag: 'Laudos técnicos',
    ctaLabel: 'Ver laudos NR-15 e NR-16',
    route: '/solucoes/engenharia-sst',
    whatsappSubject: 'Olá. Gostaria de informações sobre Laudos de Insalubridade e Periculosidade.',
    variant: 'ice',
    colSpan: 1,
  },
  {
    id: 'avaliacoes-psicossociais',
    title: 'Avaliações psicossociais ocupacionais',
    description:
      'Avaliações conduzidas por psicóloga com registro ativo para funções críticas e gestão de riscos psicossociais nas empresas.',
    chips: ['NR-01', 'NR-10', 'NR-33', 'NR-35'],
    footerTag: 'Psicologia ocupacional',
    ctaLabel: 'Ver avaliações psicossociais',
    route: '/solucoes/avaliacoes-psicologicas',
    whatsappSubject: 'Olá. Gostaria de informações sobre Avaliações Psicossociais (NR-01, NR-10, NR-33 e NR-35).',
    variant: 'gold',
    colSpan: 1,
  },
  {
    id: 'avaliacoes-psicologicas',
    title: 'Avaliações psicológicas clínicas e porte de arma de fogo',
    description:
      'Realizamos avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo sob responsabilidade técnica da psicóloga Tayla Souza Macedo (CRP 03/7301), seguindo as normas do Conselho Federal de Psicologia.',
    chips: ['Avaliações clínicas', 'Porte de arma de fogo', 'CRP 03/7301'],
    footerTag: 'Psicologia',
    ctaLabel: 'Ver avaliações psicológicas',
    route: '/solucoes/avaliacoes-psicologicas',
    whatsappSubject: 'Olá. Gostaria de agendar uma Avaliação Psicológica (clínica ou porte de arma de fogo).',
    variant: 'petrol',
    colSpan: 2,
  },
  {
    id: 'palestras-sipat',
    title: 'Palestras e SIPAT nas empresas',
    description:
      'Conduzimos palestras técnicas e ações da Semana Interna de Prevenção de Acidentes do Trabalho (SIPAT), unindo prevenção de acidentes e saúde emocional das equipes.',
    chips: ['Palestras técnicas', 'SIPAT', 'Saúde e segurança no trabalho'],
    footerTag: 'Engenharia e Psicologia',
    ctaLabel: 'Ver palestras e SIPAT',
    route: '/solucoes/engenharia-sst',
    whatsappSubject: 'Olá. Gostaria de solicitar uma proposta para Palestras ou SIPAT na minha empresa.',
    variant: 'ink',
    colSpan: 2,
  },
  {
    id: 'adequacao-nrs-esocial',
    title: 'Adequação às Normas Regulamentadoras e ao eSocial',
    description:
      'Revisamos a documentação ocupacional e orientamos o alinhamento às Normas Regulamentadoras (NRs) e aos eventos de SST no eSocial para prevenir inconsistências fiscais, previdenciárias e trabalhistas.',
    chips: ['Conformidade com as NRs', 'Eventos de SST no eSocial', 'Prevenção de passivos'],
    footerTag: 'Conformidade normativa',
    ctaLabel: 'Ver adequação às NRs',
    route: '/solucoes/engenharia-sst',
    whatsappSubject: 'Olá. Preciso adequar minha empresa às NRs e ao eSocial.',
    variant: 'ice',
    colSpan: 2,
  },
]

export interface SynergyItem {
  title: string
  description: string
  iconName: 'shield' | 'scale' | 'fileCheck' | 'building' | 'brain' | 'heart' | 'target' | 'users'
}

export const SYNERGY_ENGINEERING: SynergyItem[] = [
  {
    title: 'Programas e laudos de SST',
    description: 'PGR, PCMSO, LTCAT e laudos de insalubridade e periculosidade elaborados com vistoria presencial.',
    iconName: 'fileCheck',
  },
  {
    title: 'Suporte técnico jurídico',
    description: 'Quesitos estratégicos, acompanhamento de perícia in loco e análise ou impugnação de laudos periciais.',
    iconName: 'scale',
  },
  {
    title: 'Adequação às NRs e ao eSocial',
    description: 'Conformidade documental e técnica para reduzir riscos trabalhistas na rotina da empresa.',
    iconName: 'shield',
  },
  {
    title: 'Vivência prática em indústria',
    description: '17 anos de experiência em indústria aplicados ao diagnóstico real dos postos de trabalho.',
    iconName: 'building',
  },
]

export const SYNERGY_PSYCHOLOGY: SynergyItem[] = [
  {
    title: 'Avaliações psicossociais',
    description: 'Avaliações ocupacionais direcionadas às exigências da NR-01, NR-10, NR-33 e NR-35.',
    iconName: 'brain',
  },
  {
    title: 'Avaliações clínicas',
    description: 'Atendimento psicológico clínico realizado em consultório com sigilo e critérios técnicos do CFP.',
    iconName: 'heart',
  },
  {
    title: 'Porte de arma de fogo',
    description: 'Avaliação psicológica específica para porte de arma de fogo conduzida por psicóloga com CRP ativo.',
    iconName: 'target',
  },
  {
    title: 'Palestras e SIPAT',
    description: 'Encontros presenciais que conectam prevenção de riscos físicos e cuidado com a saúde emocional.',
    iconName: 'users',
  },
]

export interface AudienceComparisonRow {
  audience: string
  focus: string
  deliverables: string
  responsible: string
}

export const AUDIENCE_COMPARISON: AudienceComparisonRow[] = [
  {
    audience: 'Empresas e RH',
    focus: 'Conformidade legal e prevenção de riscos',
    deliverables: 'PGR, PCMSO, LTCAT, laudos NR-15/NR-16, eSocial, SIPAT e avaliações psicossociais',
    responsible: 'Engenharia (CREA 75047) e Psicologia (CRP 03/7301)',
  },
  {
    audience: 'Advogados e jurídico',
    focus: 'Sustentação técnica em perícias trabalhistas',
    deliverables: 'Quesitos estratégicos, acompanhamento in loco, análise e impugnação de laudos',
    responsible: 'Engenheiro de Segurança (CREA 75047)',
  },
  {
    audience: 'Atendimento individual',
    focus: 'Avaliação psicológica presencial',
    deliverables: 'Avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo',
    responsible: 'Psicóloga (CRP 03/7301)',
  },
]

export interface StackingModule {
  id: string
  badge: string
  title: string
  description: string
  steps?: string[]
  chips: string[]
  ctaLabel: string
  whatsappMessage: string
  surface: 'ice' | 'goldSoft' | 'slateTint' | 'cream'
  image: { src: string; width: number; height: number; alt: string }
  iconName: 'clipboard' | 'scale' | 'brain' | 'mapPin'
}

export const STACKING_MODULES: StackingModule[] = [
  {
    id: 'modulo-sst',
    badge: 'Engenharia e SST',
    title: 'Programas e laudos alinhados à rotina real da empresa',
    description:
      'A gestão de Segurança e Saúde no Trabalho da Souza & Macedo parte de visita técnica presencial ao ambiente de operação. Elaboramos PGR, PCMSO, LTCAT e laudos de insalubridade e periculosidade integrados às exigências das NRs e aos eventos de SST do eSocial.',
    chips: ['PGR e PCMSO', 'LTCAT', 'Insalubridade e periculosidade', 'NRs e eSocial'],
    ctaLabel: 'Solicitar proposta de SST',
    whatsappMessage: 'Olá. Gostaria de solicitar uma proposta para programas e laudos de SST.',
    surface: 'ice',
    image: IMAGES.articleHygiene,
    iconName: 'clipboard',
  },
  {
    id: 'modulo-pericias',
    badge: 'Perícias para advogados e empresas',
    title: 'Suporte técnico jurídico em todas as etapas da perícia',
    description:
      'O suporte técnico jurídico em perícias trabalhistas apoia advogados e empresas antes, durante e depois da diligência pericial. Nossa atuação segue um fluxo técnico direto, com linguagem clara para os autos:',
    steps: [
      'Estudo documental e elaboração de quesitos estratégicos ligados à função avaliada.',
      'Acompanhamento presencial da perícia in loco para conferir rotina, posto e EPIs.',
      'Análise técnica do laudo oficial e parecer fundamentado para manifestação ou impugnação.',
    ],
    chips: ['Quesitos estratégicos', 'Acompanhamento in loco', 'Análise e impugnação'],
    ctaLabel: 'Consultar suporte pericial',
    whatsappMessage: 'Olá. Preciso de suporte técnico jurídico para uma perícia trabalhista.',
    surface: 'goldSoft',
    image: IMAGES.articleForensic,
    iconName: 'scale',
  },
  {
    id: 'modulo-psicologia',
    badge: 'Psicologia · CRP 03/7301',
    title: 'Avaliações psicossociais, clínicas e porte de arma de fogo',
    description:
      'As avaliações psicológicas da Souza & Macedo atendem tanto empresas quanto demandas individuais em Feira de Santana e região. Realizamos avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35, avaliações clínicas e avaliação psicológica para porte de arma de fogo.',
    chips: ['NR-01, NR-10, NR-33 e NR-35', 'Avaliações clínicas', 'Porte de arma de fogo'],
    ctaLabel: 'Agendar avaliação psicológica',
    whatsappMessage: 'Olá. Gostaria de informações sobre Avaliações Psicológicas.',
    surface: 'slateTint',
    image: IMAGES.modulePsychology,
    iconName: 'brain',
  },
  {
    id: 'modulo-presencial',
    badge: 'Feira de Santana e região',
    title: 'Atendimento presencial próximo, palestras e SIPAT',
    description:
      'Atendemos presencialmente em Feira de Santana e região, com consultório e escritório na Avenida Getúlio, Edifício Premier, Sala 1004. Realizamos vistorias técnicas nas instalações dos clientes, acompanhamento de perícias, palestras e programação de SIPAT.',
    chips: ['Feira de Santana e região', 'Palestras e SIPAT', 'Edifício Premier, Sala 1004'],
    ctaLabel: 'Agendar atendimento presencial',
    whatsappMessage: 'Olá. Gostaria de conversar sobre atendimento presencial em Feira de Santana e região.',
    surface: 'cream',
    image: IMAGES.articleIndustrial,
    iconName: 'mapPin',
  },
]

export interface CredentialCell {
  index: string
  highlight: string
  label: string
  description: string
}

export const CREDENTIALS_GRID: CredentialCell[] = [
  {
    index: '01',
    highlight: '+10 anos',
    label: 'De experiência',
    description:
      'Mais de dez anos atuando em Segurança e Saúde no Trabalho, perícias e psicologia para empresas e pessoas.',
  },
  {
    index: '02',
    highlight: '17 anos',
    label: 'Vivência em indústria',
    description:
      'Experiência prática em ambientes industriais aplicada à elaboração de laudos, programas legais e perícias.',
  },
  {
    index: '03',
    highlight: 'CREA 75047',
    label: 'Engenharia ativa',
    description:
      'Engenheiro de Produção com pós-graduação em Engenharia de Segurança do Trabalho e registro ativo.',
  },
  {
    index: '04',
    highlight: 'CRP 03/7301',
    label: 'Psicologia ativa',
    description:
      'Psicóloga com registro ativo para avaliações psicossociais ocupacionais, clínicas e porte de arma de fogo.',
  },
  {
    index: '05',
    highlight: '2 áreas',
    label: 'Engenharia e Psicologia',
    description:
      'Atuação integrada que conecta conformidade normativa, prevenção de riscos trabalhistas e saúde emocional.',
  },
  {
    index: '06',
    highlight: 'Presencial',
    label: 'Feira de Santana e região',
    description:
      'Vistorias in loco, acompanhamento pericial e atendimento agendado no Edifício Premier, Sala 1004.',
  },
]

export interface TeamMember {
  id: string
  name: string
  role: string
  registry: string
  initials: string
  area: 'Engenharia' | 'Psicologia'
  education: string[]
  summary: string
  specialties: string[]
  knowsAbout: string[]
  /** Substitua por import da foto real assim que disponibilizada */
  photoUrl?: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'wilden-matos-macedo',
    name: 'Wilden Matos Macedo',
    role: 'Engenheiro de Segurança do Trabalho',
    registry: 'CREA 75047',
    initials: 'WM',
    area: 'Engenharia',
    education: [
      'Engenheiro de Produção',
      'Pós-graduação em Engenharia de Segurança do Trabalho',
      '17 anos de experiência em indústria',
    ],
    summary:
      'Responsável técnico pelas frentes de Engenharia de Segurança do Trabalho, elaboração de programas e laudos ocupacionais (PGR, PCMSO, LTCAT, insalubridade e periculosidade), adequação às NRs e ao eSocial e suporte técnico jurídico em perícias trabalhistas.',
    specialties: [
      'PGR, PCMSO e LTCAT',
      'Insalubridade e periculosidade',
      'Perícias trabalhistas e quesitos',
      'NRs, eSocial e SIPAT',
    ],
    knowsAbout: [
      'Engenharia de Segurança do Trabalho',
      'Programa de Gerenciamento de Riscos (PGR)',
      'LTCAT',
      'Laudos de Insalubridade e Periculosidade',
      'Assistência Técnica em Perícias Trabalhistas',
      'Normas Regulamentadoras e eSocial',
    ],
  },
  {
    id: 'tayla-souza-macedo',
    name: 'Tayla Souza Macedo',
    role: 'Psicóloga',
    registry: 'CRP 03/7301',
    initials: 'TS',
    area: 'Psicologia',
    education: ['Psicóloga com registro ativo no CRP 03/7301'],
    summary:
      'Responsável técnica pelas avaliações psicológicas da Souza & Macedo, realizando avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35, avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo.',
    specialties: [
      'Avaliações psicossociais (NR-01, NR-10, NR-33 e NR-35)',
      'Avaliações clínicas',
      'Porte de arma de fogo',
      'Palestras e saúde no trabalho',
    ],
    knowsAbout: [
      'Psicologia',
      'Avaliações Psicossociais Ocupacionais',
      'Riscos Psicossociais na NR-01',
      'Avaliações Psicológicas para NR-10, NR-33 e NR-35',
      'Avaliação Psicológica Clínica',
      'Avaliação Psicológica para Porte de Arma de Fogo',
    ],
  },
]

export interface Article {
  slug: string
  category: string
  title: string
  seoTitle: string
  metaDescription: string
  excerpt: string
  directAnswer: string
  readTime: string
  datePublished: string
  dateModified: string
  authorId: 'wilden-matos-macedo' | 'tayla-souza-macedo'
  normativeReferences: string[]
  image: { src: string; width: number; height: number; alt: string }
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }[]
}

export const ARTICLES: Article[] = [
  {
    slug: 'camara-fria-e-adicional-de-insalubridade',
    category: 'Insalubridade · NR-15',
    title: 'Acesso a câmara fria e adicional de insalubridade: o que a avaliação técnica analisa',
    seoTitle: 'Câmara fria e insalubridade (NR-15) | Souza & Macedo',
    metaDescription:
      'Saiba o que a avaliação técnica de Engenharia de Segurança analisa em câmaras frias segundo a NR-15 e como a eficácia dos EPIs influencia a insalubridade.',
    excerpt:
      'Critérios técnicos verificados na NR-15 para ambientes artificialmente refrigerados e o papel da eficácia real dos EPIs.',
    directAnswer:
      'O trabalho habitual em câmaras frias ou ambientes artificialmente refrigerados pode caracterizar adicional de insalubridade segundo o Anexo 9 da NR-15. A caracterização depende de inspeção técnica no local, considerando temperatura, tempo e frequência de exposição, atividade executada e neutralização efetiva pelo uso de Equipamentos de Proteção Individual (EPIs) adequados.',
    readTime: '4 min de leitura',
    datePublished: LAST_UPDATED_ISO,
    dateModified: LAST_UPDATED_ISO,
    authorId: 'wilden-matos-macedo',
    normativeReferences: ['NR-15 (Anexo 9 - Frio)', 'NR-06 (Equipamentos de Proteção Individual)', 'CLT (Art. 189 a 192)'],
    image: IMAGES.moduleColdChamber,
    sections: [
      {
        heading: 'Quando o trabalho em câmara fria exige avaliação de insalubridade?',
        paragraphs: [
          'A exposição habitual ao frio em câmaras frigoríficas e salas artificialmente refrigeradas exige avaliação técnica presencial para definir se há caracterização de insalubridade segundo o Anexo 9 da NR-15.',
          'A inspeção no local analisa como o trabalhador acessa, permanece e executa suas tarefas no ambiente frio, indo além da descrição genérica do cargo em documentos administrativos.',
        ],
      },
      {
        heading: 'Quais critérios técnicos entram no laudo de frio?',
        paragraphs: [
          'Para embasar um laudo ocupacional ou uma assistência técnica em perícia trabalhista, o Engenheiro de Segurança do Trabalho verifica cinco fatores objetivos:',
        ],
        bullets: [
          'Temperatura do ambiente refrigerado e zona climática aplicável',
          'Tempo, habitualidade e frequência de exposição ao longo da jornada',
          'Atividade executada no interior da câmara fria',
          'Proteção efetiva dos EPIs térmicos (japona, calça, luvas, calçado e touca), com Certificado de Aprovação (CA) válido, registro de entrega, treinamento e substituição',
          'Condições de ingresso, permanência e pausas térmicas adotadas na rotina',
        ],
      },
      {
        heading: 'Por que o fornecimento isolado do EPI precisa de comprovação técnica?',
        paragraphs: [
          'A entrega do EPI precisa vir acompanhada de comprovação de adequação ao risco, validade do CA, orientação de uso e reposição periódica. Sem esses elementos, o equipamento pode ser considerado insuficiente para neutralizar a exposição ao frio durante uma perícia judicial.',
          'Empresas que mantêm controle documental e vistoria preventiva reduzem a exposição a passivos trabalhistas, enquanto advogados ganham base objetiva para elaborar quesitos e analisar laudos periciais.',
        ],
      },
    ],
  },
  {
    slug: 'pgr-pcmso-ltcat-e-esocial-conformidade',
    category: 'Gestão de SST · NRs',
    title: 'PGR, PCMSO e LTCAT: como manter conformidade com as NRs e o eSocial',
    seoTitle: 'PGR, PCMSO, LTCAT e eSocial: guia técnico | Souza & Macedo',
    metaDescription:
      'Entenda a diferença entre PGR, PCMSO e LTCAT e como manter os documentos de SST alinhados às Normas Regulamentadoras e ao eSocial em Feira de Santana.',
    excerpt:
      'Função legal de cada documento obrigatório de SST e como integrá-los para evitar inconsistências trabalhistas e previdenciárias.',
    directAnswer:
      'O PGR (NR-01), o PCMSO (NR-07) e o LTCAT são documentos complementares de Segurança e Saúde no Trabalho com finalidades distintas. O PGR gerencia riscos ocupacionais e planos de ação, o PCMSO organiza o monitoramento clínico dos trabalhadores e o LTCAT documenta a exposição a agentes nocivos para fins previdenciários e envio ao eSocial.',
    readTime: '5 min de leitura',
    datePublished: LAST_UPDATED_ISO,
    dateModified: LAST_UPDATED_ISO,
    authorId: 'wilden-matos-macedo',
    normativeReferences: ['NR-01 (GRO e PGR)', 'NR-07 (PCMSO)', 'NR-15 e NR-16', 'Lei 8.213/1991 (LTCAT) e eSocial SST'],
    image: IMAGES.articleHygiene,
    sections: [
      {
        heading: 'Por que PGR, PCMSO e LTCAT precisam manter coerência técnica?',
        paragraphs: [
          'Empresas frequentemente contratam PGR, PCMSO e LTCAT de forma isolada, o que gera divergências entre os agentes de risco listados em cada documento. Quando o inventário de riscos não conversa com os exames ocupacionais ou com os eventos enviados ao eSocial, surgem fragilidades em fiscalizações e ações judiciais.',
          'A integração parte do reconhecimento presencial dos riscos existentes em cada setor e função, garantindo que as informações técnicas sigam o mesmo diagnóstico.',
        ],
      },
      {
        heading: 'Qual é o papel legal de cada programa e laudo?',
        paragraphs: [
          'Cada documento cumpre uma exigência normativa específica dentro da gestão de SST:',
        ],
        bullets: [
          'PGR (NR-01): identifica perigos, avalia riscos ocupacionais (incluindo fatores psicossociais) e organiza o plano de ação preventivo',
          'PCMSO (NR-07): define os exames médicos ocupacionais de acordo com os riscos mapeados no PGR',
          'LTCAT: documenta tecnicamente a exposição a agentes nocivos para fins previdenciários (aposentadoria especial) e sustenta os eventos de SST no eSocial',
          'Laudos de Insalubridade (NR-15) e Periculosidade (NR-16): avaliam o enquadramento trabalhista de adicionais ocupacionais',
        ],
      },
      {
        heading: 'Como organizar a rotina de conformidade na empresa?',
        paragraphs: [
          'Manter os documentos revisados conforme mudanças de layout, máquinas ou funções protege a saúde dos trabalhadores e sustenta a segurança jurídica da empresa diante de auditorias fiscais e demandas trabalhistas.',
        ],
      },
    ],
  },
  {
    slug: 'suporte-tecnico-juridico-em-pericias-trabalhistas',
    category: 'Perícias trabalhistas',
    title: 'Suporte técnico jurídico em perícias: papel dos quesitos e do acompanhamento in loco',
    seoTitle: 'Assistência técnica em perícia trabalhista | Souza & Macedo',
    metaDescription:
      'Como funciona o suporte técnico jurídico em perícias de insalubridade e periculosidade: quesitos estratégicos, acompanhamento in loco e impugnação de laudos.',
    excerpt:
      'Como a assistência técnica de Engenharia de Segurança apoia advogados e empresas antes, durante e depois da diligência pericial.',
    directAnswer:
      'O suporte técnico jurídico em perícias trabalhistas envolve a atuação de um Engenheiro de Segurança do Trabalho como assistente técnico em ações de insalubridade ou periculosidade. O trabalho cobre três frentes práticas: formulação de quesitos estratégicos, acompanhamento presencial da perícia in loco e análise técnica para manifestação ou impugnação do laudo oficial.',
    readTime: '5 min de leitura',
    datePublished: LAST_UPDATED_ISO,
    dateModified: LAST_UPDATED_ISO,
    authorId: 'wilden-matos-macedo',
    normativeReferences: ['CPC (Art. 465 e 466 - Assistente Técnico)', 'NR-15 (Insalubridade)', 'NR-16 (Periculosidade)'],
    image: IMAGES.articleForensic,
    sections: [
      {
        heading: 'Qual é o papel do assistente técnico na prova pericial?',
        paragraphs: [
          'Em processos trabalhistas que discutem adicionais de insalubridade ou periculosidade, o laudo pericial orienta boa parte da convicção técnica nos autos. A atuação do assistente técnico ajuda o advogado a traduzir a realidade operacional do posto de trabalho para critérios objetivos das Normas Regulamentadoras.',
        ],
      },
      {
        heading: 'Como funcionam as três etapas do suporte técnico jurídico?',
        paragraphs: [
          'Na prática, a assistência técnica para escritórios de advocacia e empresas organiza a prova em três momentos:',
        ],
        bullets: [
          'Elaboração de quesitos estratégicos: formulação de perguntas técnicas específicas sobre rotina, tempo de exposição, agentes investigados e controles existentes',
          'Acompanhamento de perícia in loco: presença do engenheiro durante a diligência para verificar condições reais do local, uso de EPIs e procedimentos de medição',
          'Análise e impugnação de laudos periciais: revisão técnica da metodologia e do enquadramento normativo adotados pelo perito oficial, fornecendo subsídios para impugnação ou pedido de esclarecimentos',
        ],
      },
      {
        heading: 'Comunicação técnica direta para o processo',
        paragraphs: [
          'O parecer do assistente técnico precisa ser claro, fundamentado nas normas aplicáveis e fiel aos fatos observados na vistoria, dando base segura para a condução jurídica do caso.',
        ],
      },
    ],
  },
  {
    slug: 'avaliacoes-psicossociais-nr01-nr10-nr33-nr35',
    category: 'Psicologia · NRs',
    title: 'Avaliações psicossociais ocupacionais: o que exigem NR-01, NR-10, NR-33 e NR-35',
    seoTitle: 'Avaliação psicossocial (NR-01, 10, 33 e 35) | Souza & Macedo',
    metaDescription:
      'Entenda quando são necessárias as avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35 e outras modalidades de avaliação psicológica em Feira de Santana.',
    excerpt:
      'Papel da Psicologia junto à Engenharia de Segurança nas atividades críticas e na gestão de riscos psicossociais.',
    directAnswer:
      'As avaliações psicossociais ocupacionais verificam condições emocionais e psicossociais ligadas à segurança em atividades críticas previstas na NR-10 (eletricidade), NR-33 (espaços confinados) e NR-35 (trabalho em altura), além de apoiar a gestão de riscos psicossociais prevista na NR-01. O procedimento deve ser conduzido por psicóloga com registro ativo no CRP.',
    readTime: '4 min de leitura',
    datePublished: LAST_UPDATED_ISO,
    dateModified: LAST_UPDATED_ISO,
    authorId: 'tayla-souza-macedo',
    normativeReferences: ['NR-01 (Riscos Psicossociais)', 'NR-10 (Eletricidade)', 'NR-33 (Espaços Confinados)', 'NR-35 (Trabalho em Altura)', 'Resoluções do CFP'],
    image: IMAGES.modulePsychology,
    sections: [
      {
        heading: 'Por que a Psicologia atua junto à Engenharia de Segurança?',
        paragraphs: [
          'Trabalhos em altura (NR-35), espaços confinados (NR-33) e instalações elétricas (NR-10) exigem atenção contínua, equilíbrio emocional e resposta segura a situações de pressão. Com a inclusão expressa dos riscos psicossociais na NR-01, o diálogo entre Engenharia de Segurança e Psicologia ganhou espaço direto na rotina das empresas.',
        ],
      },
      {
        heading: 'O que contemplam as avaliações psicossociais ocupacionais?',
        paragraphs: [
          'Conduzidas por psicóloga com registro ativo (CRP 03/7301), as avaliações psicossociais ocupacionais atendem objetivos específicos:',
        ],
        bullets: [
          'Avaliação psicossocial de trabalhadores expostos a atividades críticas de NR-10, NR-33 e NR-35',
          'Apoio técnico à identificação e ao acompanhamento de fatores de risco psicossocial ligados à NR-01',
          'Integração com palestras educativas e ações de SIPAT voltadas à saúde emocional no trabalho',
        ],
      },
      {
        heading: 'Outras modalidades de avaliação psicológica na Souza & Macedo',
        paragraphs: [
          'Em Feira de Santana e região, a psicóloga Tayla Souza Macedo (CRP 03/7301) também realiza avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo, seguindo critérios éticos e técnicos do Conselho Federal de Psicologia.',
        ],
      },
    ],
  },
]

export interface FaqItem {
  id: string
  question: string
  answer: string
  ctaLabel: string
  whatsappMessage: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'regiao-atendimento',
    question: 'Em qual região a Souza & Macedo realiza atendimento presencial?',
    answer:
      'A Souza & Macedo realiza atendimento presencial em Feira de Santana e região, na Bahia. O atendimento inclui vistorias técnicas nas empresas, acompanhamento de perícias trabalhistas in loco, palestras, SIPAT e atendimentos agendados na Avenida Getúlio, Edifício Premier, Sala 1004.',
    ctaLabel: 'Verificar atendimento na minha cidade',
    whatsappMessage: 'Olá. Gostaria de verificar o atendimento presencial na minha cidade.',
  },
  {
    id: 'publico-atendido',
    question: 'Vocês atendem empresas, advogados e pessoas físicas?',
    answer:
      'Sim. A Souza & Macedo presta suporte técnico para empresas (PGR, PCMSO, LTCAT, laudos, NRs, eSocial, palestras, SIPAT e avaliações psicossociais) e para advogados em perícias trabalhistas. Na área de Psicologia, realizamos também avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo.',
    ctaLabel: 'Conversar sobre minha necessidade',
    whatsappMessage: 'Olá. Gostaria de saber qual serviço melhor atende a minha necessidade.',
  },
  {
    id: 'suporte-juridico-pericias',
    question: 'Como funciona o suporte técnico jurídico em perícias trabalhistas?',
    answer:
      'O suporte técnico jurídico em perícias trabalhistas cobre três frentes conduzidas por Engenheiro de Segurança do Trabalho (CREA 75047): elaboração de quesitos estratégicos, acompanhamento presencial da perícia in loco e análise técnica detalhada para manifestação ou impugnação de laudos periciais.',
    ctaLabel: 'Consultar assistência em perícia',
    whatsappMessage: 'Olá. Preciso de assistência técnica para uma perícia trabalhista.',
  },
  {
    id: 'programas-laudos-sst',
    question: 'Quais programas e laudos de SST a Souza & Macedo elabora?',
    answer:
      'Elaboramos PGR (Programa de Gerenciamento de Riscos), PCMSO (Programa de Controle Médico de Saúde Ocupacional), LTCAT (Laudo Técnico das Condições Ambientais do Trabalho), Laudos de Insalubridade (NR-15) e Periculosidade (NR-16), adequação às NRs e ao eSocial, além de palestras e SIPAT.',
    ctaLabel: 'Pedir orçamento de SST',
    whatsappMessage: 'Olá. Gostaria de solicitar um orçamento de programas e laudos de SST.',
  },
  {
    id: 'modalidades-avaliacao-psicologica',
    question: 'Quais modalidades de avaliação psicológica são realizadas?',
    answer:
      'A psicóloga Tayla Souza Macedo (CRP 03/7301) realiza avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35, avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo. Não realizamos avaliações psicológicas para concursos.',
    ctaLabel: 'Agendar avaliação psicológica',
    whatsappMessage: 'Olá. Gostaria de agendar uma avaliação psicológica com a Souza & Macedo.',
  },
  {
    id: 'como-solicitar-orcamento',
    question: 'Como solicitar um orçamento ou agendar atendimento?',
    answer:
      'Você pode preencher o formulário nesta página ou enviar mensagem diretamente pelo WhatsApp principal (75) 99188-1666, informando seu perfil (empresa, advogado ou atendimento individual) e o serviço desejado. Também atendemos pelo número (75) 99191-5501.',
    ctaLabel: 'Chamar no WhatsApp (75) 99188-1666',
    whatsappMessage: 'Olá. Gostaria de solicitar um orçamento com a Souza & Macedo.',
  },
]
