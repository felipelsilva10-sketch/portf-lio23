let usuarios = [
    {
        email: "admin@portfolio.com",
        senha: "123456"
    }
];

let formulario = document.getElementById("form-login");

formulario.onsubmit = function(event) {

    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    let encontrado = false;

    for (let i = 0; i < usuarios.length; i++) {

        if (usuarios[i].email == usuario &&
            usuarios[i].senha == senha) {

            encontrado = true;
        }
    }

    if (encontrado) {

        sessionStorage.setItem("usuarioLogado", usuario);

        window.location.href = "turmas.html";

    } else {

        alert("Usuário ou senha incorretos!");

    }

};