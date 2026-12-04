# Consumidor de API — Conversor de Moedas (BRL → USD / EUR)

Aplicação web desenvolvida para converter valores em Reais (BRL) para Dólar (USD) e Euro (EUR), com foco prático no consumo de APIs REST, carregamento inicial de cotações e manipulação assíncrona de dados em JSON.

# 🚀 Portfólio Pessoal | Marcus Adamussi

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Online-brightgreen?style=for-the-badge&logo=github)]([https://MarcusAdamussi.github.io/portfolio/](https://marcusadamussi.github.io/Conversor-de-moeda/))


## 💻 Sobre o Projeto
Este projeto tem como objetivo consolidar os conceitos de integração entre o Front-End e serviços externos utilizando JavaScript puro. A interface exibe as cotações do dólar e do euro já ao carregar a página, valida o valor digitado pelo usuário e realiza a conversão de forma prática a partir de dados retornados pela AwesomeAPI.

## ✨ Funcionalidades
* **Cotações fixas ao carregar:** busca e exibe automaticamente as cotações de USD-BRL e EUR-BRL em elementos dedicados assim que a página abre (`carregarCotacoes()`), evitando chamadas repetidas a cada clique.
* **Conversão para Dólar e Euro:** permite escolher a moeda de destino, calcular o valor convertido a partir da entrada em BRL e exibir o resultado na tela com controle de casas decimais (incluindo ajuste para acompanhar pequenas variações de câmbio).
* **Validação de entrada:** verifica campos vazios, valores não numéricos (`NaN`) e números menores ou iguais a zero antes de calcular.
* **Tratamento de erros:** captura falhas de rede ou respostas inválidas da API com `try/catch` e exibe mensagens amigáveis ao usuário.
* **Interface:** card centralizado com foco em tipografia, largura, espaçamento interno (`padding`) e fundo translúcido (`rgba`).

## 🛠️ Tecnologias Utilizadas
* **HTML5:** Estruturação da interface, campos de entrada, seleção de moeda, botão e áreas de exibição.
* **CSS3:** Estilização do container central, Box Model (`padding` e `margin`), tipografia e transparência de fundo com `rgba()`.
* **JavaScript (ES6+):** Requisições assíncronas com Fetch API (`async/await`), tratamento de JSON e manipulação da DOM.
* **AwesomeAPI:** API pública de cotações de moedas (`USD-BRL` e `EUR-BRL`).

## 🚀 Como executar localmente

1. Clone este repositório:
   ```bash
   git clone [https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git](https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git)
