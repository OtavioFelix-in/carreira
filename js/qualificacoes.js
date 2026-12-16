// Filtro da página de Qualificações: mostra só o grupo escolhido.
export function iniciarQualificacoes() {
  const botoes = document.querySelectorAll(".qual-filtro");
  const grupos = document.querySelectorAll(".qual-grupo");
  if (!botoes.length) return;
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const escolhido = botao.dataset.filtro;
      botoes.forEach((b) => b.classList.toggle("ativo", b === botao));
      grupos.forEach((g) => { g.hidden = escolhido !== "todos" && g.dataset.grupo !== escolhido; });
    });
  });
}
