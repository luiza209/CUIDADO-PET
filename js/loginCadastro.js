// Função para alternar entre Login e Cadastro
function mostrarCadastro() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("cadastroForm").classList.remove("hidden");
}

function mostrarLogin() {
  document.getElementById("cadastroForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

// Função de Login (exemplo simples)
function login() {
  const email = document.getElementById("logEmail").value;
  const senha = document.getElementById("logSenha").value;

  if (email === "" || senha === "") {
    document.getElementById("logMsg").innerText = "Preencha todos os campos!";
    return;
  }

  // Aqui você pode validar com backend ou localStorage
  document.getElementById("logMsg").innerText = "Login realizado com sucesso!";
}

// Função de Cadastro (exemplo simples)
function cadastrar() {
  const nome = document.getElementById("cadNome").value;
  const email = document.getElementById("cadEmail").value;
  const senha = document.getElementById("cadSenha").value;

  if (nome === "" || email === "" || senha === "") {
    document.getElementById("cadMsg").innerText = "Preencha todos os campos!";
    return;
  }

  // Aqui você pode salvar os dados em backend ou localStorage
  document.getElementById("cadMsg").innerText =
    "Cadastro realizado com sucesso!";
  mostrarLogin(); // volta para tela de login após cadastro
}

document
  .getElementById("formPerfil")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Perfil atualizado com sucesso!");
  });

// Função para cadastrar usuário
function cadastrar() {
  const nome = document.getElementById("cadNome").value.trim();
  const email = document.getElementById("cadEmail").value.trim();
  const senha = document.getElementById("cadSenha").value.trim();
  const msg = document.getElementById("cadMsg");

  msg.textContent = "";
  msg.className = "message";

  if (!nome || !email || !senha) {
    msg.textContent = "Preencha todos os campos!";
    msg.classList.add("error");
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (usuarios.find((u) => u.email === email)) {
    msg.textContent = "Email já cadastrado!";
    msg.classList.add("error");
    return;
  }

  usuarios.push({ nome, email, senha });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  msg.textContent = "Cadastro realizado com sucesso!";
  msg.classList.add("success");

  document.getElementById("cadNome").value = "";
  document.getElementById("cadEmail").value = "";
  document.getElementById("cadSenha").value = "";
}

// Função para login
function login() {
  const email = document.getElementById("logEmail").value.trim();
  const senha = document.getElementById("logSenha").value.trim();
  const msg = document.getElementById("logMsg");

  msg.textContent = "";
  msg.className = "message";

  if (!email || !senha) {
    msg.textContent = "Preencha todos os campos!";
    msg.classList.add("error");
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = usuarios.find((u) => u.email === email && u.senha === senha);

  if (usuario) {
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    msg.textContent = `Bem-vindo, ${usuario.nome}!`;
    msg.classList.add("success");
  } else {
    msg.textContent = "Email ou senha incorretos!";
    msg.classList.add("error");
  }
}

// Garantir conta de teste para desenvolvimento
(function ensureTestUser() {
  try {
    const testEmail = "teste209@gmail.com";
    const testPass = "123@456";
    const testNome = "Usuário Teste";
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (!usuarios.find((u) => u.email === testEmail)) {
      usuarios.push({ nome: testNome, email: testEmail, senha: testPass });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      console.info("Usuário de teste criado:", testEmail);
    }
  } catch (e) {
    console.warn("Não foi possível criar usuário de teste", e);
  }
})();
