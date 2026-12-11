// Aqui ficam os textos do site de carreira. Quem escreve é o Otávio; o gerador só encaixa na página.
//
//   node ferramentas/gerar-site.mjs
//
// Todo texto tem português e inglês: [pt, en]. Onde não houver inglês, deixe o segundo vazio ("").
// Campo vazio (null ou []) não aparece na página.
// As fotos ficam em assets/fotos/<pasta>/ e entram pelo nome do arquivo.
// Veja conteudo/LEIA-ME.md para um exemplo de cada bloco.

// ---------- Início ----------
export const inicio = {
  cargo: null,  // ex.: ["...", "..."]
  frase: null,  // o parágrafo de apresentação: ["...", "..."]
  foto: null,   // ex.: { arquivo: "inicio/foto.jpg", alt: ["...", "..."] }
};

// ---------- Experiência (da mais recente para a mais antiga) ----------
export const experiencias = [
  // {
  //   empresa: "Nome da empresa",
  //   periodo: ["mar de 2026 – atual", "Mar 2026 – present"],
  //   cargo: ["Seu cargo", "Your role"],
  //   topicos: [["Um tópico escrito por você", "A point written by you"]],
  //   fotos: [{ arquivo: "empresa/foto1.jpg", legenda: ["Legenda", "Caption"] }],
  // },
];

// ---------- Eventos e congressos ----------
export const eventos = [
  // {
  //   nome: ["Nome do evento", "Event name"],
  //   data: ["out de 2026", "Oct 2026"],
  //   local: "Cidade",
  //   texto: ["O que você viveu lá", "What you did there"],
  //   fotos: [{ arquivo: "evento/foto1.jpg", legenda: null }],
  // },
];
