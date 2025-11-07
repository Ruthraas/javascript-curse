const USD = 5.3;
const EUR = 6.18;
const GBP = 7.01;

const forms = document.querySelector("form");
const footer = document.querySelector("footer");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const result = document.getElementById("result");


// manipulando o evento input para receber somente números.
amount.addEventListener("input", () => {
  const caractersRegex = /\D+/g;
  amount.value = amount.value.replace(caractersRegex, ""); // quando digitado algo que não seja número, substitui por nada!
});

// capturando o evento de submit no formulário
forms.onsubmit = (event) => {
  event.preventDefault();
  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;
  }
};

function convertCurrency(amount, price, symbol) {
  try {
    
    // atualizando o valor convertido no HTML
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
    
    // calculando o valor total
    let total = amount * price

    if(isNaN(total)){
      return alert("Por favor, insira um valor válido para conversão.");
    }

    total = formatCurrencyBRL(total).replace("R$", "");

    // Exibe o valor total
    result.textContent = `${total} Reais`

    // realizando a conversão
    footer.classList.add("show-result");
    
  } catch (error) {
    console.log(error);

    // em caso de erro, remove a classe que exibe o resultado e mostra um alerta.
    footer.classList.remove("show-result");
    alert("Ocorreu um erro ao converter a moeda. Tente novamente!");
  }
};

function formatCurrencyBRL(value) {
    // formatando o valor para o padrão brasileiro
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}
