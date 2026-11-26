// Buscar as turmas salvas

let turmasSalvas = localStorage.getItem("turmas");

let turmas = turmasSalvas ? JSON.parse(turmasSalvas) : [
    { id: 1, nome: "Turma 1A", descricao: "", periodo: "Manhã", professor: "Professor 1" },
    { id: 2, nome: "Turma 1B", descricao: "", periodo: "Tarde", professor: "Professor 2" },
    { id: 3, nome: "Turma 2A", descricao: "", periodo: "Noite", professor: "Professor 3" }
];

// Criar IDs para turmas antigas

for (let i = 0; i < turmas.length; i++) {

    if (!turmas[i].id) {
        turmas[i].id = Date.now() + i;
    }

    if (!turmas[i].descricao) {
        turmas[i].descricao = "";
    }
}

let indiceEdicao = -1;

const formulario = document.getElementById("form-turma");
const lista = document.getElementById("lista-turmas");

// Contar alunos de cada turma

function contarAlunos(turma) {

    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    let quantidade = 0;

    for (let i = 0; i < alunos.length; i++) {

        if (alunos[i].turmaId == turma.id ||
            alunos[i].turma == turma.nome) {

            quantidade++;
        }
    }

    return quantidade;
}

// Mostrar as turmas

function mostrarTurmas() {

    lista.innerHTML = "";

    for (let i = 0; i < turmas.length; i++) {

        let turma = turmas[i];

        let card = document.createElement("div");
        card.className = "turma";

        let titulo = document.createElement("h3");
        titulo.textContent = turma.nome;

        let descricao = document.createElement("p");
        descricao.textContent = "Descrição: " + turma.descricao;

        let periodo = document.createElement("p");
        periodo.textContent = "Período: " + turma.periodo;

        let professor = document.createElement("p");
        professor.textContent = "Professor: " + turma.professor;

        let alunos = document.createElement("p");
        alunos.textContent = "Alunos: " + contarAlunos(turma);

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

        card.append(
            titulo,
            descricao,
            periodo,
            professor,
            alunos,
            acoes
        );

        lista.appendChild(card);
    }
}

// Cadastrar ou atualizar turma

formulario.onsubmit = function(event) {

    event.preventDefault();

    let turma = {

        id: indiceEdicao == -1
            ? Date.now()
            : turmas[indiceEdicao].id,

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

    salvarDados();
    mostrarTurmas();
    limparFormulario();
};

// Editar turma

function editarTurma(i) {

    document.getElementById("nome").value = turmas[i].nome;

    document.getElementById("descricao").value = turmas[i].descricao;

    document.getElementById("periodo").value = turmas[i].periodo;

    document.getElementById("professor").value = turmas[i].professor;

    indiceEdicao = i;

    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir turma

function excluirTurma(i) {

    if (confirm("Deseja excluir esta turma?")) {

        turmas.splice(i, 1);

        salvarDados();
        mostrarTurmas();
        limparFormulario();
    }
}

// Limpar formulário

function limparFormulario() {

    formulario.reset();

    indiceEdicao = -1;

    document.getElementById("salvar").textContent = "Salvar";
}

// Salvar dados

function salvarDados() {

    localStorage.setItem("turmas", JSON.stringify(turmas));
}

// Iniciar página

salvarDados();
mostrarTurmas();