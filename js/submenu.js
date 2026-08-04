const botoes = document.querySelectorAll(".submenu-button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const submenu = botao.nextElementSibling;
    submenu.classList.toggle("ativo");
  });
});
