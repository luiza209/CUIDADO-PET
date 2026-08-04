form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomeDono = document.getElementById("nomeDono").value.trim();
  const nomePet = document.getElementById("nomePet").value.trim();
  const servico = servicoSelect.value;
  const tipoConsulta = tipoConsultaSelect.value;
  const tipoBanhoTosa = tipoBanhoTosaSelect.value;
  const dataStr = document.getElementById("data").value;
  const horaStr = document.getElementById("hora").value;

  if (!nomeDono || !nomePet || !servico || !dataStr || !horaStr) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }
  if (servico === "Consulta" && !tipoConsulta) {
    alert("Por favor, selecione o tipo de consulta.");
    return;
  }
  if (
    (servico === "Banho" || servico === "Tosa" || servico === "Banho e Tosa") &&
    !tipoBanhoTosa
  ) {
    alert("Por favor, selecione o tipo de serviço de banho/tosa.");
    return;
  }

  // Conversão para objeto Date
  const dataSelecionada = new Date(`${dataStr}T${horaStr}`);

  // 1. Bloquear domingos
  if (dataSelecionada.getDay() === 0) {
    alert("Não é possível agendar aos domingos.");
    return;
  }

  // 2. Bloquear horários fora do expediente
  const hora = dataSelecionada.getHours();
  if (hora < 8 || hora >= 23) {
    alert("Horário de atendimento é das 08:00 às 23:00.");
    return;
  }

  // 3. Bloquear feriados fixos
  const dia = dataSelecionada.getDate();
  const mes = dataSelecionada.getMonth() + 1; // Janeiro = 1
  const ano = dataSelecionada.getFullYear();

  // Função para calcular segundo domingo de um mês
  function segundoDomingo(mes, ano) {
    const primeiroDia = new Date(ano, mes - 1, 1);
    const diaSemana = primeiroDia.getDay();
    const diaDoPrimeiroDomingo = diaSemana === 0 ? 1 : 7 - diaSemana + 1;
    return diaDoPrimeiroDomingo + 7; // segundo domingo
  }

  const feriados = [
    { dia: 25, mes: 12 }, // Natal
    { dia: 31, mes: 12 }, // Réveillon
    { dia: 1, mes: 5 }, // Dia do Trabalhador
    { dia: 1, mes: 1 }, // Ano Novo
  ];

  // Adicionar Dia das Mães (2º domingo de maio)
  feriados.push({ dia: segundoDomingo(5, ano), mes: 5 });
  // Adicionar Dia dos Pais (2º domingo de agosto)
  feriados.push({ dia: segundoDomingo(8, ano), mes: 8 });

  const isFeriado = feriados.some((f) => f.dia === dia && f.mes === mes);
  if (isFeriado) {
    alert("Não é possível agendar nesta data (feriado).");
    return;
  }

  // Se passou por todas as validações, adiciona o agendamento
  const agendamentoDiv = document.createElement("div");
  agendamentoDiv.classList.add("agendamento-item");
  agendamentoDiv.innerHTML = `
        <strong>${servico}
        ${servico === "Consulta" ? " - " + tipoConsulta : ""}
        ${servico === "Banho" || servico === "Tosa" || servico === "Banho e Tosa" ? " - " + tipoBanhoTosa : ""}
        </strong><br>
        Dono: ${nomeDono} | Pet: ${nomePet}<br>
        Data: ${dataStr} às ${horaStr}
    `;

  listaAgendamentos.appendChild(agendamentoDiv);
  form.reset();
  tipoConsultaContainer.style.display = "none";
  tipoBanhoTosaContainer.style.display = "none";
});
