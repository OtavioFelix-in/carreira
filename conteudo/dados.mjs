// Aqui ficam os textos do site de carreira. Quem escreve é o Otávio; o gerador só encaixa na página.
//
//   node ferramentas/gerar-site.mjs
//
// Todo texto tem português e inglês: [pt, en]. Onde não houver inglês, deixe o segundo vazio ("").
// Campo vazio (null ou []) não aparece na página.
// As fotos ficam em assets/fotos/<pasta>/ e entram pelo nome do arquivo.
// Exemplos de cada bloco: conteudo/LEIA-ME.md.

// ---------- Início ----------
export const inicio = {
  titulo: ["Oi! Meu nome é Otávio", "Hi! My name is Otávio"], // a primeira linha grande
  cargo: ["Sou DEV há 1 ano.", "I've been a DEV for 1 year."],          // a linha logo abaixo
  frase: null,  // o parágrafo de apresentação: ["...", "..."]
  foto: { arquivo: "inicio/foto.jpg", alt: ["Foto de Otávio Felix da Silva", "Photo of Otávio Felix da Silva"] },
};

// ---------- Sobre mim (logo abaixo do topo do Início) ----------
export const sobre = {
  titulo: ["Sobre mim", "About me"],
  foto: { arquivo: "sobre/foto.jpg", alt: ["Foto de Otávio Felix da Silva", "Photo of Otávio Felix da Silva"] },
  paragrafos: [
    ["Sou desenvolvedor há 1 ano e ainda estou em formação. Estudo Sistemas de Informação na PUC-Campinas.", "I've been a developer for 1 year and I'm still studying. I study Information Systems at PUC-Campinas."],
    ["Sou comunicativo e me dou bem com gente de áreas diferentes. Nos eventos de tecnologia, isso já virou boas conversas e contatos.", "I'm outgoing and get along with people from different fields. At tech events, that has already turned into good conversations and connections."],
    ["Sou brasileiro e nasci em Pedreira, São Paulo.", "I'm Brazilian and I was born in Pedreira, São Paulo."],
  ],
};

// ---------- Vida acadêmica (linha do tempo, logo abaixo do Sobre mim) ----------
export const vidaAcademica = {
  titulo: ["Vida acadêmica", "Academic life"],
  texto: ["Tenho vivido momentos incríveis na PUC-Campinas, onde a cada aula aprendo mais e entendo novos conceitos. Veja alguns momentos:", "I've been having incredible moments at PUC-Campinas, where in every class I learn more and understand new concepts. See some of them:"],
  logo: null,     // ex.: { arquivo: "puc/logo.svg", alt: ["Logo da PUC-Campinas", "PUC-Campinas logo"] }
  momentos: [   // do mais antigo para o mais recente; data, titulo e texto entram quando o Otávio escrever
    {
      texto: ["A PUC tem a iniciativa de colocar o aluno para desenvolver projetos. Com isso, além das aulas teóricas, temos a aplicação prática das tecnologias e a criação de software com um objetivo concreto.", "PUC has the initiative of putting students to work on projects. Because of this, besides theory classes, we get to apply technologies in practice and build software with a concrete goal."],
      fotos: [{ arquivo: "puc/2026-05-18.jpg", legenda: null }],
    },
    {
      texto: ["Com um acervo gigante, a PUC me dá a possibilidade de estudar autores e pensamentos diferentes sobre a criação de software, o que me ajuda nos projetos pessoais.", "With a huge library collection, PUC gives me the chance to study different authors and ways of thinking about software creation, which helps me with my personal projects."],
      fotos: [{ arquivo: "puc/2026-08-06.jpg", legenda: null }],
    },
    {
      texto: ["Com dois campus gigantes, a PUC garante networking e a possibilidade de falar com profissionais de diferentes áreas e cursos.", "With two huge campuses, PUC ensures networking and the chance to talk to professionals from different fields and courses."],
      fotos: [{ arquivo: "puc/2026-08-24.jpg", legenda: null }],
    },
    {
      texto: ["A PUC tem laboratórios de ponta, com uma estrutura de qualidade para quem estuda tecnologia. Eles ajudam muito nos projetos, porque nos dão o espaço e os recursos para colocar em prática o que aprendemos nas aulas.", "PUC has cutting-edge labs, with quality infrastructure for those who study technology. They help a lot with projects, because they give us the space and the resources to put into practice what we learn in class."],
      fotos: [{ arquivo: "puc/2026-09-15.jpg", legenda: null }],
    },
    {
      texto: ["Os professores são grandes profissionais, com bastante experiência de mercado. Isso faz diferença nas aulas, porque além da teoria aprendemos como as coisas funcionam na prática, no dia a dia de quem trabalha com tecnologia.", "The professors are great professionals with a lot of market experience. That makes a difference in class, because besides theory we learn how things work in practice, in the day-to-day of those who work in technology."],
      fotos: [{ arquivo: "puc/2026-10-19.jpg", legenda: null }],
    },
  ],
};

// ---------- Experiência (da mais recente para a mais antiga) ----------
export const experiencias = [
  {
    empresa: "AgRoss",
    periodo: ["mai de 2026 – out de 2026", "May 2026 – Oct 2026"],
    cargo: ["Estagiário de desenvolvimento", "Development intern"],
    texto: ["Estagiei no time de TI da AgRoss, atacadista de insumos agropecuários, desenvolvendo sistemas do banco à tela com Oracle, PL/SQL, PHP e JavaScript.", "I interned on the IT team at AgRoss, an agricultural inputs wholesaler, building systems from the database to the screen with Oracle, PL/SQL, PHP and JavaScript."],
    topicos: [
      ["Levei o financeiro da empresa para o novo ERP, com automação de processos e integrações via API REST com bancos, rodando sem intervenção humana, e ajudei na migração do sistema de logística.", "I moved the company's finance operations to the new ERP, with process automation and REST API integrations with banks, running without human intervention, and helped migrate the logistics system."],
      ["Ajudei a desenvolver o AgRoss Express, a IA que atende os clientes pelo WhatsApp.", "I helped develop AgRoss Express, the AI that serves customers on WhatsApp."],
      ["Criei, a partir de uma ideia minha, o sistema que monitora essa IA em tempo real pela API da Meta, com conversas, orçamentos, falhas e custos. A empresa passou a usá-lo.", "From an idea of my own, I created the system that monitors that AI in real time through the Meta API, with conversations, quotes, failures and costs. The company started using it."],
      ["Participei do CRM AgRoss e fiz painéis web de análise de dados de vendas e financeiro para as áreas de negócio.", "I took part in AgRoss CRM and built web dashboards analyzing sales and finance data for the business areas."],
      ["No dia a dia, também atendia e dava suporte aos usuários dos sistemas internos.", "Day to day, I also provided support to the users of the internal systems."],
    ],
    fotos: [
      { arquivo: "agross/2026-05-15.jpg", legenda: null },
      { arquivo: "agross/2026-06-03.jpg", legenda: null },
    ],
  },
  {
    empresa: "Arctest",
    periodo: ["ago de 2025 – abr de 2026", "Aug 2025 – Apr 2026"],
    cargo: ["Jovem aprendiz", "Young apprentice"],
    texto: ["Trabalhei com a documentação técnica de ensaios não destrutivos, dando suporte direto à diretoria técnica.", "I worked with the technical documentation for non-destructive testing, supporting the technical director directly."],
    topicos: [
      ["Reorganizei 20 anos de arquivos técnicos: achar um documento passou a ser imediato.", "I reorganized 20 years of technical files: finding a document became instant."],
      ["Criei um novo jeito de organizar os blocos de calibração, que aumentou a eficiência de consulta em cerca de 200% e facilitou as auditorias.", "I created a new way to organize the calibration blocks, which increased lookup efficiency by about 200% and made audits easier."],
      ["Formatava cerca de 4 relatórios por dia, em português e inglês, dentro das normas técnicas.", "I formatted about 4 reports a day, in Portuguese and English, following technical standards."],
      ["Controlei de 200 a 300 certificações de operadores, com rastreabilidade para auditoria.", "I handled 200 to 300 operator certifications, with traceability for audits."],
    ],
    fotos: [
      { arquivo: "arctest/2025-09-10.jpg", legenda: null },
      { arquivo: "arctest/2025-09-19.jpg", legenda: null },
      { arquivo: "arctest/2025-10-22.jpg", legenda: null },
    ],
  },
];

// ---------- Eventos e congressos ----------
export const eventos = [
  {
    nome: "DevFest Campinas 2026",
    data: ["28 de nov de 2026", "Nov 28, 2026"],
    subtitulo: ["Encontro de desenvolvedores", "Developer meetup"],
    texto: ["O DevFest Campinas, organizado pelo GDG Campinas, foi um encontro de desenvolvedores promovido na PUC, na edição de 10 anos do evento. Teve empresas como a Bosch e diversos profissionais da área.", "DevFest Campinas, organized by GDG Campinas, was a developer meetup hosted at PUC, in the event's 10-year edition. It had companies such as Bosch and many professionals from the field."],
    topicos: [
      ["Participei de uma apresentação prática de construção de site usando o Google AI Studio e fiz um mini site com o Gemini.", "I took part in a hands-on session on building a website with Google AI Studio and made a mini site with Gemini."],
      ["Encontrei muita gente da área de TI, inclusive veteranos do meu curso de Sistemas de Informação e de outros cursos da PUC-Campinas.", "I met many people from the IT field, including seniors from my Information Systems course and from other courses at PUC-Campinas."],
    ],
    fotos: [
      { arquivo: "devfest/01-banner.jpg", legenda: null },
      { arquivo: "devfest/02-cracha.jpg", legenda: null },
      { arquivo: "devfest/03-ai-studio.jpg", legenda: null },
    ],
  },
  {
    nome: "Feira de Estágios da PUC-Campinas",
    data: ["30 de set de 2026", "Sep 30, 2026"],
    subtitulo: ["Duas palestras", "Two talks"],
    texto: ["Participei de duas palestras na Feira de Estágios da PUC-Campinas: uma com a equipe do Agibank e outra com um líder de cibersegurança da Bosch.", "I attended two talks at the PUC-Campinas Internship Fair: one with the Agibank team and another with a cybersecurity leader from Bosch."],
    topicos: [
      ["Agibank: Como é a cultura do banco que foi listado na maior bolsa de valores do mundo (50 minutos).", "Agibank: What the culture is like at the bank that was listed on the world's largest stock exchange (50 minutes)."],
      ["Bosch: Carreira na engenharia e a cibersegurança no mundo automotivo (50 minutos).", "Bosch: A career in engineering and cybersecurity in the automotive world (50 minutes)."],
    ],
    links: [
      { href: "assets/certificados/feira-estagios-agibank.pdf", texto: ["Certificado: Agibank (PDF)", "Certificate: Agibank (PDF)"] },
      { href: "assets/certificados/feira-estagios-bosch.pdf", texto: ["Certificado: Bosch (PDF)", "Certificate: Bosch (PDF)"] },
    ],
    fotos: [
      { arquivo: "feira-estagios/01-agibank.jpg", legenda: null },
      { arquivo: "feira-estagios/02-bosch.jpg", legenda: null },
    ],
  },
  {
    nome: "28ª Semana Integrada da PUC-Campinas",
    data: ["23 e 24 de set de 2026", "Sep 23–24, 2026"],
    subtitulo: ["Três palestras", "Three talks"],
    texto: ["Na Semana Integrada da PUC-Campinas, promovida pela Escola Politécnica, teve várias palestras, e eu participei de três.", "At PUC-Campinas's Integrated Week, held by the Polytechnic School, there were many talks, and I attended three."],
    topicos: [
      ["Palestra com a presidente do CREA São Paulo.", "A talk with the president of CREA São Paulo."],
      ["Palestra com engenheiros da Eaton.", "A talk with engineers from Eaton."],
      ["Palestra com uma líder de cibersegurança da CPQD: \"CPQD 50 anos: história de suas soluções e AppSec para os desafios do futuro\".", "A talk with a cybersecurity leader from CPQD: \"CPQD 50 years: the history of its solutions and AppSec for the challenges of the future\"."],
    ],
    fotos: [
      { arquivo: "semana-integrada/01-abertura.jpg", legenda: null },
      { arquivo: "semana-integrada/02-semana-integrada.jpg", legenda: null },
      { arquivo: "semana-integrada/03-palco.jpg", legenda: null },
      { arquivo: "semana-integrada/04-palestrante.jpg", legenda: null },
      { arquivo: "semana-integrada/05-eaton-1.jpg", legenda: null },
      { arquivo: "semana-integrada/06-eaton-2.jpg", legenda: null },
      { arquivo: "semana-integrada/07-cpqd-titulo.jpg", legenda: null },
      { arquivo: "semana-integrada/08-cpqd.jpg", legenda: null },
    ],
  },
];
