let turmas = [
    { nome: "Turma 1A", periodo: "Manhã", professor: "Professor 1", alunos: 12 },
    { nome: "Turma 1B", periodo: "Tarde", professor: "Professor 2", alunos: 10 },
    { nome: "Turma 2A", periodo: "Noite", professor: "Professor 3", alunos: 8 }
];

let indiceEdicao = -1;

const formulario = document.getElementById("form-turma");
const lista = document.getElementById("lista-turmas");

function mostrarTurmas() {
    lista.innerHTML = "";

    for (let i = 0; i < turmas.length; i++) {
        let turma = turmas[i];

        let card = document.createElement("div");
        card.className = "turma";

        let titulo = document.createElement("h3");
        titulo.textContent = turma.nome;

        let periodo = document.createElement("p");
        periodo.textContent = "Período: " + turma.periodo;

        let professor = document.createElement("p");
        professor.textContent = "Professor: " + turma.professor;

        let alunos = document.createElement("p");
        alunos.textContent = "Alunos: " + turma.alunos;

        let acoes = document.createElement("div");
        acoes.className = "acoes";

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

        acoes.append(editar, excluir);
        card.append(titulo, periodo, professor, alunos, acoes);

        lista.appendChild(card);
    }
}

formulario.onsubmit = function(event) {
    event.preventDefault();

    let turma = {
        nome: document.getElementById("nome").value,
        periodo: document.getElementById("periodo").value,
        professor: document.getElementById("professor").value,
        alunos: 0
    };

    if (indiceEdicao == -1) {
        turmas.push(turma);
    } else {
        turma.alunos = turmas[indiceEdicao].alunos;
        turmas[indiceEdicao] = turma;
    }

    salvarDados();
    mostrarTurmas();
    limparFormulario();
};

function editarTurma(i) {
    document.getElementById("nome").value = turmas[i].nome;
    document.getElementById("periodo").value = turmas[i].periodo;
    document.getElementById("professor").value = turmas[i].professor;

    indiceEdicao = i;
    document.getElementById("salvar").textContent = "Atualizar";
}

function excluirTurma(i) {
    if (confirm("Deseja excluir esta turma?")) {
        turmas.splice(i, 1);
        salvarDados();
        mostrarTurmas();
        limparFormulario();
    }
}

function limparFormulario() {
    formulario.reset();
    indiceEdicao = -1;
    document.getElementById("salvar").textContent = "Salvar";
}

function salvarDados() {
    localStorage.setItem("turmas", JSON.stringify(turmas));
}

mostrarTurmas();