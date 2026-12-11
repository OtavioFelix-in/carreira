# carreira

Site de carreira de Otávio Felix da Silva: experiência, qualificações, eventos e contato.
HTML, CSS e JavaScript puros, sem framework e sem build. Tema escuro, em português e inglês.

Os projetos ficam no site irmão: [dev](https://github.com/OtavioFelix-in/dev).

## Estrutura

```text
carreira/
├── index.html, experiencia.html, qualificacoes.html, eventos.html, contato.html   (geradas)
├── conteudo/        os textos (dados.mjs) e as qualificações
├── ferramentas/     gerar-site.mjs, que monta as páginas
├── css/             um arquivo por assunto
├── js/              um arquivo por recurso, ligados por main.js
└── assets/          logo, fontes, fotos, currículos e certificados em PDF
```

Para rodar localmente: `python -m http.server 8000` e abra http://localhost:8000
(o JavaScript usa módulos, então abrir o HTML com duplo clique não funciona).
