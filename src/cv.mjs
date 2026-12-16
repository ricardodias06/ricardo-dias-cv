// Todo o conteúdo do site está aqui. Para atualizar, edita só este ficheiro.

export const cv = {
  site: 'https://ricardo-santos-dias.vercel.app',
  updated: 'dezembro de 2026',

  person: {
    name: 'Ricardo Santos Dias',
    headline: 'Estudante de Informática na Universidade da Maia, com foco em redes e cibersegurança.',
    availability: 'À procura de estágio curricular (250 horas) a partir de fevereiro de 2027.',
    location: 'Leça do Balio, Matosinhos',
    photo: '/foto.webp', // gerada com: npm run photo -- caminho/para/a-foto.jpg
  },

  // Ordem das secções na página e na topologia.
  sections: [
    { id: 'sobre', label: 'Sobre' },
    { id: 'competencias', label: 'Competências' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'experiencia', label: 'Experiência' },
    { id: 'formacao', label: 'Formação' },
    { id: 'contacto', label: 'Contacto' },
  ],

  about: [
    'Estou no 3.º ano da licenciatura em Informática na Universidade da Maia e o meu foco são as redes. Nas cadeiras de Comunicação de Dados e Redes trabalho com equipamento Cisco em laboratório e no GNS3: VLANs, switching, routing com OSPF, DHCP e segurança de camada 2.',
    'Procuro um estágio curricular de 250 horas, a partir de fevereiro de 2027, numa equipa que desenhe, implemente ou mantenha redes empresariais ou industriais. Desde outubro de 2025 trabalho em part-time, em paralelo com o curso.',
  ],

  facts: [
    { label: 'Localização', value: 'Leça do Balio, Matosinhos. Desloco-me facilmente para a Maia, Matosinhos e Porto.' },
    { label: 'Disponibilidade', value: 'A partir de fevereiro de 2027. Presencial, híbrido ou remoto.' },
    { label: 'Línguas', value: 'Português (nativo) e inglês (avançado).' },
    { label: 'Carta de condução', value: 'Categoria B.' },
  ],

  skills: [
    {
      title: 'Switching',
      items: ['VLANs e trunking (802.1Q)', 'VTP e DTP', 'inter-VLAN routing (router-on-a-stick e SVIs em switches L3)', 'STP (PVST+ e Rapid PVST+)', 'EtherChannel (LACP e PAgP)'],
    },
    {
      title: 'Routing e serviços IP',
      items: ['IPv4 e IPv6 com VLSM', 'rotas estáticas e flutuantes', 'OSPFv2 em área única', 'RIPv2', 'DHCPv4 (pools e relay)', 'NAT e PAT'],
    },
    {
      title: 'Segurança',
      items: ['ACLs standard e extended', 'port security', 'DHCP snooping', 'dynamic ARP inspection', 'IP source guard', 'BPDU guard e root guard', 'private VLANs', 'SSHv2'],
    },
    {
      title: 'Ferramentas',
      items: ['Cisco IOS', 'Packet Tracer', 'GNS3', 'Linux (Ubuntu)', 'Git e GitHub'],
    },
    {
      title: 'Programação',
      items: ['Python', 'SQL (MySQL)', 'Node.js', 'React', 'Docker', 'Kotlin', 'Flutter', 'Supabase', 'Apache Spark'],
    },
  ],

  featuredProject: {
    name: 'Rede empresarial em GNS3',
    meta: 'Projeto de grupo de Comunicação de Dados e Redes II e Segurança de Redes e Sistemas, com Rodrigo Esteves e Romeu Pinto.',
    desc: [
      'Desenhámos a rede de uma empresa com dois edifícios e um datacenter, ligados a um router central com saída para a Internet, e configurámo-la no GNS3 com routers e switches Cisco e servidores Ubuntu (HTTP e FTP).',
      'Endereçamento com VLSM, VLANs e trunking, inter-VLAN routing (router-on-a-stick e legacy), rotas estáticas flutuantes para redundância, DHCP centralizado, STP e EtherChannel com LACP. Na parte de segurança: ACLs por segmento, port security, BPDU guard e root guard, NAT/PAT e private VLANs no datacenter.',
    ],
    url: 'https://drive.google.com/drive/folders/1-oFBfrMcjdTDA7Zc7M9sFbXbjTK287Zk',
    urlLabel: 'Relatório e ficheiros do projeto',
  },

  projects: [
    {
      name: 'Laboratórios de routing e segurança de camada 2',
      meta: 'Cisco IOS, aulas práticas',
      desc: 'Configuração e troubleshooting de OSPFv2 (custos, eleição de DR/BDR e interfaces passivas), NAT/PAT e políticas de acesso com ACLs, port security, DHCP snooping e DAI.',
    },
    {
      name: 'Locky',
      meta: 'Desenvolvimento Web II',
      desc: 'API REST em Node.js com quatro formas de autenticação (Basic Auth, utilizadores em MySQL com Sequelize, API key e OAuth2 com o GitHub), em Docker, e um frontend em React que a usa.',
    },
    {
      name: 'Saúde Prime++',
      meta: 'Projeto de grupo',
      desc: 'App de gestão clínica para pacientes, médicos, receção e administração, em Flutter e Supabase. Na primeira versão passei o design do Figma para Flutter e fiz alguns componentes reutilizáveis.',
    },
    {
      name: 'Táxis de Nova Iorque',
      meta: 'Sistemas Inteligentes e Data Mining e Big Data',
      desc: 'Análise exploratória do dataset NYC Yellow Taxi e um modelo Naive Bayes, em Python e Apache Spark.',
    },
    {
      name: 'Cesto',
      meta: 'Computação Móvel',
      desc: 'App Android de listas de compras partilhadas, em Kotlin.',
      url: 'https://github.com/ricardodias06/Cesto',
      urlLabel: 'Código',
    },
  ],

  experience: [
    {
      when: 'out. 2025 – hoje',
      title: 'Operador de loja (part-time)',
      org: 'Continente Bom Dia, Matosinhos',
      desc: 'Atendimento ao público, apoio na loja e organização das tarefas do dia a dia, em horário por escalas.',
    },
    {
      when: 'mai. 2025 – hoje',
      title: 'Voluntário',
      org: 'Banco Alimentar Contra a Fome do Porto',
      desc: 'Campanhas de recolha de alimentos em supermercados: entrego os sacos, explico a campanha e incentivo as pessoas a contribuir.',
    },
  ],

  education: [
    {
      when: '2024 – 2027',
      title: 'Licenciatura em Informática',
      org: 'Universidade da Maia (UMAIA)',
      desc: 'Atualmente no 3.º ano. Foco em redes, com as cadeiras de Comunicação de Dados e Redes I a IV.',
    },
    {
      when: '2021 – 2024',
      title: 'Ensino secundário, Ciências e Tecnologias',
      org: 'Escola Secundária Augusto Gomes, Matosinhos',
    },
  ],

  links: {
    email: 'ricardosantosdias06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ricardosantosdias06/',
    github: 'https://github.com/ricardodias06',
    pdf: '/ricardo-dias-cv.pdf',
  },
};
