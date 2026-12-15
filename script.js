

const formulario = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("senha");
const mensagem = document.getElementById("message");
const botaoLogin = document.getElementById("loginButton");

let tentativas = 0;
let bloqueado = false;


const usuarioTeste = {
    email: "admin@assistmed.com",
    senha: "123456"
};

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (bloqueado) {
        mostrarMensagem("Acesso bloqueado. Não é possível realizar o login.", "error");
        return;
    }

    const email = emailInput.value.trim();
    const senha = senhaInput.value;

    if (!email || !senha) {
        mostrarMensagem("Preencha todos os campos.", "error");
        return;
    }


    if (
        email === usuarioTeste.email &&
        senha === usuarioTeste.senha
    ) {

        tentativas = 0;

        mostrarMensagem(
            "Login demonstrativo realizado com sucesso!",
            "success"
        );

        formulario.reset();

    } else {


        tentativas++;

        const restantes = 3 - tentativas;

        if (tentativas >= 3) {

            bloqueado = true;

            botaoLogin.disabled = true;

            mostrarMensagem(
                "Acesso bloqueado após 3 tentativas inválidas.",
                "error"
            );

        } else {

            mostrarMensagem(
                `E-mail ou senha incorretos. Você ainda tem ${restantes} tentativa(s).`,
                "error"
            );

        }

    }

});

const recuperarSenha = document.getElementById("forgotPassword");

recuperarSenha.addEventListener("click", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {

        mostrarMensagem(
            "Digite seu e-mail no campo acima para solicitar a recuperação.",
            "info"
        );

        emailInput.focus();

        return;
    }

    if (!emailInput.checkValidity()) {

        mostrarMensagem(
            "Digite um endereço de e-mail válido.",
            "error"
        );

        emailInput.focus();

        return;
    }

    mostrarMensagem(
        "Solicitação demonstrativa registrada para " + email +
        ". A recuperação real depende da integração com o servidor.",
        "info"
    );

});



function mostrarMensagem(texto, tipo) {

    mensagem.textContent = texto;

    mensagem.className = "message " + tipo;

}


const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function() {

    if (senhaInput.type === "password") {

        senhaInput.type = "text";

        togglePassword.textContent = "Ocultar";

    } else {

        senhaInput.type = "password";

        togglePassword.textContent = "Mostrar";

    }

});


const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("active");

    const aberto = navigation.classList.contains("active");

    menuToggle.textContent = aberto ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", aberto);

});


// Fechar menu após selecionar uma seção

document.querySelectorAll(".navigation a").forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
