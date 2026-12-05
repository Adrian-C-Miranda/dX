// Elementos da página
const form = document.getElementById("form-dados");
const botoesDado = document.querySelectorAll(".dado");
const campoQuantidade = document.getElementById("quantidade");
const campoModificador = document.getElementById("modificador");
const erro = document.getElementById("erro");
const total = document.getElementById("total");
const detalhe = document.getElementById("detalhe");
const listaHistorico = document.getElementById("lista-historico");
const botaoLimpar = document.getElementById("limpar");

const MAX_HISTORICO = 10;
let ladosSelecionados = 6;
let rolando = false;

// Sorteia um inteiro entre 1 e "lados"
function sortear(lados) {
  return Math.floor(Math.random() * lados) + 1;
}

// Seleção do tipo de dado
botoesDado.forEach((botao) => {
  botao.addEventListener("click", () => {
    ladosSelecionados = Number(botao.dataset.lados);
    botoesDado.forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle("ativo", ativo);
      b.setAttribute("aria-pressed", ativo);
    });
  });
});

// Validação dos campos. Retorna uma mensagem de erro ou "" se estiver tudo certo.
function validar(quantidade, modificador) {
  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 100) {
    return "A quantidade deve ser um número inteiro de 1 a 100.";
  }
  if (!Number.isInteger(modificador) || modificador < -99 || modificador > 99) {
    return "O modificador deve ser um número inteiro de -99 a 99.";
  }
  return "";
}

// Formata o modificador para exibição: "+3", "-2" ou ""
function formatarModificador(mod) {
  if (mod === 0) return "";
  return mod > 0 ? ` + ${mod}` : ` - ${Math.abs(mod)}`;
}

// Envio do formulário = rolagem
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (rolando) return;

  const quantidade = Number(campoQuantidade.value);
  const modificador = Number(campoModificador.value);

  const mensagem = validar(quantidade, modificador);
  erro.textContent = mensagem;
  if (mensagem) return;

  rolar(quantidade, modificador);
});

// Animação rápida de números e depois o resultado real
function rolar(quantidade, modificador) {
  rolando = true;
  total.classList.add("girando");
  detalhe.textContent = "Rolando...";

  const intervalo = setInterval(() => {
    total.textContent = sortear(ladosSelecionados);
  }, 70);

  setTimeout(() => {
    clearInterval(intervalo);
    total.classList.remove("girando");

    const resultados = [];
    for (let i = 0; i < quantidade; i++) {
      resultados.push(sortear(ladosSelecionados));
    }
    const soma = resultados.reduce((acc, n) => acc + n, 0) + modificador;
    const notacao = `${quantidade}d${ladosSelecionados}${formatarModificador(modificador)}`;

    total.textContent = soma;
    detalhe.textContent = `${notacao}: [${resultados.join(", ")}]${formatarModificador(modificador)}`;

    adicionarAoHistorico(`${notacao} → ${soma}  [${resultados.join(", ")}]`);
    rolando = false;
  }, 600);
}

// Histórico
function adicionarAoHistorico(texto) {
  const vazio = listaHistorico.querySelector(".vazio");
  if (vazio) vazio.remove();

  const item = document.createElement("li");
  item.textContent = texto;
  listaHistorico.prepend(item);

  while (listaHistorico.children.length > MAX_HISTORICO) {
    listaHistorico.lastElementChild.remove();
  }
}

botaoLimpar.addEventListener("click", () => {
  listaHistorico.innerHTML = '<li class="vazio">Nenhuma rolagem ainda.</li>';
  total.textContent = "–";
  detalhe.textContent = "Escolha um dado e clique em rolar.";
  erro.textContent = "";
});