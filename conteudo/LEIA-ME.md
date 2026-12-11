# Como preencher o conteúdo

Todo o texto do site mora em **`dados.mjs`**. Quem escreve é o Otávio; depois de editar, rode

```bash
node ferramentas/gerar-site.mjs
```

e as páginas `index.html`, `experiencia.html`, `eventos.html` (e as demais) são refeitas.

- Texto em dois idiomas: `["português", "english"]`. Sem inglês, deixe o segundo vazio (`""`).
- Campo vazio (`null` ou `[]`) não aparece na página.
- Fotos em `assets/fotos/<pasta>/`; no `dados.mjs` vai só `"pasta/arquivo.jpg"`.
- **Qualificações** é o arquivo `qualificacoes.html` desta pasta (já preenchido, com os PDFs em `assets/certificados/`).
- O **currículo em PDF** está em `assets/curriculo-otavio-felix.pdf` (PT) e `assets/resume-otavio-felix.pdf` (EN); troque os arquivos pelos novos mantendo o nome.

## Exemplos

Experiência (acrescente dentro de `experiencias`, da mais recente para a mais antiga):

```js
{
  empresa: "Nome da empresa",
  periodo: ["mar de 2026 – atual", "Mar 2026 – present"],
  cargo: ["Seu cargo", "Your role"],
  topicos: [["Um tópico escrito por você", "A point written by you"]],
  fotos: [{ arquivo: "empresa/foto1.jpg", legenda: ["Legenda", "Caption"] }],
},
```

Evento (dentro de `eventos`):

```js
{
  nome: ["Nome do evento", "Event name"],
  data: ["out de 2026", "Oct 2026"],
  local: "Cidade",
  texto: ["O que você viveu lá", "What you did there"],
  fotos: [{ arquivo: "evento/foto1.jpg", legenda: null }],
},
```

Momento da vida acadêmica (dentro de `vidaAcademica.momentos`, do mais antigo para o mais recente):

```js
{
  data: ["fev de 2026", "Feb 2026"],
  titulo: ["Primeira aula de banco de dados", "First database class"],
  texto: ["O que aconteceu, nas suas palavras", "What happened"],
  fotos: [{ arquivo: "puc/aula1.jpg", legenda: null }],
},
```
