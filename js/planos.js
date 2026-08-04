document
  .getElementById("formAgendamento")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const nomeTutor = document.getElementById("nomeTutor").value;
    const nomePet = document.getElementById("nomePet").value;
    const dataEntrada = document.getElementById("dataEntrada").value;
    const dataSaida = document.getElementById("dataSaida").value;
    const plano = document.getElementById("plano").value;

    let planoTexto = "";
    switch (plano) {
      case "basico":
        planoTexto = "Básico - Hospedagem";
        break;
      case "banho":
        planoTexto = "Hospedagem + Banho/Tosa";
        break;
      case "vet":
        planoTexto = "Hospedagem + Atendimento Veterinário";
        break;
      case "completo":
        planoTexto = "Completo - Hospedagem + Banho/Tosa + Veterinário";
        break;
    }

    const confirmacao = document.getElementById("confirmacao");
    confirmacao.innerHTML = `
        <h3>Confirmação de Agendamento</h3>
        <p><strong>Nome do Tutor:</strong> ${nomeTutor}</p>
        <p><strong>Nome do Pet:</strong> ${nomePet}</p>
        <p><strong>Data de Entrada:</strong> ${dataEntrada}</p>
        <p><strong>Data de Saída:</strong> ${dataSaida}</p>
        <p><strong>Plano Escolhido:</strong> ${planoTexto}</p>
    `;
    confirmacao.style.display = "block";

    // Limpar o formulário
    document.getElementById("formAgendamento").reset();
  });
