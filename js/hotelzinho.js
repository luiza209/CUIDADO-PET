// Validate hotelzinho booking, block holidays and out-of-hours, add to cart
(function () {
  const blockedDates = new Set(["12-25", "12-31", "01-01", "11-02", "05-01"]);
  const openHour = 7;
  const closeHour = 22;
  function formatMMDD(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return null;
    return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function isBlocked(date) {
    const md = formatMMDD(date);
    return md && blockedDates.has(md);
  }
  function isInvalidTimeRange(start, end) {
    if (!start || !end) return false;
    const sh = Number(start.split(":")[0]);
    const eh = Number(end.split(":")[0]);
    return sh < openHour || eh > closeHour || sh >= eh;
  }

  const form = document.getElementById("formAgendamento");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const tutor = (
      document.getElementById("tutor") || { value: "" }
    ).value.trim();
    const pet = (document.getElementById("pet") || { value: "" }).value.trim();
    const plano = (document.getElementById("plano") || { value: "" }).value;
    const checkin = (document.getElementById("checkin") || { value: "" }).value;
    const checkout = (document.getElementById("checkout") || { value: "" })
      .value;

    const msgEl = document.getElementById("agendamento-msg");
    if (msgEl) {
      msgEl.classList.add("hidden");
      msgEl.textContent = "";
    }
    if (!tutor || !pet || !plano || !checkin || !checkout) {
      if (msgEl) {
        msgEl.textContent = "Preencha todos os campos.";
        msgEl.classList.remove("hidden");
      } else {
        alert("Preencha todos os campos.");
      }
      return;
    }
    if (isBlocked(checkin) || isBlocked(checkout)) {
      if (msgEl) {
        msgEl.textContent =
          "Datas indisponíveis (feriado). Escolha outras datas.";
        msgEl.classList.remove("hidden");
      } else {
        alert("Datas indisponíveis (feriado). Escolha outras datas.");
      }
      return;
    }
    if (isInvalidTimeRange(checkin, checkout)) {
      if (msgEl) {
        msgEl.textContent =
          "Horário inválido. O serviço opera das 07:00 às 22:00.";
        msgEl.classList.remove("hidden");
      } else {
        alert("Horário inválido. O serviço opera das 07:00 às 22:00.");
      }
      return;
    }

    // Summary
    const resumo = `\n        <h3>Resumo da Reserva</h3>\n        <p><strong>Tutor:</strong> ${tutor}</p>\n        <p><strong>Pet:</strong> ${pet}</p>\n        <p><strong>Plano:</strong> ${plano}</p>\n        <p><strong>Check-in:</strong> ${checkin}</p>\n        <p><strong>Check-out:</strong> ${checkout}</p>\n        <p style="color:green;"><strong>Status:</strong> Reserva confirmada ✅</p>\n    `;
    const divResumo = document.getElementById("resumo");
    if (divResumo) {
      divResumo.innerHTML = resumo;
      // Persist agendamento record
      try {
        const load = () => {
          try {
            return JSON.parse(localStorage.getItem("agendamentos") || "[]");
          } catch (e) {
            return [];
          }
        };
        const save = (a) =>
          localStorage.setItem("agendamentos", JSON.stringify(a));
        const arr = load();
        arr.push({
          id: "ag-" + Date.now(),
          nomeDono: tutor,
          nomePet: pet,
          servico: "Hotelzinho - " + plano,
          data: checkin,
          hora: "",
          telefone: "",
          email: "",
        });
        save(arr);
        // trigger render if page has it
        if (typeof renderAgendamentos === "function")
          try {
            renderAgendamentos();
          } catch (e) {}
      } catch (e) {
        console.warn("could not persist agendamento", e);
      }

      // Add to cart
    }

    if (typeof addServiceToCart === "function") {
      try {
        addServiceToCart(
          "Hotelzinho: " + plano + " (" + checkin + " → " + checkout + ")",
          150,
          { tutor, pet, plano, checkin, checkout },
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
  });
})();
