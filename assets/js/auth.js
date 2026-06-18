const AUTH_KEY = "inova_users";
const SESSION_KEY = "inova_session";

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_KEY)) || [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
        nome: user.nome,
        email: user.email
    }));
}

function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

function isLoggedIn() {
    return getSession() !== null;
}

function registerUser(nome, email, senha) {
    const users = getUsers();
    const emailLower = email.toLowerCase().trim();

    if (users.some((u) => u.email === emailLower)) {
        return { success: false, message: "Este e-mail já está cadastrado." };
    }

    users.push({ nome: nome.trim(), email: emailLower, senha });
    saveUsers(users);
    setSession({ nome: nome.trim(), email: emailLower });

    return { success: true };
}

function loginUser(email, senha) {
    const users = getUsers();
    const emailLower = email.toLowerCase().trim();
    const user = users.find((u) => u.email === emailLower && u.senha === senha);

    if (!user) {
        return { success: false, message: "E-mail ou senha incorretos." };
    }

    setSession(user);
    return { success: true };
}

function showFormMessage(form, message, type) {
    let msgEl = form.querySelector(".form-message");
    if (!msgEl) {
        msgEl = document.createElement("div");
        msgEl.className = "form-message";
        form.insertBefore(msgEl, form.firstChild);
    }
    msgEl.textContent = message;
    msgEl.className = `form-message form-message--${type}`;
}

function updateAuthHeader() {
    const headerActions = document.querySelector(".header-actions");
    if (!headerActions) return;

    const session = getSession();
    const loginBtn = headerActions.querySelector(".btn-login");
    const signupBtn = headerActions.querySelector(".btn-signup") ||
        headerActions.querySelector("a.btn-primary[href='cadastro.html']");

    if (session) {
        if (loginBtn) loginBtn.style.display = "none";
        if (signupBtn) signupBtn.style.display = "none";

        let userMenu = headerActions.querySelector(".user-menu");
        if (!userMenu) {
            userMenu = document.createElement("div");
            userMenu.className = "user-menu";
            headerActions.appendChild(userMenu);
        }

        const firstName = session.nome.split(" ")[0];
        userMenu.innerHTML = `
            <span class="user-greeting"><i class="fa-solid fa-user-circle"></i> Olá, ${firstName}</span>
            <button type="button" class="btn-logout">Sair</button>
        `;

        userMenu.querySelector(".btn-logout").addEventListener("click", () => {
            clearSession();
            window.location.href = "index.html";
        });
    } else {
        const userMenu = headerActions.querySelector(".user-menu");
        if (userMenu) userMenu.remove();
        if (loginBtn) loginBtn.style.display = "";
        if (signupBtn) signupBtn.style.display = "";
    }
}

function showFavoritosAlert() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("origem") !== "favoritos") return;

    const authCard = document.querySelector(".auth-card");
    if (!authCard) return;

    const alert = document.createElement("div");
    alert.className = "alerta-container";
    alert.innerHTML = `
        <div class="alerta-conteudo">
            <i class="fa-solid fa-heart"></i>
            <span>Para favoritar cursos, crie sua conta gratuita ou <a href="login.html">faça login</a>.</span>
        </div>
    `;
    authCard.insertBefore(alert, authCard.firstChild);
}

document.addEventListener("DOMContentLoaded", () => {
    updateAuthHeader();
    showFavoritosAlert();

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = loginForm.querySelector("#email").value;
            const senha = loginForm.querySelector("#senha").value;
            const result = loginUser(email, senha);

            if (result.success) {
                showFormMessage(loginForm, "Login realizado com sucesso! Redirecionando...", "success");
                setTimeout(() => {
                    window.location.href = "cursos.html";
                }, 800);
            } else {
                showFormMessage(loginForm, result.message, "error");
            }
        });
    }

    const cadastroForm = document.getElementById("cadastro");
    if (cadastroForm) {
        cadastroForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nome = cadastroForm.querySelector("#nome").value;
            const email = cadastroForm.querySelector("#email").value;
            const senha = cadastroForm.querySelector("#senha").value;
            const result = registerUser(nome, email, senha);

            if (result.success) {
                showFormMessage(cadastroForm, "Conta criada com sucesso! Redirecionando...", "success");
                setTimeout(() => {
                    const params = new URLSearchParams(window.location.search);
                    window.location.href = params.get("origem") === "favoritos" ? "cursos.html" : "index.html";
                }, 800);
            } else {
                showFormMessage(cadastroForm, result.message, "error");
            }
        });
    }

    const contatoForm = document.getElementById("contato-form");
    if (contatoForm) {
        contatoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showFormMessage(contatoForm, "Mensagem enviada com sucesso! Entraremos em contato em breve.", "success");
            contatoForm.reset();
        });
    }
});
