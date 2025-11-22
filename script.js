const body = document.getElementById("body");
const botaoInversao = document.getElementById("botaoInversao");
const iconeTroca = document.getElementById("iconeTroca");
botaoInversao.addEventListener("click", () => {
  body.classList.toggle("temaClaro");
  iconeTroca.classList.toggle("bi-moon-fill");
  iconeTroca.classList.toggle("bi-sun-fill");
});
