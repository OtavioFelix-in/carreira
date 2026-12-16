<div align="center">

<img src="assets/previa.jpg" alt="Otávio Felix da Silva. Career: experience, qualifications and events." width="100%">

<br>

[Português](README.md) &nbsp;·&nbsp; **English**

<br>

<img src="assets/logo-ofs.svg" alt="OFS signature" width="84">

# carreira

**Career site of Otávio Felix da Silva: experience, qualifications, events and contact.**<br>Plain HTML, CSS and JavaScript. No framework, no build.

<br>

<a href="https://otaviofelix-in.github.io/carreira/"><img src="https://img.shields.io/badge/view%20the%20site-otaviofelix--in.github.io%2Fcarreira-e0a36a?style=for-the-badge&labelColor=15110d" alt="View the live site"></a>

<br>
<br>

<img src="https://img.shields.io/badge/HTML5-e0a36a?style=flat-square&logo=html5&logoColor=white&labelColor=15110d" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-e0a36a?style=flat-square&logo=css3&logoColor=white&labelColor=15110d" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-e0a36a?style=flat-square&logo=javascript&logoColor=white&labelColor=15110d" alt="JavaScript"> <img src="https://img.shields.io/badge/GitHub%20Pages-e0a36a?style=flat-square&logo=github&logoColor=white&labelColor=15110d" alt="GitHub Pages"> <img src="https://img.shields.io/badge/PT%20%2F%20EN-e0a36a?style=flat-square&labelColor=15110d" alt="Portuguese and English"> <img src="https://img.shields.io/badge/theme-dark-e0a36a?style=flat-square&labelColor=15110d" alt="Dark theme">

<br>
<br>

[Home](https://otaviofelix-in.github.io/carreira/) &nbsp;·&nbsp; [Experience](https://otaviofelix-in.github.io/carreira/experiencia.html) &nbsp;·&nbsp; [Qualifications](https://otaviofelix-in.github.io/carreira/qualificacoes.html) &nbsp;·&nbsp; [Events](https://otaviofelix-in.github.io/carreira/eventos.html) &nbsp;·&nbsp; [Contact](https://otaviofelix-in.github.io/carreira/contato.html) &nbsp;·&nbsp; [Projects](https://otaviofelix-in.github.io/dev/)

</div>

<br>

---

## Why it exists

One link for anyone who wants to know **where I have worked and what I study**: recruiters, teachers and colleagues. It holds my path, my university, the events I took part in and my resume as a PDF.

My projects live on the sister site, [dev](https://github.com/OtavioFelix-in/dev). A panel at [otaviofelix-in.github.io/site](https://otaviofelix-in.github.io/site/) connects the two.

## Pages

| Page | What it has |
|---|---|
| **Home** | introduction, "About me" and university life at PUC-Campinas, as a timeline with photos |
| **Experience** | AgRoss and Arctest, with period, role, what I did and photos |
| **Qualifications** | courses and certificates as cards, with a filter by type and a button to open each PDF |
| **Events** | DevFest Campinas 2026, the PUC-Campinas Internship Fair and the 28th Semana Integrada, with photos and certificates |
| **Contact** | email, LinkedIn, GitHub, a link to the projects and the resume as a PDF (Portuguese and English) |
| **Projects ↗** | menu shortcut to the [dev](https://otaviofelix-in.github.io/dev/) site |

## Build details

- **Portuguese and English.** The button switches the page text, the tab title and the search description. The choice is saved in the browser and also applies on [dev](https://github.com/OtavioFelix-in/dev).
- **Dark theme.** Dark only; the light one belongs to [dev](https://github.com/OtavioFelix-in/dev).
- **Generated pages.** The text of every page lives in one file (`conteudo/dados.mjs`) and a script builds the HTML, which keeps the five pages on the same header, footer and structure.
- **JavaScript modules.** Each feature (language, menu, reveal on scroll) is a file in `js/`, wired together by `js/main.js`. Because it uses modules, the site needs a server to open (see "Running locally").
- **Nothing asked from Google.** Fonts are served by the site itself (`assets/fontes/`, SIL OFL license). The site uses no cookies, analytics or forms.
- **Accessible.** Visible focus, keyboard navigation, a "skip to content" link, alt text on photos and respect for `prefers-reduced-motion`.
- **Sharing preview.** Open Graph tags with absolute URLs and its own image (`assets/previa.jpg`).
- **Responsive.** Checked on a phone (390&nbsp;px) and on desktop.

## Design

Dark theme, with **one** amber accent. Hierarchy through weight and space, not decoration.

| | Color |
|---|---|
| Background | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-15110d?style=flat-square) `#15110d` |
| Text | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-f4ede3?style=flat-square) `#f4ede3` |
| Accent | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-e0a36a?style=flat-square) `#e0a36a` |

**Typography:** [Fraunces](https://fonts.google.com/specimen/Fraunces) for headings and [Inter](https://fonts.google.com/specimen/Inter) for body text.

## Structure

```text
carreira/
├── index.html             home (generated)
├── experiencia.html       experience (generated)
├── qualificacoes.html     qualifications (generated)
├── eventos.html           events (generated)
├── contato.html           contact (generated)
├── conteudo/
│   ├── dados.mjs            all the text, in Portuguese and English
│   ├── qualificacoes.html   the body of the qualifications page
│   └── LEIA-ME.md           how to fill in each field
├── css/
│   ├── estilo.css           colors, base, header, buttons, sections and footer
│   ├── paginas.css          home, timelines, experience, events, qualifications and contact
│   └── fontes.css           site fonts
├── js/                    one file per feature, wired together by main.js
│   ├── main.js              entry point
│   ├── armazenamento.js     remember the language in the browser
│   ├── transicao.js         fade between pages
│   ├── idioma.js            Portuguese and English
│   ├── menu.js              mobile menu
│   ├── revelacao.js         heading strokes on scroll
│   ├── qualificacoes.js     filter by type on the qualifications page
│   └── rodape.js            footer year
├── assets/
│   ├── fotos/               one folder per company or event
│   ├── certificados/        certificate PDFs
│   ├── fontes/              woff2 fonts and licenses
│   └── ...                  logo, favicon, preview and resume PDFs
└── ferramentas/
    └── gerar-site.mjs       builds the five pages from conteudo/
```

## How to edit

The text lives in `conteudo/dados.mjs`, each piece as `["português", "english"]`. After editing, generate the pages again:

```bash
node ferramentas/gerar-site.mjs
```

This rewrites the five `.html` pages. The fields of each section are explained in [`conteudo/LEIA-ME.md`](conteudo/LEIA-ME.md). Photos go in `assets/fotos/<folder>/` and the resume PDF is replaced in `assets/`, keeping the file name.

## Running locally

There is no build and no dependencies besides Node, used only to generate the pages. Any static server works (opening `index.html` by double-click does not work, because the JavaScript uses modules):

```bash
git clone https://github.com/OtavioFelix-in/carreira.git
cd carreira
python -m http.server 8000
# open http://localhost:8000
```

## Publishing

The site is served by **GitHub Pages** from the `main` branch. A `git push` publishes it in about a minute.

<br>

<div align="center">

**Otávio Felix da Silva** &nbsp;·&nbsp; Paulínia, SP

[Email](mailto:otavio.felix433@gmail.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/otaviofelix) &nbsp;·&nbsp; [GitHub](https://github.com/OtavioFelix-in)

</div>
