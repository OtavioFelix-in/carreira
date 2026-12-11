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

Exemplos de cada bloco estão comentados no próprio `dados.mjs`.
