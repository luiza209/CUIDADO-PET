document.getElementById("formAgendamento").addEventListener("submit", function(e) {
    e.preventDefault();

    const tutor = document.getElementById("tutor").value;
    const pet = document.getElementById("pet").value;
    const plano = document.getElementById("plano").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    const resumo = `
        <h3>Resumo da Reserva</h3>
        <p><strong>Tutor:</strong> ${tutor}</p>
        <p><strong>Pet:</strong> ${pet}</p>
        <p><strong>Plano:</strong> ${plano}</p>
        <p><strong>Check-in:</strong> ${checkin}</p>
        <p><strong>Check-out:</strong> ${checkout}</p>
        <p style="color:green;"><strong>Status:</strong> Reserva confirmada ✅</p>
    `;

    const divResumo = document.getElementById("resumo");
    divResumo.innerHTML = resumo;
    divResumo.style.display = "block";
}