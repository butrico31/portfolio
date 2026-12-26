// Todo o conteúdo do currículo. Para trocar texto do site, edite só este arquivo.
export const cv = {
  nome: 'Vinicius Butrico de Freitas',
  handle: 'butrico31',
  funcao: 'Desenvolvedor Full Stack',
  titulos: [
    'Full Stack Developer',
    'APIs REST em Node.js',
    'Java Spring Boot',
    'Vue.js e React',
    'Automações em N8N',
    'Integrações de pagamento',
    'Salesforce · LWC',
    'Agentes de IA',
  ],
  local: 'Mogi Guaçu · SP',
  email: 'vinicius@butrico.com.br',
  telefone: '(19) 98975-1609',
  github: 'github.com/butrico31',
  linkedin: 'linkedin.com/in/vinicius-butrico-de-freitas-82912a240',
  site: 'butrico.com.br',
  resumo:
    'APIs REST, integração de gateways de pagamento e automações que ligam sistemas que não foram feitos para conversar. Node.js e Spring Boot no backend, Vue e React na frente, N8N no meio de campo.',
  status: 'Estagiário Salesforce na BeeCloud · aberto a freelance',
  idiomas: [
    ['Português', 'nativo'],
    ['Inglês', 'básico-intermediário'],
  ],
  experiencia: [
    {
      cargo: 'Estagiário Desenvolvedor Salesforce',
      empresa: 'BeeCloud Solutions',
      periodo: 'abr/2026 — out/2026',
      bullets: [
        'Desenvolvimento e customização em Sales Cloud e Service Cloud.',
        'Automações com Flow Builder e Process Builder.',
        'Componentes de front-end em LWC (Lightning Web Components).',
        'Integrações REST com sistemas externos.',
        'Configuração de ambientes: perfis, permissões e objetos customizados.',
      ],
    },
    {
      cargo: 'Desenvolvedor de Software JR',
      empresa: 'Imersa Tecnologia',
      periodo: 'jul/2025 — abr/2026',
      bullets: [
        'Automações full stack com N8N, Node.js e Java Spring Boot: onboarding de cliente, contratos e geração de LDR para prospecção.',
        'APIs REST consumidas por aplicações internas e externas.',
        'ChatBots de WhatsApp para atendimento e aviso automático de reuniões.',
        'CRM construído sobre o ClickUp como plataforma central.',
        'Agentes de IA em N8N para automação de tarefas.',
        'Landing pages responsivas em React e Vue.js.',
      ],
    },
    
  ],
  // `fluxo` desenha o caminho dos dados de cada trabalho.
  projetos: [
    {
      title: 'NeuroCorp',
      client: 'Projeto pessoal',
      description:
        'WhatsApp, agente de IA e CRM no mesmo fluxo. Atende várias empresas e mantém o contexto entre a conversa e a operação.',
      fluxo: ['WhatsApp', 'Agente de IA', 'CRM'],
      tags: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'OpenAI'],
      repo: 'github.com/butrico31/NeuroCorp',
    },
    {
      title: 'SakaTech',
      client: 'Projeto acadêmico',
      year: '2025',
      description:
        'API REST com autenticação JWT e autorização por papéis. Stripe para cobrança e estorno, bcrypt para senhas.',
      fluxo: ['Login com JWT', 'API em Node.js', 'Cobrança no Stripe'],
      tags: ['Node.js', 'MongoDB', 'Stripe', 'JWT'],
    },
    {
      title: 'FinancSUS',
      client: 'Projeto acadêmico',
      year: '2025',
      description:
        'Doações em modelo marketplace, com login, gestão de conta, upload de imagens e divisão do pagamento entre as partes.',
      fluxo: ['Front-end em Vue', 'API com OAuth2', 'Split no Mercado Pago'],
      tags: ['Vue.js', 'Node.js', 'OAuth2', 'JWT'],
    },
    {
      title: 'Onboarding automatizado',
      client: 'Imersa Tecnologia',
      year: '2025',
      description:
        'O cliente entra, o contrato é gerado, as mensagens saem e as tarefas aparecem no CRM sem ninguém digitar duas vezes.',
      fluxo: ['Novo cliente', 'Contrato', 'WhatsApp', 'Tarefas no CRM'],
      tags: ['N8N', 'Spring Boot', 'WhatsApp'],
    },
    {
      title: 'CRM sobre ClickUp',
      client: 'Imersa Tecnologia',
      year: '2025',
      description:
        'Pipeline comercial, campos customizados e integrações que transformaram uma ferramenta de tarefas no CRM da operação.',
      fluxo: ['Integrações', 'API do ClickUp', 'Pipeline comercial'],
      tags: ['ClickUp API', 'Node.js'],
    },
  ],
  entregas: [
    { title: 'Agentes de IA em N8N', meta: 'Automação de tarefas · Imersa', year: '2025' },
    { title: 'ChatBot de WhatsApp', meta: 'Atendimento e notificações', year: '2025' },
    { title: 'Geração de LDR', meta: 'Prospecção automatizada', year: '2025' },
    { title: 'Landing pages React / Vue', meta: 'Front-end responsivo', year: '2025' },
  ],
  stack: [
    ['Linguagens', ['JavaScript', 'Java']],
    ['Back-end', ['Node.js', 'Spring Boot', 'APIs REST', 'JWT', 'bcrypt']],
    ['Front-end', ['Vue.js', 'React', 'LWC']],
    ['Dados', ['PostgreSQL', 'MongoDB', 'Redis']],
    ['Integrações', ['Stripe', 'Mercado Pago', 'OAuth2', 'N8N', 'ClickUp', 'Salesforce']],
    ['Infra', ['Git', 'Docker', 'SSL', 'CI/CD básico']],
  ],
  formacao: [
    {
      curso: 'Bacharelado em Sistemas de Informação',
      escola: 'FHO Uniararas',
      periodo: '2023 — 2026 (previsto)',
      nota: '8º semestre',
    },
    {
      curso: 'Técnico em Mecatrônica',
      escola: 'ETEC Pedro Ferreira Alves',
      periodo: '2020 — 2022',
    },
  ],
}
