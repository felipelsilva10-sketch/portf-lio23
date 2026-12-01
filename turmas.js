// Lista de turmas de exemplo
let turmas = [
    { nome: "Turma 1A", descricao: "Turma do primeiro ano", periodo: "Manhã", professor: "Professor 1" },
    { nome: "Turma 1B", descricao: "Turma do primeiro ano", periodo: "Tarde", professor: "Professor 2" },
    { nome: "Turma 2A", descricao: "Turma do segundo ano", periodo: "Noite", professor: "Professor 3" }
];

let indiceEdicao = -1;

let formulario = document.getElementById("form-turma");
let lista = document.getElementById("lista-turmas");

// Mostrar as turmas na tela
function mostrarTurmas() {
    lista.innerHTML = "";

    for (let i = 0; i < turmas.length; i++) {
        let turma = turmas[i];

        let card = document.createElement("div");
        card.className = "turma";

        card.innerHTML =
            "<h3>" + turma.nome + "</h3>" +
            "<p>Descrição: " + turma.descricao + "</p>" +
            "<p>Período: " + turma.periodo + "</p>" +
            "<p>Professor: " + turma.professor + "</p>" +
            "<p>Alunos: 0</p>";

        let editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = function() {
            editarTurma(i);
        };

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.onclick = function() {
            excluirTurma(i);
        };

        card.appendChild(editar);
        card.appendChild(excluir);
        lista.appendChild(card);
    }
}

// Cadastrar ou atualizar uma turma
formulario.onsubmit = function(event) {
    event.preventDefault();

    let turma = {
        nome: document.getElementById("nome").value,
        descricao: document.getElementById("descricao").value,
        periodo: document.getElementById("periodo").value,
        professor: document.getElementById("professor").value
    };

    if (indiceEdicao == -1) {
        turmas.push(turma);
    } else {
        turmas[indiceEdicao] = turma;
    }

    mostrarTurmas();
    limparFormulario();
};

// Colocar os dados da turma no formulário
function editarTurma(i) {
    document.getElementById("nome").value = turmas[i].nome;
    document.getElementById("descricao").value = turmas[i].descricao;
    document.getElementById("periodo").value = turmas[i].periodo;
    document.getElementById("professor").value = turmas[i].professor;

    indiceEdicao = i;
    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir uma turma
function excluirTurma(i) {
    if (confirm("Deseja excluir esta turma?")) {
        turmas.splice(i, 1);
        mostrarTurmas();
        limparFormulario();
    }
}

// Limpar o formulário
function limparFormulario() {
    formulario.reset();
    indiceEdicao = -1;
    document.getElementById("salvar").textContent = "Salvar";
}

// Mostrar a lista quando abrir a página
mostrarTurmas();