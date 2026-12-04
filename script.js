let input = document.querySelector("#valorReais");
let tipoMoedas = document.querySelector("#moedas");
let resultado = document.querySelector("#resultado");
let botaoConversor = document.querySelector("#botao");

let cotacaoDolarEl = document.querySelector("#cotacaoDolar");
let cotacaoEuroEl = document.querySelector("#cotacaoEuro");

let cotacaoDolarAtual = null;
let cotacaoEuroAtual = null;

async function carregarCotacoes() {
  try {
    let response = await fetch(
      "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL",
    );
    if (!response.ok) {
      throw new Error("Erro na resposta da API");
    }

    let dados = await response.json();
    cotacaoDolarAtual = Number(dados.USDBRL.bid);
    cotacaoEuroAtual = Number(dados.EURBRL.bid);

    cotacaoDolarEl.textContent =
      "Cotação do dólar hoje: R$ " + cotacaoDolarAtual.toFixed(4);
    cotacaoEuroEl.textContent =
      "Cotação do euro hoje: R$ " + cotacaoEuroAtual.toFixed(4);
  } catch (erro) {
    cotacaoDolarEl.textContent = "Não foi possível carregar o dólar";
    cotacaoEuroEl.textContent = "Não foi possível carregar o euro";
  }
}

carregarCotacoes();

botaoConversor.addEventListener("click", async (e) => {
  let inputValue = input.value.trim();

  if (inputValue === "") {
    resultado.textContent = "Por favor, digite um valor.";
    return;
  }

  inputValue = Number(inputValue);
  if (Number.isNaN(inputValue)) {
    resultado.textContent = "Digite apenas números válidos";
    return;
  }

  if (inputValue <= 0) {
    resultado.textContent = "Este valor não é válido (use maior que zero)";
    return;
  }

  if (cotacaoDolarAtual === null || cotacaoEuroAtual === null) {
    await carregarCotacoes();
    if (cotacaoDolarAtual === null || cotacaoEuroAtual === null) {
      resultado.textContent = "Falha ao obter as cotações";
      return;
    }
  }

  let cotacao;
  if (tipoMoedas.value === "dolar") {
    cotacao = cotacaoDolarAtual;
  } else if (tipoMoedas.value === "euro") {
    cotacao = cotacaoEuroAtual;
  }

  let convertido = inputValue / cotacao;
  let valorFinal = convertido.toFixed(4);

  resultado.textContent = "Valor convertido fica em " + valorFinal;
});
