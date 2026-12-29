export interface ServiceDocDetail {
  code: string
  name: string
  norm: string
  purpose: string
  whenNeeded: string
}

export const SST_DOCUMENTS: ServiceDocDetail[] = [
  {
    code: 'PGR',
    name: 'Programa de Gerenciamento de Riscos',
    norm: 'NR-01',
    purpose:
      'Identifica perigos, avalia riscos ocupacionais (físicos, químicos, biológicos, ergonômicos e psicossociais) e organiza o plano de ação preventivo da empresa.',
    whenNeeded: 'Obrigatório na abertura e na rotina contínua de empresas com empregados regidos pela CLT.',
  },
  {
    code: 'PCMSO',
    name: 'Programa de Controle Médico de Saúde Ocupacional',
    norm: 'NR-07',
    purpose:
      'Define o planejamento de exames médicos ocupacionais (admissionais, periódicos, de retorno, mudança de risco e demissionais) alinhados ao PGR.',
    whenNeeded: 'Indispensável para manter coerência entre os riscos mapeados e o acompanhamento clínico da equipe.',
  },
  {
    code: 'LTCAT',
    name: 'Laudo Técnico das Condições Ambientais do Trabalho',
    norm: 'Lei nº 8.213/1991',
    purpose:
      'Documenta a exposição a agentes nocivos para fins previdenciários (aposentadoria especial) e sustenta o preenchimento do PPP e dos eventos de SST no eSocial.',
    whenNeeded: 'Necessário para comprovar condições ambientais de trabalho perante o INSS e o eSocial.',
  },
  {
    code: 'NR-15',
    name: 'Laudo Técnico de Insalubridade',
    norm: 'NR-15 e CLT',
    purpose:
      'Avalia agentes físicos, químicos e biológicos (incluindo frio em câmaras frigoríficas, ruído e outros anexos) para caracterizar ou descaracterizar adicional de insalubridade.',
    whenNeeded: 'Essencial para definir enquadramento legal correto e prevenir passivos trabalhistas.',
  },
  {
    code: 'NR-16',
    name: 'Laudo Técnico de Periculosidade',
    norm: 'NR-16 e CLT',
    purpose:
      'Analisa atividades e operações perigosas (eletricidade, inflamáveis, explosivos e demais anexos da norma) para fundamentar tecnicamente o adicional.',
    whenNeeded: 'Necessário em funções com potencial exposição a risco acentuado previsto na NR-16.',
  },
  {
    code: 'eSocial',
    name: 'Adequação às NRs e eventos de SST no eSocial',
    norm: 'NRs e Leiautes eSocial',
    purpose:
      'Alinha os documentos ocupacionais (PGR, PCMSO e LTCAT) às exigências normativas e às informações transmitidas nos eventos de SST (S-2210, S-2220 e S-2240).',
    whenNeeded: 'Indicado para empresas que precisam corrigir divergências documentais e evitar autuações.',
  },
  {
    code: 'SIPAT',
    name: 'Palestras técnicas e SIPAT',
    norm: 'NR-05 e Cultura Preventiva',
    purpose:
      'Promove educação preventiva com palestras que integram Engenharia de Segurança do Trabalho e Psicologia para equipes e lideranças.',
    whenNeeded: 'Ideal para a programação anual da SIPAT e ações periódicas de saúde e segurança.',
  },
]

export const SST_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico inicial da empresa',
    description:
      'Levantamos o ramo de atividade, os setores, as funções e os documentos ocupacionais já existentes para definir o escopo exato necessário.',
  },
  {
    step: '02',
    title: 'Vistoria técnica presencial',
    description:
      'Realizamos inspeção in loco em Feira de Santana e região para observar processos reais, ambientes de trabalho, equipamentos e medidas de controle.',
  },
  {
    step: '03',
    title: 'Elaboração sob responsabilidade técnica',
    description:
      'Estruturamos programas e laudos integrados sob assinatura do Engenheiro de Segurança do Trabalho Wilden Matos Macedo (CREA 75047).',
  },
  {
    step: '04',
    title: 'Entrega orientada e alinhamento ao eSocial',
    description:
      'Apresentamos os pontos de atenção, o plano de ação e as orientações práticas para manter conformidade contínua com as NRs e o eSocial.',
  },
]

export const PERICIA_STAGES = [
  {
    step: '01',
    title: 'Elaboração de quesitos estratégicos',
    summary: 'Antes da diligência pericial',
    description:
      'Analisamos a petição inicial, a contestação e os documentos ocupacionais disponíveis (como PGR, LTCAT, fichas de EPI e registros de função) para redigir quesitos objetivos que direcionam a perícia aos pontos técnicos decisivos do caso.',
    deliverables: [
      'Revisão técnica dos documentos juntados aos autos',
      'Formulação de quesitos específicos para insalubridade (NR-15) ou periculosidade (NR-16)',
      'Orientação técnica prévia ao advogado e à empresa sobre o posto de trabalho',
    ],
  },
  {
    step: '02',
    title: 'Acompanhamento presencial de perícia in loco',
    summary: 'Durante a vistoria técnica',
    description:
      'O Engenheiro de Segurança do Trabalho acompanha a diligência presencialmente em Feira de Santana e região, garantindo que a rotina real de trabalho, o tempo de exposição, os EPIs utilizados e eventuais medições sejam devidamente observados e registrados.',
    deliverables: [
      'Presença técnica qualificada durante toda a diligência pericial',
      'Conferência das condições reais do posto, máquinas, agentes e EPIs com CA',
      'Registro técnico de informações relevantes para fundamentar o parecer',
    ],
  },
  {
    step: '03',
    title: 'Análise técnica e impugnação de laudos periciais',
    summary: 'Após a juntada do laudo oficial',
    description:
      'Revisamos minuciosamente o laudo apresentado pelo perito judicial quanto à metodologia adotada, enquadramento normativo e coerência entre o que foi vistoriado e a conclusão. Quando há inconsistências técnicas, elaboramos subsídios fundamentados para impugnação ou quesitos complementares.',
    deliverables: [
      'Conferência rigorosa do enquadramento nas NRs e anexos aplicáveis',
      'Identificação de omissões metodológicas, divergências fáticas ou falhas na análise de EPIs',
      'Parecer técnico objetivo para subsidiar a manifestação jurídica do advogado',
    ],
  },
]

export const PERICIA_WHEN_TABLE = [
  {
    moment: 'Antes da perícia',
    situation: 'Processo distribuído com pedido de insalubridade ou periculosidade',
    action: 'Indicação do assistente técnico e formulação de quesitos estratégicos',
  },
  {
    moment: 'No dia da perícia',
    situation: 'Diligência agendada no local de trabalho em Feira de Santana e região',
    action: 'Acompanhamento presencial in loco e registro técnico da vistoria',
  },
  {
    moment: 'Após o laudo oficial',
    situation: 'Laudo pericial juntado aos autos com pontos técnicos questionáveis',
    action: 'Análise crítica fundamentada nas NRs para impugnação ou esclarecimentos',
  },
]

export const PSYCHOLOGY_MODALITIES = [
  {
    id: 'psicossocial',
    tag: 'Empresas e saúde ocupacional',
    title: 'Avaliações psicossociais ocupacionais (NR-01, NR-10, NR-33 e NR-35)',
    description:
      'Voltadas a trabalhadores que atuam em atividades críticas ou a empresas que precisam atender às exigências de gestão de riscos psicossociais. Avaliamos aspectos emocionais, comportamentais e de adaptação relacionados à segurança no trabalho.',
    norms: [
      { code: 'NR-01', detail: 'Gestão de riscos ocupacionais e fatores de risco psicossociais' },
      { code: 'NR-10', detail: 'Segurança em instalações e serviços em eletricidade' },
      { code: 'NR-33', detail: 'Segurança e saúde nos trabalhos em espaços confinados' },
      { code: 'NR-35', detail: 'Trabalho em altura e atividades com risco de queda' },
    ],
    cta: 'Agendar avaliação psicossocial',
    whatsapp: 'Olá. Gostaria de informações sobre Avaliações Psicossociais Ocupacionais (NR-01, NR-10, NR-33 ou NR-35).',
  },
  {
    id: 'clinica',
    tag: 'Atendimento individual',
    title: 'Avaliações psicológicas clínicas',
    description:
      'Processo técnico estruturado, conduzido em consultório com sigilo profissional e instrumentos reconhecidos pelo Conselho Federal de Psicologia (CFP), para investigação clínica cuidadosa e emissão de documento psicológico quando indicado.',
    norms: [
      { code: 'Sigilo', detail: 'Atendimento presencial reservado no Edifício Premier, Sala 1004' },
      { code: 'CFP', detail: 'Critérios éticos e técnicos regulamentados pelo Conselho Federal de Psicologia' },
    ],
    cta: 'Agendar avaliação clínica',
    whatsapp: 'Olá. Gostaria de agendar uma Avaliação Psicológica Clínica com a psicóloga Tayla Souza Macedo.',
  },
  {
    id: 'porte-arma',
    tag: 'Atendimento individual',
    title: 'Avaliação psicológica para porte de arma de fogo',
    description:
      'Avaliação psicológica específica para fins de porte de arma de fogo, realizada presencialmente por psicóloga com registro ativo (CRP 03/7301), observando os requisitos técnicos e éticos da avaliação psicológica.',
    norms: [
      { code: 'CRP 03/7301', detail: 'Condução presencial por psicóloga regularmente inscrita no CRP' },
      { code: 'Presencial', detail: 'Agendamento prévio para atendimento em Feira de Santana, BA' },
    ],
    cta: 'Consultar avaliação para porte de arma',
    whatsapp: 'Olá. Gostaria de informações sobre a Avaliação Psicológica para Porte de Arma de Fogo.',
  },
]

export interface CategorizedFaq {
  id: string
  category: 'Engenharia e SST' | 'Perícias trabalhistas' | 'Avaliações psicológicas' | 'Atendimento'
  question: string
  answer: string
  relatedRoute: string
  relatedLabel: string
}

export const FULL_FAQ_ITEMS: CategorizedFaq[] = [
  {
    id: 'regiao-atendimento',
    category: 'Atendimento',
    question: 'Em qual região a Souza & Macedo realiza atendimento presencial?',
    answer:
      'A Souza & Macedo realiza atendimento presencial em Feira de Santana e região, na Bahia. O atendimento inclui vistorias técnicas nas empresas, acompanhamento de perícias trabalhistas in loco, palestras, SIPAT e atendimentos agendados na Avenida Getúlio, Edifício Premier, Sala 1004.',
    relatedRoute: '/contato',
    relatedLabel: 'Ver endereço e canais de contato',
  },
  {
    id: 'publico-atendido',
    category: 'Atendimento',
    question: 'Vocês atendem empresas, advogados e pessoas físicas?',
    answer:
      'Sim. A Souza & Macedo presta suporte técnico para empresas (PGR, PCMSO, LTCAT, laudos, NRs, eSocial, palestras, SIPAT e avaliações psicossociais) e para advogados em perícias trabalhistas. Na Psicologia, realizamos também avaliações clínicas e avaliação psicológica para porte de arma de fogo.',
    relatedRoute: '/solucoes',
    relatedLabel: 'Explorar todas as soluções',
  },
  {
    id: 'programas-laudos-sst',
    category: 'Engenharia e SST',
    question: 'Quais programas e laudos de SST a Souza & Macedo elabora?',
    answer:
      'Elaboramos PGR (Programa de Gerenciamento de Riscos), PCMSO (Programa de Controle Médico de Saúde Ocupacional), LTCAT (Laudo Técnico das Condições Ambientais do Trabalho), Laudos de Insalubridade (NR-15) e Periculosidade (NR-16), adequação às NRs e ao eSocial, além de palestras e SIPAT.',
    relatedRoute: '/solucoes/engenharia-sst',
    relatedLabel: 'Ver página de Engenharia e SST',
  },
  {
    id: 'diferenca-pgr-ltcat',
    category: 'Engenharia e SST',
    question: 'Qual é a diferença entre PGR, LTCAT e laudo de insalubridade?',
    answer:
      'O PGR (NR-01) gerencia riscos ocupacionais e planos de ação preventivos na rotina da empresa. O LTCAT tem finalidade previdenciária (INSS, aposentadoria especial e eSocial). Já o Laudo de Insalubridade (NR-15) e o de Periculosidade (NR-16) têm finalidade trabalhista para definir o pagamento ou não de adicionais.',
    relatedRoute: '/solucoes/engenharia-sst',
    relatedLabel: 'Entender cada documento de SST',
  },
  {
    id: 'suporte-juridico-pericias',
    category: 'Perícias trabalhistas',
    question: 'Como funciona o suporte técnico jurídico em perícias trabalhistas?',
    answer:
      'O suporte técnico jurídico cobre três frentes conduzidas pelo Engenheiro de Segurança do Trabalho (CREA 75047): elaboração de quesitos estratégicos antes da diligência, acompanhamento presencial da perícia in loco e análise técnica detalhada para manifestação ou impugnação do laudo pericial oficial.',
    relatedRoute: '/solucoes/pericias-trabalhistas',
    relatedLabel: 'Ver detalhes de Perícias Trabalhistas',
  },
  {
    id: 'quando-contratar-assistente',
    category: 'Perícias trabalhistas',
    question: 'Em qual fase do processo trabalhista vale acionar o assistente técnico?',
    answer:
      'O momento ideal é antes da realização da perícia, para formular quesitos estratégicos e acompanhar a vistoria presencial. Mesmo quando o laudo oficial já foi juntado aos autos, o assistente técnico pode fazer a análise crítica da metodologia e subsidiar a impugnação técnica.',
    relatedRoute: '/solucoes/pericias-trabalhistas',
    relatedLabel: 'Como atuamos em cada fase da perícia',
  },
  {
    id: 'modalidades-avaliacao-psicologica',
    category: 'Avaliações psicológicas',
    question: 'Quais modalidades de avaliação psicológica são realizadas?',
    answer:
      'A psicóloga Tayla Souza Macedo (CRP 03/7301) realiza avaliações psicossociais ocupacionais para NR-01, NR-10, NR-33 e NR-35, avaliações psicológicas clínicas e avaliação psicológica para porte de arma de fogo. Não realizamos avaliações psicológicas para concursos.',
    relatedRoute: '/solucoes/avaliacoes-psicologicas',
    relatedLabel: 'Ver página de Avaliações Psicológicas',
  },
  {
    id: 'avaliacao-psicossocial-nr',
    category: 'Avaliações psicológicas',
    question: 'Para quais Normas Regulamentadoras vocês realizam avaliação psicossocial?',
    answer:
      'Realizamos avaliações psicossociais ocupacionais voltadas à NR-01 (gestão de riscos psicossociais), NR-10 (instalações elétricas), NR-33 (espaços confinados) e NR-35 (trabalho em altura), integrando a visão da Psicologia à Engenharia de Segurança do Trabalho.',
    relatedRoute: '/solucoes/avaliacoes-psicologicas',
    relatedLabel: 'Conhecer avaliações psicossociais',
  },
  {
    id: 'como-solicitar-orcamento',
    category: 'Atendimento',
    question: 'Como solicitar um orçamento ou agendar atendimento?',
    answer:
      'Você pode acessar a página de Contato ou enviar mensagem diretamente pelo WhatsApp principal (75) 99188-1666 informando seu perfil (empresa, advogado ou atendimento individual) e o serviço desejado. Também atendemos pelo telefone (75) 99191-5501.',
    relatedRoute: '/contato',
    relatedLabel: 'Ir para a página de Contato',
  },
]
