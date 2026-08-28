// Auto-login test helper
// Usage: open page with ?autologin=1 to auto-set the test user in localStorage
(function () {
  function ensureTestUser() {
    try {
      const testEmail = "teste209@gmail.com";
      const testPass = "123@456";
      const testNome = "Usuário Teste";
      let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
      if (!usuarios.find((u) => u.email === testEmail)) {
        usuarios.push({ nome: testNome, email: testEmail, senha: testPass });
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
      }
    } catch (e) {
      console.warn("auto-login: could not ensure test user", e);
    }
  }

  function doAutoLogin() {
    try {
      const user = { nome: "Usuário Teste", email: "teste209@gmail.com" };
      localStorage.setItem("usuarioLogado", JSON.stringify(user));
      // If page has login fields and a login() function, populate and call it
      const emailEl = document.getElementById("logEmail");
      const passEl = document.getElementById("logSenha");
      if (emailEl && passEl) {
        emailEl.value = "teste209@gmail.com";
        passEl.value = "123@456";
        if (typeof login === "function") {
          try {
            login();
          } catch (e) {
            /* ignore */
          }
        }
      }
      // If profile UI reads localStorage on DOMContentLoaded, reload to pick up state
      // but avoid infinite reloads: only reload when not already autologin flag
      if (!sessionStorage.getItem("__autologin_done")) {
        sessionStorage.setItem("__autologin_done", "1");
        setTimeout(() => {
          try {
            location.reload();
          } catch (e) {}
        }, 150);
      }
    } catch (e) {
      console.warn("auto-login failed", e);
    }
  }

  // Run early if URL has ?autologin=1 or #autologin
  try {
    const q = (location.search || "") + (location.hash || "");
    if (/autologin=1/.test(q) || /#autologin/.test(q)) {
      ensureTestUser();
      if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", doAutoLogin);
      } else {
        doAutoLogin();
      }
    }
  } catch (e) {
    console.warn("auto-login init error", e);
  }
})();
