const form = document.getElementById("formAgendamento");
const listaAgendamentos = document.getElementById("listaAgendamentos");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Captura dos valores
  const nomeDono = document.getElementById("nomeDono").value.trim();
  const nomePet = document.getElementById("nomePet").value.trim();
  const servico = document.getElementById("servico").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  // Validação básica
  if (!nomeDono || !nomePet || !servico || !data || !hora) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  // Criação do elemento de agendamento
  const agendamentoDiv = document.createElement("div");
  agendamentoDiv.classList.add("agendamento-item");
  agendamentoDiv.innerHTML = `
            <strong>${servico}</strong><br>
            Dono: ${nomeDono} | Pet: ${nomePet}<br>
            Data: ${data} às ${hora}
        `;

  // Adiciona na lista
  listaAgendamentos.appendChild(agendamentoDiv);

  // Limpa o formulário
  form.reset();
});

const form = document.getElementById("formAgendamento");
const listaAgendamentos = document.getElementById("listaAgendamentos");
const servicoSelect = document.getElementById("servico");
const tipoConsultaContainer = document.getElementById("tipoConsultaContainer");
const tipoConsultaSelect = document.getElementById("tipoConsulta");
const tipoBanhoTosaContainer = document.getElementById(
  "tipoBanhoTosaContainer",
);
const tipoBanhoTosaSelect = document.getElementById("tipoBanhoTosa");

// Mostrar/ocultar campo extra conforme serviço
servicoSelect.addEventListener("change", function () {
  if (this.value === "Consulta") {
    tipoConsultaContainer.style.display = "block";
    tipoConsultaSelect.setAttribute("required", "required");
  } else {
    tipoConsultaContainer.style.display = "none";
    tipoConsultaSelect.removeAttribute("required");
    tipoConsultaSelect.value = "";
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomeDono = document.getElementById("nomeDono").value.trim();
  const nomePet = document.getElementById("nomePet").value.trim();
  const servico = servicoSelect.value;
  const tipoConsulta = tipoConsultaSelect.value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  if (!nomeDono || !nomePet || !servico || !data || !hora) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  if (servico === "Consulta" && !tipoConsulta) {
    alert("Por favor, selecione o tipo de consulta.");
    return;
  }

  const agendamentoDiv = document.createElement("div");
  agendamentoDiv.classList.add("agendamento-item");
  agendamentoDiv.innerHTML = `
            <strong>${servico}${servico === "Consulta" ? " - " + tipoConsulta : ""}</strong><br>
            Dono: ${nomeDono} | Pet: ${nomePet}<br>
            Data: ${data} às ${hora}
        `;

  listaAgendamentos.appendChild(agendamentoDiv);
  form.reset();
  tipoConsultaContainer.style.display = "none";
});
