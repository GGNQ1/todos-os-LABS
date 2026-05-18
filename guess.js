
let numeroSecreto = Math.floor(Math.random() * 100);



function verificar() {

  let input = document.getElementById("inputNumero");
  let valor = Number(input.value);
  let resultado = document.getElementById("resultado");
  let pagina = document.getElementById("pagina");

  
  if (valor < 0 || valor > 99) {
    resultado.innerText = "Digite um número entre 0 e 99!";
    return;
  }

  
  if (valor === numeroSecreto) {
    resultado.innerText = "Acertou!";
    pagina.style.setProperty("background-color", "lightgreen");
  }
  else if (valor < numeroSecreto) {
    resultado.innerText = "🔼 Muito baixo!";
    pagina.style.setProperty("background-color", "red");
  }
  else {
    resultado.innerText = "🔽 Muito alto!";
    pagina.style.setProperty("background-color", "red");
  }
}