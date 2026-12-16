<div align="center">

<img src="assets/previa.jpg" alt="Otávio Felix da Silva. Carreira: experiência, qualificações e eventos." width="100%">

<br>

**Português** &nbsp;·&nbsp; [English](README.en.md)

<br>

<img src="assets/logo-ofs.svg" alt="Assinatura OFS" width="84">

# carreira

**Site de carreira de Otávio Felix da Silva: experiência, qualificações, eventos e contato.**<br>HTML, CSS e JavaScript puros. Sem framework, sem build.

<br>

<a href="https://otaviofelix-in.github.io/carreira/"><img src="https://img.shields.io/badge/ver%20o%20site-otaviofelix--in.github.io%2Fcarreira-e0a36a?style=for-the-badge&labelColor=15110d" alt="Ver o site no ar"></a>

<br>
<br>

<img src="https://img.shields.io/badge/HTML5-e0a36a?style=flat-square&logo=html5&logoColor=white&labelColor=15110d" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-e0a36a?style=flat-square&logo=css3&logoColor=white&labelColor=15110d" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-e0a36a?style=flat-square&logo=javascript&logoColor=white&labelColor=15110d" alt="JavaScript"> <img src="https://img.shields.io/badge/GitHub%20Pages-e0a36a?style=flat-square&logo=github&logoColor=white&labelColor=15110d" alt="GitHub Pages"> <img src="https://img.shields.io/badge/PT%20%2F%20EN-e0a36a?style=flat-square&labelColor=15110d" alt="Português e inglês"> <img src="https://img.shields.io/badge/tema-escuro-e0a36a?style=flat-square&labelColor=15110d" alt="Tema escuro">

<br>
<br>

[Início](https://otaviofelix-in.github.io/carreira/) &nbsp;·&nbsp; [Experiência](https://otaviofelix-in.github.io/carreira/experiencia.html) &nbsp;·&nbsp; [Qualificações](https://otaviofelix-in.github.io/carreira/qualificacoes.html) &nbsp;·&nbsp; [Eventos](https://otaviofelix-in.github.io/carreira/eventos.html) &nbsp;·&nbsp; [Contato](https://otaviofelix-in.github.io/carreira/contato.html) &nbsp;·&nbsp; [Projetos](https://otaviofelix-in.github.io/dev/)

</div>

<br>

---

## Por que existe

Um link só para quem quer saber **por onde eu passei e o que estudo**: recrutadores, professores e colegas. Aqui ficam a minha trajetória, a faculdade, os eventos de que participei e o currículo em PDF.

Os meus projetos ficam no site irmão, o [dev](https://github.com/OtavioFelix-in/dev). Os dois são ligados por um painel em [otaviofelix-in.github.io/site](https://otaviofelix-in.github.io/site/).

## Páginas

| Página | O que tem |
|---|---|
| **Início** | apresentação, "Sobre mim" e a vida acadêmica na PUC-Campinas, em uma linha do tempo com fotos |
| **Experiência** | AgRoss e Arctest, com período, cargo, o que eu fiz e fotos |
| **Qualificações** | cursos e certificados em cartões, com filtro por tipo e o botão para abrir cada PDF |
| **Eventos** | DevFest Campinas 2026, Feira de Estágios da PUC-Campinas e 28ª Semana Integrada, com fotos e certificados |
| **Contato** | e-mail, LinkedIn, GitHub, link para os projetos e o currículo em PDF (português e inglês) |
| **Projetos ↗** | atalho no menu para o site [dev](https://otaviofelix-in.github.io/dev/) |

## Detalhes de construção

- **Português e inglês.** O botão troca o texto da página, o título da aba e a descrição para busca. A escolha fica salva no navegador e vale também no [dev](https://github.com/OtavioFelix-in/dev).
- **Tema escuro.** Só o escuro; o claro é do [dev](https://github.com/OtavioFelix-in/dev).
- **Páginas geradas.** O texto de todas as páginas fica em um arquivo (`conteudo/dados.mjs`) e um script monta o HTML, o que mantém as cinco páginas com o mesmo cabeçalho, rodapé e estrutura.
- **JavaScript em módulos.** Cada recurso (idioma, menu, revelação ao rolar) é um arquivo em `js/`, ligado por `js/main.js`. Por usar módulos, o site precisa de um servidor para abrir (veja "Rodando localmente").
- **Sem pedir nada ao Google.** As fontes são servidas pelo próprio site (`assets/fontes/`, licença SIL OFL). O site não usa cookies, analytics nem formulários.
- **Acessível.** Foco visível, navegação por teclado, link "pular para o conteúdo", textos alternativos nas fotos e respeito a `prefers-reduced-motion`.
- **Preview ao compartilhar.** Tags Open Graph com URLs absolutas e uma imagem própria (`assets/previa.jpg`).
- **Responsivo.** Verificado em celular (390&nbsp;px) e computador.

## Design

Tema escuro, com **um** acento âmbar. Hierarquia por peso e espaço, não por enfeite.

| | Cor |
|---|---|
| Fundo | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-15110d?style=flat-square) `#15110d` |
| Texto | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-f4ede3?style=flat-square) `#f4ede3` |
| Acento | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-e0a36a?style=flat-square) `#e0a36a` |

**Tipografia:** [Fraunces](https://fonts.google.com/specimen/Fraunces) nos títulos e [Inter](https://fonts.google.com/specimen/Inter) no corpo.

## Estrutura

```text
carreira/
├── index.html             início (gerada)
├── experiencia.html       experiência (gerada)
├── qualificacoes.html     qualificações (gerada)
├── eventos.html           eventos (gerada)
├── contato.html           contato (gerada)
├── conteudo/
│   ├── dados.mjs            todos os textos, em português e inglês
│   ├── qualificacoes.html   o corpo da página de qualificações
│   └── LEIA-ME.md           como preencher cada campo
├── css/
│   ├── estilo.css           cores, base, cabeçalho, botões, seções e rodapé
│   ├── paginas.css          início, linhas do tempo, experiência, eventos, qualificações e contato
│   └── fontes.css           fontes do site
├── js/                    um arquivo por recurso, ligados por main.js
│   ├── main.js              ponto de entrada
│   ├── armazenamento.js     lembrar o idioma no navegador
│   ├── transicao.js         fade entre páginas
│   ├── idioma.js            português e inglês
│   ├── menu.js              menu no celular
│   ├── revelacao.js         traços dos títulos ao rolar
│   ├── qualificacoes.js     filtro por tipo na página de qualificações
│   └── rodape.js            ano do rodapé
├── assets/
│   ├── fotos/               uma pasta por empresa ou evento
│   ├── certificados/        PDFs dos certificados
│   ├── fontes/              fontes em woff2 e as licenças
│   └── ...                  logo, favicon, prévia e currículos em PDF
└── ferramentas/
    └── gerar-site.mjs       monta as cinco páginas a partir de conteudo/
```

## Como editar

Os textos ficam em `conteudo/dados.mjs`, cada um como `["português", "english"]`. Depois de editar, gere as páginas de novo:

```bash
node ferramentas/gerar-site.mjs
```

Isso reescreve as cinco páginas `.html`. Os campos de cada seção estão explicados em [`conteudo/LEIA-ME.md`](conteudo/LEIA-ME.md). As fotos entram em `assets/fotos/<pasta>/` e o currículo em PDF é trocado em `assets/`, mantendo o nome do arquivo.

## Rodando localmente

Não há build nem dependências além do Node, usado só para gerar as páginas. Qualquer servidor estático serve (abrir o `index.html` com duplo clique não funciona, porque o JavaScript usa módulos):

```bash
git clone https://github.com/OtavioFelix-in/carreira.git
cd carreira
python -m http.server 8000
# abra http://localhost:8000
```

## Publicação

O site é servido pelo **GitHub Pages** a partir da branch `main`. Um `git push` publica em cerca de um minuto.

<br>

<div align="center">

**Otávio Felix da Silva** &nbsp;·&nbsp; Paulínia, SP

[E-mail](mailto:otavio.felix433@gmail.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/otaviofelix) &nbsp;·&nbsp; [GitHub](https://github.com/OtavioFelix-in)

</div>
