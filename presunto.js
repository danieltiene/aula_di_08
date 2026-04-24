const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const telefone = document.getElementById("telefone");
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmar");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    if(
        nome.value === "" ||
        telefone.value === "" ||
        senha.value === "" ||
        confirmarSenha.value === ""
    ) {
        mensagem.textContent = "Preencha os campos"
        mensagem.style.color = "red";
        return;
    } else if (senha.value !== confirmarSenha.value) {
        mensagem.textContent = "As senhas devem ser iguais"
        mensagem.style.color = "red";
        mensagem.style.backgroundColor = "black";
        return;
    } else {
        mensagem.textContent = "Cadastro realizado com sucesso!"
        mensagem.style.color = "green";
        mensagem.style.backgroundColor = "white";
        return;
    }
} );