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
  titulo: ["Oi! Meu nome é Otávio", ""], // a primeira linha grande
  cargo: ["Sou DEV a 1 ano.", ""],          // a linha logo abaixo
  frase: null,  // o parágrafo de apresentação: ["...", "..."]
  foto: { arquivo: "inicio/foto.jpg", alt: ["Foto de Otávio Felix da Silva", "Photo of Otávio Felix da Silva"] },
};

// ---------- Sobre mim (logo abaixo do topo do Início) ----------
export const sobre = {
  titulo: ["Sobre mim", "About me"],
  foto: { arquivo: "sobre/foto.jpg", alt: ["Foto de Otávio Felix da Silva", "Photo of Otávio Felix da Silva"] },
  paragrafos: [
    ["Sou desenvolvedor há 1 ano e ainda estou em formação. Estudo Sistemas de Informação na PUC-Campinas.", ""],
    ["Sou uma pessoa simpática e gosto de fazer amigos.", ""],
    ["Sou brasileiro e nasci em Pedreira, São Paulo.", ""],
  ],
};

// ---------- Vida acadêmica (linha do tempo, logo abaixo do Sobre mim) ----------
export const vidaAcademica = {
  titulo: ["Vida acadêmica", "Academic life"],
  texto: ["Tenho vivido momentos incríveis na PUC-Campinas, onde a cada aula aprendo mais e entendo novos conceitos. Veja alguns momentos:", ""],
  logo: null,     // ex.: { arquivo: "puc/logo.svg", alt: ["Logo da PUC-Campinas", "PUC-Campinas logo"] }
  momentos: [   // do mais antigo para o mais recente; data, titulo e texto entram quando o Otávio escrever
    {
      texto: ["A PUC tem a iniciativa de colocar o aluno para desenvolver projetos. Com isso, além das aulas teóricas, temos a aplicação prática das tecnologias e a criação de software com um objetivo concreto.", ""],
      fotos: [{ arquivo: "puc/2026-05-18.jpg", legenda: null }],
    },
    {
      texto: ["Com um acervo gigante, a PUC me dá a possibilidade de estudar autores e pensamentos diferentes sobre a criação de software, o que me ajuda nos projetos pessoais.", ""],
      fotos: [{ arquivo: "puc/2026-08-06.jpg", legenda: null }],
    },
    {
      texto: ["Com dois campus gigantes, a PUC garante networking e a possibilidade de falar com profissionais de diferentes áreas e cursos.", ""],
      fotos: [{ arquivo: "puc/2026-08-24.jpg", legenda: null }],
    },
    {
      texto: ["A PUC tem laboratórios de ponta, com uma estrutura de qualidade para quem estuda tecnologia. Eles ajudam muito nos projetos, porque nos dão o espaço e os recursos para colocar em prática o que aprendemos nas aulas.", ""],
      fotos: [{ arquivo: "puc/2026-09-15.jpg", legenda: null }],
    },
    {
      texto: ["Os professores são grandes profissionais, com bastante experiência de mercado. Isso faz diferença nas aulas, porque além da teoria aprendemos como as coisas funcionam na prática, no dia a dia de quem trabalha com tecnologia.", ""],
      fotos: [{ arquivo: "puc/2026-10-19.jpg", legenda: null }],
    },
  ],
};

// ---------- Experiência (da mais recente para a mais antiga) ----------
export const experiencias = [
  {
    empresa: "AgRoss",
    periodo: ["mai de 2026 – out de 2026", ""],
    cargo: ["Estagiário de desenvolvimento", ""],
    texto: ["Estagiei no time de TI da AgRoss, atacadista de insumos agropecuários, desenvolvendo sistemas do banco à tela com Oracle, PL/SQL, PHP e JavaScript.", ""],
    topicos: [
      ["Levei o financeiro da empresa para o novo ERP, com automação de processos e integrações via API REST com bancos, rodando sem intervenção humana, e ajudei na migração do sistema de logística.", ""],
      ["Ajudei a desenvolver o AgRoss Express, a IA que atende os clientes pelo WhatsApp.", ""],
      ["Criei, a partir de uma ideia minha, o sistema que monitora essa IA em tempo real pela API da Meta, com conversas, orçamentos, falhas e custos. A empresa passou a usá-lo.", ""],
      ["Participei do CRM AgRoss e fiz painéis web de análise de dados de vendas e financeiro para as áreas de negócio.", ""],
      ["No dia a dia, também atendia e dava suporte aos usuários dos sistemas internos.", ""],
    ],
    fotos: [
      { arquivo: "agross/2026-05-15.jpg", legenda: null },
      { arquivo: "agross/2026-06-03.jpg", legenda: null },
    ],
  },
  {
    empresa: "Arctest",
    periodo: ["ago de 2025 – abr de 2026", ""],
    cargo: ["Jovem aprendiz", ""],
    texto: ["Trabalhei com a documentação técnica de ensaios não destrutivos, dando suporte direto à diretoria técnica.", ""],
    topicos: [
      ["Reorganizei 20 anos de arquivos técnicos: achar um documento passou a ser imediato.", ""],
      ["Criei um novo jeito de organizar os blocos de calibração, que aumentou a eficiência de consulta em cerca de 200% e facilitou as auditorias.", ""],
      ["Formatava cerca de 4 relatórios por dia, em português e inglês, dentro das normas técnicas.", ""],
      ["Controlei de 200 a 300 certificações de operadores, com rastreabilidade para auditoria.", ""],
    ],
    fotos: [
      { arquivo: "arctest/2025-09-19.jpg", legenda: null },
      { arquivo: "arctest/2025-10-22.jpg", legenda: null },
    ],
  },
];

// ---------- Eventos e congressos ----------
export const eventos = [
];
