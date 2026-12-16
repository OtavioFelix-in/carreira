// Ponto de entrada do site: liga cada recurso. A lógica de cada um fica no seu arquivo.
// Carregado pelas páginas com <script type="module">.

import { iniciarTransicao } from "./transicao.js";
import { iniciarIdioma } from "./idioma.js";
import { iniciarMenu } from "./menu.js";
import { iniciarRevelacao } from "./revelacao.js";
import { iniciarRodape } from "./rodape.js";
import { iniciarQualificacoes } from "./qualificacoes.js";

iniciarTransicao();
iniciarIdioma();
iniciarMenu();
iniciarRevelacao();
iniciarRodape();
iniciarQualificacoes();
