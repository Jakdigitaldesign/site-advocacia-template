/**
 * ============================================================================
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO DO ESCRITÓRIO (WHITE-LABEL)
 * ============================================================================
 * Para duplicar este site para outro escritório cliente, altere apenas os
 * dados deste arquivo. Todos os componentes, páginas institucionais,
 * SEO, cores do tema, LGPD e identificações da OAB consomem estes valores.
 */

export interface AreaAtuacao {
  titulo: string;
  resumo: string;
  itens: string[];
  icone:
    | "contrato"
    | "societario"
    | "tributario"
    | "trabalhista"
    | "lgpd"
    | "contencioso";
}

export interface EtapaAtendimento {
  numero: string;
  titulo: string;
  descricao: string;
  modalidade: string;
}

export interface PerguntaFaq {
  pergunta: string;
  resposta: string;
}

export const escritorioConfig = {
  // --------------------------------------------------------------------------
  // 1. IDENTIFICAÇÃO FORMAL E OAB (OBRIGATÓRIO PELO PROVIMENTO 205/2021 OAB)
  // --------------------------------------------------------------------------
  nome: "Monteiro & Valadares Advogados",
  nomeCurto: "Monteiro & Valadares",
  sigla: "M&V",
  razaoSocial: "Monteiro & Valadares Sociedade de Advogados",
  cnpj: "00.000.000/0001-00", // Dado fictício para página de privacidade/termos
  registroSociedadeOab: "OAB/SP nº 00.000",
  advogadoResponsavel: "Dr. Henrique Monteiro",
  oabResponsavel: "OAB/SP 000.000",
  socios: [
    {
      nome: "Dr. Henrique Monteiro",
      cargo: "Sócio Fundador — Direito Societário e Contratos",
      oab: "OAB/SP 000.000",
      formacao:
        "Mestre em Direito Comercial pela USP. Especialista em Governança Corporativa e Operações Societárias.",
    },
    {
      nome: "Dra. Camila Valadares",
      cargo: "Sócia — Direito Tributário e Compliance Empresarial",
      oab: "OAB/SP 000.001",
      formacao:
        "Especialista em Direito Tributário pelo IBET e Certificada em Proteção de Dados (DPO/EXIN).",
    },
  ],

  // --------------------------------------------------------------------------
  // 2. IDENTIDADE VISUAL / TEMA (INJETADO NAS VARIÁVEIS CSS :root)
  // --------------------------------------------------------------------------
  tema: {
    corPrimaria: "#0F1F33", // Azul-marinho institucional
    corPrimariaEscura: "#091422", // Navy profundo (footer e contraste)
    corSecundaria: "#1E344E", // Azul ardósia
    corDestaque: "#8C6D46", // Bronze/Dourado sóbrio (ótimo contraste no claro)
    corDestaqueClaro: "#D4B88C", // Dourado suave (ótimo contraste no escuro)
    corFundo: "#F8F9FA", // Off-white / cinza muito claro
    corSuperficie: "#FFFFFF", // Branco para cards
    corTexto: "#1A202C", // Grafite escuro
    corTextoSuave: "#4A5568", // Cinza grafite médio
    corBorda: "#E2E8F0", // Borda sutil
  },

  // --------------------------------------------------------------------------
  // 3. SEO E METADADOS
  // --------------------------------------------------------------------------
  seo: {
    urlBase: "https://www.monteirovaladares.adv.br",
    tituloPadrao:
      "Monteiro & Valadares Advogados | Advocacia Empresarial Estratégica",
    descricaoPadrao:
      "Assessoria jurídica empresarial em Direito Societário, Contratos, Tributário, Trabalhista Preventivo e LGPD. Atendimento presencial e online em todo o Brasil.",
    palavrasChave:
      "advocacia empresarial, direito societário, contratos comerciais, consultoria tributária, compliance, LGPD, advogado para empresas",
    ogImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  },

  // --------------------------------------------------------------------------
  // 4. CONTATOS, WHATSAPP E LOCALIZAÇÃO
  // --------------------------------------------------------------------------
  contato: {
    telefoneExibicao: "(11) 3000-4500",
    telefoneLink: "tel:+551130004500",
    whatsappNumero: "5511990004500", // Somente dígitos com DDI + DDD
    whatsappExibicao: "(11) 99000-4500",
    whatsappMensagemPadrao:
      "Olá, gostaria de solicitar informações sobre o atendimento jurídico empresarial do escritório.",
    email: "contato@monteirovaladares.adv.br",
    emailPrivacidade: "privacidade@monteirovaladares.adv.br",
    horarioAtendimento: "Segunda a sexta-feira, das 09h00 às 18h00",
    endereco: {
      logradouro: "Av. Brigadeiro Faria Lima, 2391 — Conj. 142",
      bairro: "Jardim Paulistano",
      cidadeUf: "São Paulo — SP",
      cep: "01452-000",
      complemento:
        "Atendimento presencial mediante agendamento prévio e videoconferência para todo o país.",
      // URL de incorporação do mapa (Google Maps ou OpenStreetMap)
      mapaEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=-46.6935%2C-23.5805%2C-46.6835%2C-23.5725&layer=mapnik&marker=-23.5765%2C-46.6885",
      mapaLinkExterno:
        "https://maps.google.com/?q=Av.+Brigadeiro+Faria+Lima,+2391,+Sao+Paulo,+SP",
    },
    redesSociais: {
      linkedin: "https://www.linkedin.com",
      instagram: "https://www.instagram.com",
    },
  },

  // --------------------------------------------------------------------------
  // 5. SEÇÃO HERO (APRESENTAÇÃO INICIAL)
  // --------------------------------------------------------------------------
  hero: {
    seloSuperior: "Advocacia Empresarial • Consultiva e Contenciosa",
    titulo: "Segurança jurídica para decisões empresariais de longo prazo.",
    subtitulo:
      "Atuamos ao lado de sócios, diretores e gestores na estruturação de negócios, prevenção de passivos e condução técnica de demandas societárias, contratuais e tributárias.",
    ctaPrimarioTexto: "Agendar conversa inicial",
    ctaSecundarioTexto: "Conhecer áreas de atuação",
    imagemUrl:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
    imagemAlt:
      "Sala de reuniões corporativa com arquitetura sóbria e iluminação natural",
    destaques: [
      "Atuação exclusiva B2B",
      "Atendimento presencial, online ou híbrido",
      "Linguagem objetiva para a gestão",
    ],
  },

  // --------------------------------------------------------------------------
  // 6. ÁREAS DE ATUAÇÃO (LINGUAGEM CLARA PARA GESTORES)
  // --------------------------------------------------------------------------
  areasAtuacao: {
    titulo: "Áreas de Atuação",
    subtitulo:
      "Soluções jurídicas integradas à realidade operacional da sua empresa, com foco em previsibilidade e proteção patrimonial.",
    lista: [
      {
        titulo: "Direito Societário e Governança",
        resumo:
          "Estruturação jurídica da sociedade, alinhando interesses entre sócios e preparando a empresa para crescimento ou sucessão.",
        itens: [
          "Acordos de sócios e acionistas",
          "Constituição e alteração de contratos sociais",
          "Reorganizações societárias e holdings",
          "Planejamento sucessório empresarial",
        ],
        icone: "societario",
      },
      {
        titulo: "Contratos Empresariais",
        resumo:
          "Elaboração, revisão e negociação de instrumentos contratuais com foco na mitigação de riscos comerciais e operacionais.",
        itens: [
          "Contratos de prestação de serviços B2B e fornecimento",
          "Termos de confidencialidade (NDA) e parcerias estratégicas",
          "Contratos de distribuição, franquia e tecnologia",
          "Análise de cláusulas de risco e garantias",
        ],
        icone: "contrato",
      },
      {
        titulo: "Consultoria Tributária Empresarial",
        resumo:
          "Orientação técnica para conformidade fiscal, redução lícita de riscos de autuação e avaliação de regimes tributários.",
        itens: [
          "Revisão de enquadramento e planejamento fiscal lícito",
          "Defesas em autos de infração administrativos",
          "Due diligence fiscal em operações comerciais",
          "Orientação sobre impactos da Reforma Tributária",
        ],
        icone: "tributario",
      },
      {
        titulo: "Trabalhista Preventivo e Patronal",
        resumo:
          "Adequação das rotinas de recursos humanos às exigências legais e representação estratégica em demandas trabalhistas.",
        itens: [
          "Auditoria de rotinas e políticas internas de RH",
          "Modelagem de contratação de executivos e terceiros",
          "Elaboração de regulamentos internos e códigos de conduta",
          "Defesa empresarial em reclamações trabalhistas",
        ],
        icone: "trabalhista",
      },
      {
        titulo: "LGPD e Compliance Corporativo",
        resumo:
          "Implementação prática de governança em privacidade, proteção de dados pessoais e programas de integridade.",
        itens: [
          "Mapeamento de fluxos de dados (Data Mapping)",
          "Adequação de contratos com operadores e fornecedores",
          "Políticas internas, termos de uso e resposta a incidentes",
          "Treinamento de lideranças e equipes operacionais",
        ],
        icone: "lgpd",
      },
      {
        titulo: "Contencioso Empresarial Estratégico",
        resumo:
          "Atuação técnica em disputas comerciais e cobranças complexas, priorizando soluções negociais quando vantajosas ao negócio.",
        itens: [
          "Mediação e negociação extrajudicial de conflitos",
          "Ações de cobrança e execução de títulos empresariais",
          "Litígios societários e dissolução parcial de sociedade",
          "Tutelas de urgência em matéria comercial",
        ],
        icone: "contencioso",
      },
    ] as AreaAtuacao[],
  },

  // --------------------------------------------------------------------------
  // 7. SOBRE O ESCRITÓRIO (HISTÓRIA, VALORES, QUALIFICAÇÃO E OAB)
  // --------------------------------------------------------------------------
  sobre: {
    titulo: "Sobre o Escritório",
    subtitulo: "Rigor técnico, independência e visão de negócios.",
    historia: [
      "O Monteiro & Valadares Advogados nasceu com o propósito de oferecer às pequenas, médias e grandes empresas um atendimento jurídico próximo da tomada de decisão executiva — distante da burocracia excessiva e focado na clareza técnica.",
      "Nossa atuação combina consultoria preventiva contínua e condução estratégica de demandas complexas, sempre pautada pelo sigilo profissional, pela ética da advocacia e pela transparência em cada etapa do trabalho.",
    ],
    imagemUrl:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
    imagemAlt: "Reunião executiva entre sócios e gestores em mesa corporativa",
    valores: [
      {
        titulo: "Clareza e Objetividade",
        descricao:
          "Pareceres e orientações redigidos em linguagem direta para apoiar decisões da diretoria.",
      },
      {
        titulo: "Prevenção de Passivos",
        descricao:
          "Atuação antecipada em contratos e rotinas internas para evitar litígios evitáveis.",
      },
      {
        titulo: "Ética e Sigilo Absoluto",
        descricao:
          "Conformidade integral com o Código de Ética da OAB e segurança da informação.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. COMO FUNCIONA O ATENDIMENTO (SUBSTITUI DEPOIMENTOS - REGRA OAB)
  // --------------------------------------------------------------------------
  comoFunciona: {
    titulo: "Metodologia de Atendimento",
    subtitulo:
      "Um fluxo transparente e previsível para que sua empresa saiba exatamente como conduzimos cada demanda, no formato presencial, online ou híbrido.",
    modalidadesNota:
      "Realizamos reuniões presenciais em nossa sede em São Paulo e atendimentos por videoconferência segura para empresas em qualquer estado do Brasil.",
    etapas: [
      {
        numero: "01",
        titulo: "Triagem e Enquadramento",
        descricao:
          "Recebemos a solicitação pelo formulário ou canais diretos para identificar a natureza da demanda empresarial e verificar eventual conflito de interesses.",
        modalidade: "Canal digital ou telefone",
      },
      {
        numero: "02",
        titulo: "Reunião Diagnóstica Inicial",
        descricao:
          "Conversa objetiva com o advogado responsável para compreender o contexto do negócio, objetivos da gestão e urgências operacionais.",
        modalidade: "Presencial, Online ou Híbrido",
      },
      {
        numero: "03",
        titulo: "Proposta de Honorários Clara",
        descricao:
          "Apresentação formal do escopo técnico, prazos estimados e modelo de contratação (consultivo mensal ou demanda pontual), conforme tabela e parâmetros da OAB.",
        modalidade: "Formalização contratual transparente",
      },
      {
        numero: "04",
        titulo: "Execução e Acompanhamento",
        descricao:
          "Condução técnica dos trabalhos com pontos de controle periódicos, relatórios objetivos para a diretoria e comunicação direta com os gestores.",
        modalidade: "Acompanhamento contínuo",
      },
    ] as EtapaAtendimento[],
  },

  // --------------------------------------------------------------------------
  // 9. PERGUNTAS FREQUENTES (FAQ)
  // --------------------------------------------------------------------------
  faq: {
    titulo: "Perguntas Frequentes",
    subtitulo:
      "Esclarecimentos iniciais sobre nossa forma de trabalho e contratação.",
    itens: [
      {
        pergunta: "Como funciona a primeira reunião de alinhamento?",
        resposta:
          "Após o contato inicial pelo formulário, WhatsApp ou telefone, agendamos uma reunião diagnóstica (presencial ou por videoconferência) para ouvir as necessidades jurídicas da empresa, analisar o contexto e apresentar o escopo técnico de atuação e honorários aplicáveis.",
      },
      {
        pergunta:
          "Quais documentos devo separar antes do primeiro atendimento?",
        resposta:
          "Para demandas societárias ou contratuais, recomenda-se ter em mãos a última alteração do contrato social e as minutas ou documentos relacionados à questão. Contudo, para a conversa inicial de diagnóstico, não é obrigatório enviar documentos previamente.",
      },
      {
        pergunta: "O escritório atende empresas fora de São Paulo?",
        resposta:
          "Sim. Atendemos empresas em todo o território nacional em formato 100% digital ou híbrido, utilizando videoconferência criptografada e assinatura eletrônica, além de atuação nos tribunais eletrônicos de todo o país.",
      },
      {
        pergunta: "As informações enviadas pelo formulário são sigilosas?",
        resposta:
          "Sim. Todo contato recebido é tratado sob rigoroso dever de confidencialidade profissional (Estatuto da OAB) e em conformidade com a Lei Geral de Proteção de Dados (LGPD). Ainda assim, orientamos não enviar documentos sensíveis antes da confirmação de ausência de conflito de interesses.",
      },
      {
        pergunta:
          "Qual é a diferença entre consultoria mensal (assessoria) e demanda pontual?",
        resposta:
          "Na assessoria contínua (partido mensal), o escritório atua de forma preventiva no dia a dia da empresa (revisão de contratos, dúvidas de RH, pareceres). Na demanda pontual, a contratação ocorre para um projeto específico, como uma reestruturação societária, adequação à LGPD ou processo judicial.",
      },
    ] as PerguntaFaq[],
  },

  // --------------------------------------------------------------------------
  // 10. DADOS DE LGPD E COOKIES
  // --------------------------------------------------------------------------
  lgpd: {
    ultimaAtualizacao: "15 de dezembro de 2026",
    encarregadoDpo:
      "Dra. Camila Valadares (Encarregada pelo Tratamento de Dados — DPO)",
    foroEleito: "Comarca de São Paulo — SP",
    cookiesTextoBanner:
      "Utilizamos cookies essenciais para o funcionamento seguro deste site e, mediante seu consentimento, cookies analíticos básicos para melhoria de desempenho. Não utilizamos cookies publicitários.",
  },
} as const;
