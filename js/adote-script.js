// Obtém botões e formulários
const formAdocao = document.getElementById("formAdocao");
const formDoacao = document.getElementById("formDoacao");
// usa querySelectorAll para cobrir casos onde o mesmo id/class aparece várias vezes
const btnAdotarBtns = document.querySelectorAll("#btnAdotar, .btnAdotar");
const btnDoarBtns = document.querySelectorAll("#btnDoar, .btnDoar");

// Função para mostrar formulário correto
function mostrarFormulario(tipo) {
  // Proteções caso os formulários não existam na página atual
  if (formAdocao) formAdocao.classList.add("hidden");
  if (formDoacao) formDoacao.classList.add("hidden");

  if (tipo === "adotar") {
    if (formAdocao) formAdocao.classList.remove("hidden");
  } else if (tipo === "doar") {
    if (formDoacao) formDoacao.classList.remove("hidden");
  }
}

// Eventos dos botões (adiciona checagens para evitar erros se elementos não existirem)
// Liga os listeners para todos os botões encontrados
if (btnAdotarBtns && btnAdotarBtns.length) {
  btnAdotarBtns.forEach((b) =>
    b.addEventListener("click", () => mostrarFormulario("adotar")),
  );
}

if (btnDoarBtns && btnDoarBtns.length) {
  btnDoarBtns.forEach((b) =>
    b.addEventListener("click", () => mostrarFormulario("doar")),
  );
}

// Validação de envio dos formulários
if (formAdocao) {
  formAdocao.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulário de Adoção enviado com sucesso!");
  });
}

if (formDoacao) {
  formDoacao.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulário de Doação enviado com sucesso!");
  });
}
