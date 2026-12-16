// Todo o conteúdo do currículo vive aqui. Para atualizar o site, edita só este ficheiro.







export const cv = {
  site: 'https://ricardo-dias.vercel.app',
  updated: 'dezembro de 2026',

  person: {
    name: 'Ricardo Santos Dias',
    role: 'Estudante de Informática',
    focus: 'Redes e Cibersegurança',
    school: 'Universidade da Maia — UMAIA',
    availability: 'Disponível para estágio curricular · 250 h · a partir de fev 2027',
    tagline:
      'Planeamento, configuração e diagnóstico de redes Cisco: VLANs, OSPF, segurança de camada 2 e NAT, em laboratório e em GNS3.',
    pitch:
      'Procuro um estágio curricular de 250 horas a partir de fevereiro de 2027, na zona da Maia, Matosinhos e Porto, ou em regime híbrido ou remoto.',
  },

  sections: [
    { id: 'sobre', label: 'Sobre', cli: 'show about' },
    { id: 'competencias', label: 'Competências', cli: 'show skills' },
    { id: 'projetos', label: 'Projetos', cli: 'show projects' },
    { id: 'percurso', label: 'Percurso', cli: 'traceroute carreira' },
    { id: 'contacto', label: 'Contacto', cli: 'show cdp neighbors' },
  ],

  about:
    'Estudante do 3.º ano da Licenciatura em Informática na Universidade da Maia (UMAIA), com foco em redes empresariais e infraestruturas de redes locais. Tenho prática em laboratório no planeamento, segmentação e diagnóstico de redes Cisco IOS: VLANs, switching, DHCP, OSPF e segurança de camada 2. Procuro um estágio curricular de 250 horas, a partir de fevereiro de 2027, para aplicar e consolidar esses conhecimentos na arquitetura, implementação e operação de redes empresariais ou industriais.',

  facts: [
    { label: 'Localização', value: 'Leça do Balio, Matosinhos — fácil deslocação na Maia, Matosinhos e Porto' },
    { label: 'Regime', value: 'Presencial, híbrido ou remoto · tempo inteiro ou parcial' },
    { label: 'Idiomas', value: 'Português nativo · Inglês avançado, leitura fluente de documentação técnica' },
    { label: 'Carta de condução', value: 'Categoria B' },
  ],

  skillGroups: [
    {
      id: 'switching',
      title: 'Switching e LAN',
      items: ['VLANs (802.1Q)', 'Trunks', 'VTP', 'DTP', 'Inter-VLAN (Router-on-a-Stick)', 'Switches L3 / SVIs', 'STP (PVST+, Rapid-PVST+)', 'EtherChannel (LACP, PAgP)'],
    },
    {
      id: 'routing',
      title: 'Routing e serviços IP',
      items: ['IPv4 e IPv6', 'VLSM', 'Routing estático e flutuante', 'OSPFv2 single-area', 'RIPv2', 'DHCPv4 (pools e relay)', 'NAT / PAT'],
    },
    {
      id: 'seguranca',
      title: 'Segurança de redes',
      items: ['ACLs standard e extended', 'Port Security', 'DHCP Snooping', 'Dynamic ARP Inspection', 'IP Source Guard', 'BPDU Guard', 'Root Guard', 'Private VLAN', 'SSHv2'],
    },
    {
      id: 'ferramentas',
      title: 'Ferramentas e sistemas',
      items: ['Cisco IOS CLI', 'Cisco Packet Tracer', 'GNS3', 'Linux (Ubuntu)', 'Git e GitHub'],
    },
    {
      id: 'dev',
      title: 'Desenvolvimento',
      secondary: true,
      items: ['Python', 'SQL / MySQL', 'Node.js', 'React', 'Docker', 'Kotlin', 'Jetpack Compose', 'Flutter', 'Supabase', 'Apache Spark', 'Internet das Coisas', 'Figma'],
    },
  ],

  softSkills: [
    'Diagnóstico estruturado de problemas',
    'Organização e rigor',
    'Autonomia e facilidade de aprendizagem',
    'Trabalho em equipa e pontualidade',
    'Atendimento ao público',
  ],

  featuredProject: {
    name: 'Rede empresarial em GNS3',
    context: 'Projeto de grupo (PBL) de Comunicação de Dados e Redes II e Segurança de Redes e Sistemas, com Rodrigo Esteves e Romeu Pinto',
    desc: 'Desenhámos e configurámos no GNS3 a rede de uma empresa com dois edifícios e um datacenter, ligados por um router central com saída para a Internet, usando routers e switches Cisco e servidores Ubuntu.',
    items: [
      'Endereçamento com VLSM',
      'VLANs e trunking',
      'Inter-VLAN routing (Router-on-a-Stick e legacy)',
      'Rotas estáticas flutuantes para redundância',
      'DHCP centralizado',
      'STP e EtherChannel (LACP)',
      'ACLs por segmento',
      'Port Security, BPDU Guard e Root Guard',
      'NAT / PAT para saída à Internet',
      'Private VLAN no datacenter',
      'Servidores HTTP e FTP',
    ],
    url: 'https://drive.google.com/drive/folders/1-oFBfrMcjdTDA7Zc7M9sFbXbjTK287Zk',
    urlLabel: 'Ver relatório e projeto GNS3',
  },

  projects: [
    {
      name: 'Laboratórios de routing dinâmico e segurança de camada 2',
      context: 'Cisco IOS · laboratórios da licenciatura',
      desc: 'Configuração e troubleshooting de redes com OSPFv2 single-area (cálculo de custos, eleição DR/BDR e interfaces passivas), NAT/PAT para acesso externo e políticas de segurança com ACLs, Port Security, DHCP Snooping e DAI.',
      tags: ['OSPFv2', 'NAT / PAT', 'ACLs', 'DHCP Snooping', 'DAI'],
    },
  ],

  devProjects: [
    {
      name: 'Locky — API REST com autenticação',
      context: 'Desenvolvimento Web II',
      desc: 'API REST em Node.js com vários níveis de autenticação (Basic Auth, MySQL com Sequelize, API Key e OAuth2 com GitHub), em Docker, e um frontend em React que a consome.',
      tags: ['Node.js', 'React', 'MySQL', 'Docker'],
    },
    {
      name: 'Saúde Prime++',
      context: 'Projeto de grupo',
      desc: 'App de gestão clínica com áreas para pacientes, médicos, receção e administração. Passei o design do Figma para Flutter na primeira versão e criei componentes reutilizáveis.',
      tags: ['Flutter', 'Supabase', 'Figma'],
    },
    {
      name: 'Análise de dados dos táxis de Nova Iorque',
      context: 'Sistemas Inteligentes e Data Mining e Big Data',
      desc: 'Análise exploratória do dataset NYC Yellow Taxi e modelo Naive Bayes em Python, em grupo.',
      tags: ['Python', 'Apache Spark'],
    },
    {
      name: 'Cesto',
      context: 'Computação Móvel',
      desc: 'App Android de lista de compras partilhada.',
      tags: ['Kotlin'],
      url: 'https://github.com/ricardodias06/Cesto',
      urlLabel: 'Código no GitHub',
    },
  ],

  path: [
    { when: '2021 – 2024', title: 'Ensino Secundário — Ciências e Tecnologias', org: 'Escola Secundária Augusto Gomes, Matosinhos', kind: 'edu' },
    {
      when: '2024 – 2027',
      title: 'Licenciatura em Informática (3.º ano)',
      org: 'Universidade da Maia — UMAIA',
      desc: 'Foco em redes, com as cadeiras de Comunicação de Dados e Redes I a IV. Conclusão prevista em 2027.',
      kind: 'edu',
    },
    {
      when: 'mai 2025 – presente',
      title: 'Voluntário',
      org: 'Banco Alimentar Contra a Fome do Porto',
      desc: 'Participo nas campanhas de recolha de alimentos num supermercado: entrego os sacos aos clientes, explico a campanha e incentivo as pessoas a doar.',
      kind: 'vol',
    },
    {
      when: 'out 2025 – presente',
      title: 'Operador de Loja (part-time)',
      org: 'Continente Bom Dia, Matosinhos',
      desc: 'Atendimento ao público, apoio na loja e organização das tarefas do dia a dia, com horário por escalas, em paralelo com o curso.',
      kind: 'work',
    },
    { when: 'fev 2027', title: 'Estágio curricular (250 h)', org: 'Próximo salto: a vossa empresa?', kind: 'next' },
  ],

  links: {
    email: 'ricardosantosdias06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ricardosantosdias06/',
    github: 'https://github.com/ricardodias06',
    pdf: '/ricardo-dias-cv.pdf',
  },
};


