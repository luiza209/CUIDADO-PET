// Unified agendamento script: validates blocked dates/times and adds service to cart
(function () {
  const blockedDates = new Set(["12-25", "12-31", "01-01", "11-02", "05-01"]); // MM-DD add All Souls Day and Labor Day as example
  const openHour = 7; // 07:00
  const closeHour = 22; // 22:00 not allowed

  function formatMMDD(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return null;
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${mm}-${dd}`;
  }

  function isBlockedDate(dateStr) {
    const mmdd = formatMMDD(dateStr);
    return mmdd && blockedDates.has(mmdd);
  }

  function isInvalidTime(timeStr) {
    if (!timeStr) return false;
    const [hh, mm] = timeStr.split(":").map(Number);
    if (isNaN(hh)) return false;
    return hh < openHour || hh >= closeHour;
  }

  const form = document.getElementById("formAgendamento");
  if (!form) return;

  // Agendamentos persistence
  function loadAgendamentos() {
    try {
      return JSON.parse(localStorage.getItem("agendamentos") || "[]");
    } catch (e) {
      return [];
    }
  }
  function saveAgendamentos(arr) {
    localStorage.setItem("agendamentos", JSON.stringify(arr));
  }

  function renderAgendamentos() {
    const lista = document.getElementById("listaAgendamentos");
    if (!lista) return;
    const arr = loadAgendamentos();
    lista.innerHTML = "";
    arr.forEach((item) => {
      const div = document.createElement("div");
      div.className = "agendamento-item";
      div.dataset.id = item.id;
      div.innerHTML = `
        <strong>${item.servico}</strong>
        <div>Dono: ${item.nomeDono} | Pet: ${item.nomePet}</div>
        <div>Data: ${item.data}${item.hora ? " às " + item.hora : ""}</div>
        <div>Contato: ${item.telefone || ""} ${item.email ? "• " + item.email : ""}</div>
        <div style="margin-top:8px; display:flex; gap:8px">
          <button class="muted-btn" data-action="edit" data-id="${item.id}">Editar</button>
          <button class="muted-btn" data-action="delete" data-id="${item.id}">Excluir</button>
        </div>
      `;
      lista.appendChild(div);
    });
  }

  function findAgendamento(id) {
    return loadAgendamentos().find((a) => a.id === id);
  }

  function setFormFromItem(item) {
    if (!item) return;
    (document.getElementById("nomeDono") || { value: "" }).value =
      item.nomeDono || "";
    (document.getElementById("nomePet") || { value: "" }).value =
      item.nomePet || "";
    const servEl =
      document.getElementById("servico") ||
      document.getElementById("tipoAgendamento") ||
      document.getElementById("plano");
    if (servEl) servEl.value = item.servico || "";
    (
      document.getElementById("data") ||
      document.getElementById("dataInicio") || { value: "" }
    ).value = item.data || "";
    (document.getElementById("hora") || { value: "" }).value = item.hora || "";
    const tel =
      document.querySelector('#formAgendamento input[type="tel"]') ||
      document.getElementById("Telefone");
    if (tel) tel.value = item.telefone || "";
    const email =
      document.querySelector('#formAgendamento input[type="email"]') ||
      document.getElementById("Email");
    if (email) email.value = item.email || "";
  }

  function clearEditState() {
    delete form.dataset.editId;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.textContent = "Agendar";
    const msgCancel = form.querySelector(".cancel-edit");
    if (msgCancel) msgCancel.remove();
  }

  // attach delegation for edit/delete
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const action = btn.getAttribute("data-action");
    if (action === "edit") {
      const item = findAgendamento(id);
      if (item) {
        setFormFromItem(item);
        form.dataset.editId = id;
        const submit = form.querySelector('button[type="submit"]');
        if (submit) submit.textContent = "Salvar";
        // add cancel button
        if (!form.querySelector(".cancel-edit")) {
          const c = document.createElement("button");
          c.type = "button";
          c.className = "muted-btn cancel-edit";
          c.textContent = "Cancelar";
          c.style.marginLeft = "8px";
          c.addEventListener("click", () => {
            setFormFromItem({});
            clearEditState();
          });
          form.querySelector('button[type="submit"]').after(c);
        }
      }
    } else if (action === "delete") {
      if (!confirm("Excluir este agendamento?")) return;
      const arr = loadAgendamentos().filter((a) => a.id !== id);
      saveAgendamentos(arr);
      renderAgendamentos();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nomeDono = (
      document.getElementById("nomeDono") || { value: "" }
    ).value.trim();
    const nomePet = (
      document.getElementById("nomePet") || { value: "" }
    ).value.trim();
    const servicoEl =
      document.getElementById("servico") ||
      document.getElementById("tipoAgendamento") ||
      document.getElementById("plano");
    const servico = servicoEl ? servicoEl.value : "Serviço";
    const data = (
      document.getElementById("data") ||
      document.getElementById("dataInicio") || { value: "" }
    ).value;
    const hora = (document.getElementById("hora") || { value: "" }).value;

    const msgEl = document.getElementById("agendamento-msg");
    if (msgEl) {
      msgEl.classList.add("hidden");
      msgEl.textContent = "";
    }
    if (!nomeDono || !nomePet || !servico || !data) {
      if (msgEl) {
        msgEl.textContent = "Por favor, preencha todos os campos obrigatórios.";
        msgEl.classList.remove("hidden");
      } else {
        alert("Por favor, preencha todos os campos obrigatórios.");
      }
      return;
    }

    // Block special dates
    if (isBlockedDate(data)) {
      if (msgEl) {
        msgEl.textContent = "Data indisponível (feriado). Escolha outra data.";
        msgEl.classList.remove("hidden");
      } else {
        alert(
          "Não há disponibilidade nessa data (feriado). Por favor escolha outra data.",
        );
      }
      return;
    }

    // Time validation when present
    if (hora && isInvalidTime(hora)) {
      if (msgEl) {
        msgEl.textContent =
          "Horário indisponível. Agendamentos permitidos das 07:00 às 21:59.";
        msgEl.classList.remove("hidden");
      } else {
        alert(
          "Horário indisponível. Agendamentos permitidos das 07:00 às 21:59. Escolha outro horário.",
        );
      }
      return;
    }

    // capture contact fields
    const telEl =
      document.querySelector('#formAgendamento input[type="tel"]') ||
      document.getElementById("Telefone");
    const telefone = telEl ? telEl.value.trim() : "";
    const emailEl =
      document.querySelector('#formAgendamento input[type="email"]') ||
      document.getElementById("Email");
    const email = emailEl ? emailEl.value.trim() : "";

    // validate contact formats
    function isValidEmail(e) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    }
    function isValidPhone(p) {
      if (!p) return true;
      const d = (p.match(/\d/g) || []).join("");
      return d.length >= 8 && d.length <= 11;
    }
    if (telefone && !isValidPhone(telefone)) {
      if (msgEl) {
        msgEl.textContent = "Telefone inválido.";
        msgEl.classList.remove("hidden");
      } else alert("Telefone inválido.");
      return;
    }
    if (email && !isValidEmail(email)) {
      if (msgEl) {
        msgEl.textContent = "E-mail inválido.";
        msgEl.classList.remove("hidden");
      } else alert("E-mail inválido.");
      return;
    }

    // Build or update agendamento record and persist
    const agendamentos = loadAgendamentos();
    const editId = form.dataset.editId;
    const record = {
      id: editId || "ag-" + Date.now(),
      nomeDono,
      nomePet,
      servico,
      data,
      hora,
      telefone,
      email,
    };
    if (editId) {
      const idx = agendamentos.findIndex((a) => a.id === editId);
      if (idx !== -1) agendamentos[idx] = record;
    } else {
      agendamentos.push(record);
    }
    saveAgendamentos(agendamentos);
    renderAgendamentos();

    // Add service to cart (price based on service type)
    const priceMap = {
      Consulta: 120,
      Banho: 80,
      "Banho e Tosa": 120,
      Hidratação: 90,
      Atendimento: 60,
      mensal: 250,
      plano: 180,
      "Plano Básico (desconto de 2%)": 180,
    };
    const price = priceMap[servico] || 0;
    if (typeof addServiceToCart === "function") {
      try {
        addServiceToCart(
          servico + " - " + data + (hora ? " " + hora : ""),
          price,
          { owner: nomeDono, pet: nomePet, date: data, time: hora },
        );
      } catch (err) {
        console.error("addServiceToCart failed", err);
        alert("Erro ao adicionar ao carrinho. Tente novamente.");
      }
    } else {
      console.error(
        "addServiceToCart not found. Ensure js/produtos.js is included on this page.",
      );
      alert("Erro ao adicionar ao carrinho. Por favor, recarregue a página.");
    }

    form.reset();
  });
  // initial render
  renderAgendamentos();
})();
