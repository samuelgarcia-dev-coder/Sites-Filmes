const destacar1 = document.querySelector("#Destarcar");
const voltar1 = document.querySelector("#Voltar");
function destacar_botao() {
  const titulo = document.querySelectorAll(".destaque_titulo");
  const paragrafo = document.querySelectorAll(".destaque_paragrafo");
  paragrafo.forEach(function (item) {
    item.style.fontSize = "25px";
    item.style.color = "#FFF0C2";
    item.style.fontWeight = "bold";
  });
  titulo.forEach(function (item) {
    item.style.fontSize = "40px";
    item.style.color = "#E85D3F";
    item.style.fontWeight = "bold";
  });
}
function voltar1_botao() {
  const titulo = document.querySelectorAll(".destaque_titulo");
  const paragrafo = document.querySelectorAll(".destaque_paragrafo");
  paragrafo.forEach(function (item) {
    item.style.fontSize = "15px";
    item.style.color = "#C4CEDA";
    item.style.fontWeight = null;
  });
  titulo.forEach(function (item) {
    item.style.fontSize = "25px";
    item.style.color = "#F6B94F";
    item.style.fontWeight = null;
  });
}
voltar1.addEventListener("click", voltar1_botao);
destacar1.addEventListener("click", destacar_botao)