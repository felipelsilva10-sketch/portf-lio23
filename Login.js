let formulario = document.getElementById("form-login");

formulario.onsubmit = function(event) {

    event.preventDefault();

    let usuario = document.getElementById("usuario").value;

    sessionStorage.setItem("usuarioLogado", usuario);

    window.location.href = "Turmas.html";

};