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
    { fotos: [{ arquivo: "puc/2026-05-18.jpg", legenda: null }] },
    { fotos: [{ arquivo: "puc/2026-08-06.jpg", legenda: null }] },
    { fotos: [{ arquivo: "puc/2026-08-24.jpg", legenda: null }] },
    { fotos: [{ arquivo: "puc/2026-09-15.jpg", legenda: null }] },
    { fotos: [{ arquivo: "puc/2026-10-19.jpg", legenda: null }] },
  ],
};

// ---------- Experiência (da mais recente para a mais antiga) ----------
export const experiencias = [
];

// ---------- Eventos e congressos ----------
export const eventos = [
];
