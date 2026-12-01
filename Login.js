let formulario = document.getElementById("form-login");

formulario.onsubmit = function(event) {
    event.preventDefault();

    // Vai para a página de turmas
    window.location.href = "Turmas.html";
};