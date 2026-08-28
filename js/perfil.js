const form = document.getElementById("formPerfil");

function loadProfileToForm() {
  const usuario = JSON.parse(localStorage.getItem("usuarioLogado")) || {};
  if (!usuario) return;

  // Preencher campos se existirem
  const map = {
    nome: "perfil-nome",
    nascimento: "perfil-nascimento",
    telefone: "perfil-telefone",
    cpf: "perfil-cpf",
    rg: "perfil-rg",
    telefone2: "perfil-telefone-2",
    email: "perfil-email",
    endereco: "perfil-endereco",
    numero: "perfil-numero",
    complemento: "perfil-complemento",
    bairro: "perfil-bairro",
    cidade: "perfil-cidade",
    estado: "perfil-estado",
    cep: "perfil-cep",
  };

  Object.keys(map).forEach((key) => {
    const el = document.getElementById(map[key]);
    if (el && usuario[key]) el.value = usuario[key];
  });
}

function saveFormToProfile(e) {
  e.preventDefault();
  let usuario = JSON.parse(localStorage.getItem("usuarioLogado")) || {};

  usuario.nome = document.getElementById("perfil-nome").value.trim();
  usuario.nascimento = document.getElementById("perfil-nascimento").value;
  usuario.telefone = document.getElementById("perfil-telefone").value.trim();
  usuario.cpf = document.getElementById("perfil-cpf").value.trim();
  usuario.rg = document.getElementById("perfil-rg").value.trim();
  usuario.telefone2 = document.getElementById("perfil-telefone-2").value.trim();
  usuario.email = document.getElementById("perfil-email").value.trim();
  usuario.endereco = document.getElementById("perfil-endereco").value.trim();
  usuario.numero = document.getElementById("perfil-numero").value.trim();
  usuario.complemento = document
    .getElementById("perfil-complemento")
    .value.trim();
  usuario.bairro = document.getElementById("perfil-bairro").value.trim();
  usuario.cidade = document
    .getElementById("perfil-cidade")
    .value.trim()
    .toLowerCase();
  usuario.estado = document
    .getElementById("perfil-estado")
    .value.trim()
    .toLowerCase();
  usuario.cep = document.getElementById("perfil-cep").value.trim();

  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

  const confirmacao = document.getElementById("confirmacao");
  if (confirmacao) {
    confirmacao.style.display = "block";
    confirmacao.textContent = "Perfil atualizado com sucesso! Endereço salvo.";
    setTimeout(() => (confirmacao.style.display = "none"), 2500);
  } else {
    alert("Perfil atualizado com sucesso! Endereço salvo.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (form) {
    loadProfileToForm();
    form.addEventListener("submit", saveFormToProfile);
  }
  // bind buscar cep button
  const cepBtn = document.getElementById("perfil-buscar-cep");
  if (cepBtn) cepBtn.addEventListener("click", buscarCepPerfil);
});

function buscarCepPerfil() {
  const cepInput = document.getElementById("perfil-cep");
  const msg = document.getElementById("perfil-cep-msg");
  if (!cepInput) return;
  const cep = (cepInput.value || "").replace(/\D/g, "");
  if (!cep) {
    if (msg) msg.textContent = "Informe um CEP válido.";
    return;
  }
  if (msg) {
    msg.textContent = "Buscando...";
  }

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then((r) => r.json())
    .then((data) => {
      if (data.erro) {
        if (msg) msg.textContent = "CEP não encontrado.";
        return;
      }
      // preencher campos
      if (data.logradouro) document.getElementById("perfil-endereco").value = data.logradouro;
      if (data.bairro) document.getElementById("perfil-bairro").value = data.bairro;
      if (data.localidade) document.getElementById("perfil-cidade").value = data.localidade;
      if (data.uf) document.getElementById("perfil-estado").value = data.uf;
      if (msg) msg.textContent = "Endereço preenchido.";

      // opcional: salvar no usuarioLogado
      let u = JSON.parse(localStorage.getItem("usuarioLogado")) || {};
      u.endereco = document.getElementById("perfil-endereco").value.trim();
      u.bairro = document.getElementById("perfil-bairro").value.trim();
      u.cidade = document.getElementById("perfil-cidade").value.trim().toLowerCase();
      u.estado = document.getElementById("perfil-estado").value.trim().toLowerCase();
      u.cep = cep;
      localStorage.setItem("usuarioLogado", JSON.stringify(u));
    })
    .catch((err) => {
      if (msg) msg.textContent = "Erro ao consultar CEP.";
    });
});
