// Gera as páginas do site de carreira a partir de conteudo/dados.mjs.
//   node ferramentas/gerar-site.mjs
// Escreve index.html, experiencia.html, qualificacoes.html, eventos.html e contato.html.
// O cabeçalho e o rodapé ficam só aqui, então as cinco páginas sempre têm o mesmo.
import { writeFileSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inicio, sobre, vidaAcademica, experiencias, eventos } from "../conteudo/dados.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const URL_SITE = "https://otaviofelix-in.github.io/carreira/";
const URL_DEV = "https://otaviofelix-in.github.io/dev/";
const NOME = "Otávio Felix da Silva";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Texto bilíngue [pt, en]: o português fica na tag e o inglês no data-en. Sem inglês, não põe data-en.
const t = (par) => (par[1] ? `data-en="${esc(par[1])}">` : ">") + esc(par[0]);
const vazio = (v) => v == null || (Array.isArray(v) && v.length === 0) || (Array.isArray(v) && v[0] === "");
const versao = (rel) => `?v=${Math.floor(statSync(join(RAIZ, rel)).mtimeMs / 1000)}`;

// Os estilos, na ordem em que valem (os de baixo vencem os de cima quando empatam)
const CSS = ["fontes", "estilo", "paginas"];
const linksCss = () => CSS.map((n) => `<link rel="stylesheet" href="css/${n}.css${versao(`css/${n}.css`)}">`).join("\n");

const PAGINAS = [
  { arq: "index.html", nome: ["Início", "Home"] },
  { arq: "experiencia.html", nome: ["Experiência", "Experience"] },
  { arq: "qualificacoes.html", nome: ["Qualificações", "Qualifications"] },
  { arq: "eventos.html", nome: ["Eventos", "Events"] },
  { arq: "contato.html", nome: ["Contato", "Contact"] },
];

const DESCRICOES = {
  "index.html": ["Carreira de Otávio Felix da Silva.", "Career of Otávio Felix da Silva."],
  "experiencia.html": ["Experiência profissional de Otávio Felix da Silva.", "Work experience of Otávio Felix da Silva."],
  "qualificacoes.html": ["Cursos e certificados de Otávio Felix da Silva.", "Courses and certificates of Otávio Felix da Silva."],
  "eventos.html": ["Congressos e eventos de que Otávio Felix da Silva participou.", "Conferences and events Otávio Felix da Silva took part in."],
  "contato.html": ["Fale com Otávio Felix da Silva: e-mail, LinkedIn, GitHub e currículo em PDF.", "Get in touch with Otávio Felix da Silva: email, LinkedIn, GitHub and a resume in PDF."],
};

function cabeca(pagina) {
  const titulo = pagina.arq === "index.html" ? [NOME, NOME] : [`${pagina.nome[0]} — ${NOME}`, `${pagina.nome[1]} — ${NOME}`];
  const desc = DESCRICOES[pagina.arq];
  const links = PAGINAS.map((p) => `      <a href="${p.arq}"${p.arq === pagina.arq ? ' class="atual" aria-current="page"' : ""} ${t(p.nome)}</a>`).join("\n");
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script>document.documentElement.classList.add("com-js")</script>
<meta name="theme-color" content="#15110d">
<title data-en="${esc(titulo[1])}">${esc(titulo[0])}</title>
<meta name="description" content="${esc(desc[0])}" data-en-content="${esc(desc[1])}">
<meta property="og:site_name" content="${NOME}">
<meta property="og:title" content="${esc(titulo[0])}">
<meta property="og:description" content="${esc(desc[0])}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${URL_SITE}${pagina.arq === "index.html" ? "" : pagina.arq}">
<meta property="og:image" content="${URL_SITE}assets/previa.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Otávio Felix da Silva — Carreira: experiência, qualificações e eventos">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg?v=2" type="image/svg+xml">
<link rel="icon" href="assets/favicon-32.png?v=2" sizes="32x32" type="image/png">
<link rel="icon" href="assets/favicon-48.png?v=2" sizes="48x48" type="image/png">
<link rel="shortcut icon" href="favicon.ico?v=2">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png?v=2">
${linksCss()}
</head>
<body>

<a class="pular-conteudo" href="#conteudo" data-en="Skip to content">Pular para o conteúdo</a>

<header class="cabecalho" id="cabecalho">
  <div class="cabecalho-miolo">
    <a href="index.html" class="cabecalho-logo" aria-label="${NOME} — início"><span class="cabecalho-logo-marca" aria-hidden="true"></span></a>
    <nav class="cabecalho-links" id="cabecalho-links">
${links}
      <a href="${URL_DEV}" data-en="Projects ↗">Projetos ↗</a>
    </nav>
    <button id="botao-idioma" class="botao-idioma" aria-label="Switch language / Mudar idioma" title="PT / EN">
      <span id="botao-idioma-rotulo">EN</span>
    </button>
    <button id="botao-menu" class="botao-menu" aria-label="Abrir menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<main id="conteudo">
`;
}

function rodape() {
  return `</main>

<footer class="rodape">
  <p>${NOME} · Paulínia, SP · <span id="ano"></span></p>
  <p class="rodape-links"><a href="https://www.linkedin.com/in/otaviofelix" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/OtavioFelix-in" target="_blank" rel="noopener">GitHub</a><a href="contato.html" data-en="Contact">Contato</a></p>
</footer>

<script type="module" src="js/main.js${versao("js/main.js")}"></script>
</body>
</html>
`;
}

const botoesCurriculo = (centro) => `    <div class="apresentacao-acoes${centro ? " apresentacao-acoes-centro" : ""}">
      <a href="assets/curriculo-otavio-felix.pdf" class="botao botao-principal" download data-en="Resume in PDF (PT)">Currículo em PDF (PT)</a>
      <a href="assets/resume-otavio-felix.pdf" class="botao botao-vazado" download>Resume in PDF (EN)</a>
    </div>`;

function galeria(fotos) {
  if (vazio(fotos)) return "";
  const itens = fotos
    .map((f) => {
      const legenda = f.legenda && !vazio(f.legenda) ? `<figcaption ${t(f.legenda)}</figcaption>` : "";
      return `        <figure><img src="assets/fotos/${f.arquivo}" alt="" loading="lazy">${legenda}</figure>`;
    })
    .join("\n");
  return `      <div class="galeria">\n${itens}\n      </div>\n`;
}

// ---------- páginas ----------
function secaoSobre() {
  if (vazio(sobre.paragrafos)) return "";
  const foto = sobre.foto
    ? `      <div class="sobre-foto"><img src="assets/fotos/${sobre.foto.arquivo}" alt="${esc(sobre.foto.alt ? sobre.foto.alt[0] : "")}" loading="lazy"></div>\n`
    : "";
  const paragrafos = sobre.paragrafos.map((x) => `        <p ${t(x)}</p>`).join("\n");
  return `
  <section class="secao secao-sobre" id="sobre">
    <div class="sobre-grade${sobre.foto ? "" : " sobre-sem-foto"}">
      <div class="sobre-texto">
        <h2 class="secao-titulo" ${t(sobre.titulo)}</h2>
${paragrafos}
      </div>
${foto}    </div>
  </section>
`;
}

// Um momento da linha do tempo: as fotos de um lado, o texto do outro (o CSS alterna os lados).
// Campos: data, titulo, subtitulo, texto (um parágrafo [pt, en]), paragrafos (vários), topicos, fotos.
function momentoHtml(m) {
  const paragrafos = [...(vazio(m.texto) ? [] : [m.texto]), ...(m.paragrafos || [])];
  const corpo = [
    vazio(m.data) ? "" : `          <p class="momento-data" ${t(m.data)}</p>\n`,
    vazio(m.titulo) ? "" : `          <h3 class="momento-titulo" ${t(m.titulo)}</h3>\n`,
    vazio(m.subtitulo) ? "" : `          <p class="momento-subtitulo" ${t(m.subtitulo)}</p>\n`,
    paragrafos.map((x) => `          <p class="momento-texto" ${t(x)}</p>\n`).join(""),
    vazio(m.topicos) ? "" : `          <ul class="momento-topicos">\n${m.topicos.map((x) => `            <li ${t(x)}</li>`).join("\n")}\n          </ul>\n`,
  ].join("");
  const fotos = galeria(m.fotos);
  return `      <li class="momento${corpo ? " momento-com-texto" : ""}">
${fotos ? `        <div class="momento-fotos">\n${fotos.replace(/^/gm, "  ")}        </div>\n` : ""}${corpo ? `        <div class="momento-corpo">\n${corpo}        </div>\n` : ""}      </li>`;
}

function secaoVidaAcademica() {
  if (vazio(vidaAcademica.titulo)) return "";
  const logo = vidaAcademica.logo
    ? `    <img class="academica-logo" src="assets/${vidaAcademica.logo.arquivo}" alt="${esc(vidaAcademica.logo.alt ? vidaAcademica.logo.alt[0] : "")}">\n`
    : "";
  const momentos = vazio(vidaAcademica.momentos)
    ? ""
    : `    <ol class="linha-do-tempo">
${vidaAcademica.momentos.map(momentoHtml).join("\n")}
    </ol>
`;
  return `
  <section class="secao secao-academica" id="vida-academica">
${logo}    <h2 class="secao-titulo" ${t(vidaAcademica.titulo)}</h2>
${vazio(vidaAcademica.texto) ? "" : `    <p class="academica-texto" ${t(vidaAcademica.texto)}</p>\n`}${momentos}  </section>
`;
}

function paginaInicio(p) {
  const foto = inicio.foto
    ? `      <div class="apresentacao-foto"><img src="assets/fotos/${inicio.foto.arquivo}" alt="${esc(inicio.foto.alt ? inicio.foto.alt[0] : "")}"></div>\n`
    : "";
  return (
    cabeca(p) +
    `
  <section class="apresentacao${inicio.foto ? "" : " apresentacao-sem-foto"}" id="topo">
    <div class="apresentacao-miolo">
${foto}      <div class="apresentacao-texto">
        <h1 ${vazio(inicio.titulo) ? `>${NOME}` : t(inicio.titulo)}</h1>
${vazio(inicio.cargo) ? "" : `        <p class="apresentacao-cargo" ${t(inicio.cargo)}</p>\n`}${vazio(inicio.frase) ? "" : `        <p class="apresentacao-frase" ${t(inicio.frase)}</p>\n`}      </div>
    </div>
  </section>
` +
    secaoSobre() +
    secaoVidaAcademica() +
    rodape()
  );
}

// Experiência: à esquerda da linha ficam a empresa e o período; à direita, uma faixa de fotos,
// o cargo, o texto principal e os tópicos. Da mais recente para a mais antiga.
function experienciaHtml(e) {
  const paragrafos = [...(vazio(e.texto) ? [] : [e.texto]), ...(e.paragrafos || [])];
  const fotos = vazio(e.fotos)
    ? ""
    : `        <div class="exp-fotos" tabindex="0" role="group" aria-label="Fotos">\n${e.fotos
        .map((f) => `          <figure><img src="assets/fotos/${f.arquivo}" alt="" loading="lazy">${f.legenda && !vazio(f.legenda) ? `<figcaption ${t(f.legenda)}</figcaption>` : ""}</figure>`)
        .join("\n")}\n        </div>\n`;
  return `      <li class="exp">
        <div class="exp-rotulo">
          <h2 class="exp-empresa">${esc(e.empresa)}</h2>
${vazio(e.periodo) ? "" : `          <p class="exp-periodo" ${t(e.periodo)}</p>\n`}        </div>
        <div class="exp-conteudo">
${fotos}${vazio(e.cargo) ? "" : `          <h3 class="exp-cargo" ${t(e.cargo)}</h3>\n`}${paragrafos.map((x) => `          <p class="exp-texto" ${t(x)}</p>\n`).join("")}${vazio(e.topicos) ? "" : `          <ul class="exp-topicos">\n${e.topicos.map((x) => `            <li ${t(x)}</li>`).join("\n")}\n          </ul>\n`}${vazio(e.links) ? "" : `          <p class="exp-links">${e.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener" ${t(l.texto)}</a>`).join("")}</p>\n`}        </div>
      </li>`;
}

function paginaExperiencia(p) {
  const linha = experiencias.length ? `    <ol class="exp-linha">\n${experiencias.map(experienciaHtml).join("\n")}\n    </ol>\n` : "";
  return (
    cabeca(p) +
    `
  <section class="secao secao-primeira secao-experiencia" id="experiencia">
    <h1 class="secao-titulo" ${t(p.nome)}</h1>
${linha}  </section>
` +
    rodape()
  );
}

function paginaEventos(p) {
  const itens = eventos.map((e) =>
    experienciaHtml({ empresa: e.nome, periodo: e.data, cargo: e.subtitulo, texto: e.texto, paragrafos: e.paragrafos, topicos: e.topicos, links: e.links, fotos: e.fotos })
  );
  const linha = itens.length ? `    <ol class="exp-linha">\n${itens.join("\n")}\n    </ol>\n` : "";
  return (
    cabeca(p) +
    `
  <section class="secao secao-primeira secao-experiencia" id="eventos">
    <h1 class="secao-titulo" ${t(p.nome)}</h1>
${linha}  </section>
` +
    rodape()
  );
}

// Qualificações: o corpo é o HTML de conteudo/qualificacoes.html (cursos e certificados, já escrito)
function paginaQualificacoes(p) {
  const corpo = readFileSync(join(RAIZ, "conteudo", "qualificacoes.html"), "utf8").replace(/\s+$/, "");
  return cabeca(p) + "\n" + corpo + "\n" + rodape();
}

// Contato: cartões grandes com ícone, rótulo e endereço; embaixo, os currículos para baixar.
const ICONE_EMAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const ICONE_LINKEDIN = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.6v1.64h.05c.5-.95 1.73-1.95 3.56-1.95 3.81 0 4.52 2.5 4.52 5.76V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21h-4V9Z"/></svg>';
const ICONE_GITHUB = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.93c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .28.18.6.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/></svg>';
const ICONE_PROJETOS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>';
const ICONE_PDF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 14h6M9 17h4"/></svg>';

function cartaoContato({ href, icone, rotulo, valor, externo, baixar, seta }) {
  const alvo = externo ? ' target="_blank" rel="noopener"' : "";
  const dl = baixar ? " download" : "";
  return `      <a class="contato-item" href="${href}"${alvo}${dl}>
        <span class="contato-icone">${icone}</span>
        <span class="contato-texto">
          <span class="contato-rotulo" ${t(rotulo)}</span>
          <span class="contato-valor" ${t(valor)}</span>
        </span>
        <span class="contato-seta" aria-hidden="true">${seta || "↗"}</span>
      </a>`;
}

function paginaContato(p) {
  const contatos = [
    { href: "mailto:otavio.felix433@gmail.com", icone: ICONE_EMAIL, rotulo: ["E-mail", "Email"], valor: ["otavio.felix433@gmail.com", ""] },
    { href: "https://www.linkedin.com/in/otaviofelix", icone: ICONE_LINKEDIN, rotulo: ["LinkedIn", "LinkedIn"], valor: ["linkedin.com/in/otaviofelix", ""], externo: true },
    { href: "https://github.com/OtavioFelix-in", icone: ICONE_GITHUB, rotulo: ["GitHub", "GitHub"], valor: ["github.com/OtavioFelix-in", ""], externo: true },
    { href: URL_DEV, icone: ICONE_PROJETOS, rotulo: ["Projetos", "Projects"], valor: ["Meus projetos", "My projects"] },
  ];
  const curriculos = [
    { href: "assets/curriculo-otavio-felix.pdf", icone: ICONE_PDF, rotulo: ["PDF · Português", "PDF · Portuguese"], valor: ["Currículo", "Resume"], baixar: true, seta: "↓" },
    { href: "assets/resume-otavio-felix.pdf", icone: ICONE_PDF, rotulo: ["PDF · Inglês", "PDF · English"], valor: ["Resume (EN)", "Resume (EN)"], baixar: true, seta: "↓" },
  ];
  return (
    cabeca(p) +
    `
  <section class="secao secao-primeira secao-contato" id="contato">
    <h1 class="secao-titulo" data-en="Let's talk">Vamos conversar</h1>

    <div class="contato-grade">
${contatos.map(cartaoContato).join("\n")}
    </div>

    <h2 class="contato-subtitulo" data-en="Resume">Currículo</h2>
    <div class="contato-grade contato-curriculos">
${curriculos.map(cartaoContato).join("\n")}
    </div>
  </section>
` +
    rodape()
  );
}

const SAIDAS = {
  "index.html": paginaInicio,
  "experiencia.html": paginaExperiencia,
  "qualificacoes.html": paginaQualificacoes,
  "eventos.html": paginaEventos,
  "contato.html": paginaContato,
};
for (const p of PAGINAS) writeFileSync(join(RAIZ, p.arq), SAIDAS[p.arq](p));
console.log(`${PAGINAS.length} páginas geradas: ${PAGINAS.map((p) => p.arq).join(", ")}`);
