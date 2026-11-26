// Buscar as turmas cadastradas

let turmas = JSON.parse(localStorage.getItem("turmas")) || [
    { id: 1, nome: "Turma 1A" },
    { id: 2, nome: "Turma 1B" },
    { id: 3, nome: "Turma 2A" }
];

// Buscar os alunos cadastrados

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

let indiceEdicao = -1;

const formulario = document.getElementById("form-aluno");
const lista = document.getElementById("lista-alunos");
const selectTurma = document.getElementById("turma");

// Criar IDs para turmas antigas

for (let i = 0; i < turmas.length; i++) {

    if (!turmas[i].id) {
        turmas[i].id = Date.now() + i;
    }
}

// Criar IDs para alunos antigos e relacionar as turmas

for (let i = 0; i < alunos.length; i++) {

    if (!alunos[i].id) {
        alunos[i].id = Date.now() + 1000 + i;
    }

    if (alunos[i].turmaId == null && alunos[i].turma) {

        for (let j = 0; j < turmas.length; j++) {

            if (alunos[i].turma == turmas[j].nome) {
                alunos[i].turmaId = turmas[j].id;
            }
        }
    }
}

// Mostrar as turmas no campo de seleção

function mostrarTurmas() {

    selectTurma.innerHTML = "";

    let primeiraOpcao = document.createElement("option");
    primeiraOpcao.value = "";
    primeiraOpcao.textContent = "Selecione uma turma";

    selectTurma.appendChild(primeiraOpcao);

    for (let i = 0; i < turmas.length; i++) {

        let opcao = document.createElement("option");

        opcao.value = turmas[i].id;
        opcao.textContent = turmas[i].nome;

        selectTurma.appendChild(opcao);
    }
}

// Encontrar o nome da turma pelo ID

function nomeDaTurma(id) {

    for (let i = 0; i < turmas.length; i++) {

        if (turmas[i].id == id) {
            return turmas[i].nome;
        }
    }

    return "Turma não encontrada";
}

// Mostrar os alunos cadastrados

function mostrarAlunos() {

    lista.innerHTML = "";
    lista.className = "lista-alunos";

    for (let i = 0; i < alunos.length; i++) {

        let aluno = alunos[i];

        let card = document.createElement("div");
        card.className = "aluno";

        let nome = document.createElement("h3");
        nome.textContent = aluno.nome;

        let email = document.createElement("p");
        email.textContent = "E-mail: " + aluno.email;

        let matricula = document.createElement("p");
        matricula.textContent = "Matrícula: " + aluno.matricula;

        let turma = document.createElement("p");
        turma.textContent = "Turma: " + nomeDaTurma(aluno.turmaId);

        let projetos = document.createElement("p");
        projetos.textContent = "Projetos: " + (aluno.projetos || 0);

        let acoes = document.createElement("div");
        acoes.className = "acoes";

        let editar = document.createElement("button");
        editar.textContent = "Editar";

        editar.onclick = function() {
            editarAluno(i);
        };

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";

        excluir.onclick = function() {
            excluirAluno(i);
        };

        acoes.append(editar, excluir);

        card.append(nome, email, matricula, turma, projetos, acoes);

        lista.appendChild(card);
    }
}

// Cadastrar ou atualizar aluno

formulario.onsubmit = function(event) {

    event.preventDefault();

    if (selectTurma.value == "") {
        alert("Selecione uma turma!");
        return;
    }

    let aluno = {

        id: indiceEdicao == -1
            ? Date.now()
            : alunos[indiceEdicao].id,

        nome: document.getElementById("nome").value,

        email: document.getElementById("email").value,

        matricula: document.getElementById("matricula").value,

        turmaId: Number(selectTurma.value),

        projetos: indiceEdicao == -1
            ? 0
            : (alunos[indiceEdicao].projetos || 0)
    };

    if (indiceEdicao == -1) {

        alunos.push(aluno);

    } else {

        alunos[indiceEdicao] = aluno;
    }

    salvarDados();
    mostrarAlunos();
    limparFormulario();
};

// Editar aluno

function editarAluno(i) {

    document.getElementById("nome").value = alunos[i].nome;

    document.getElementById("email").value = alunos[i].email;

    document.getElementById("matricula").value = alunos[i].matricula;

    selectTurma.value = alunos[i].turmaId;

    indiceEdicao = i;

    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir aluno

function excluirAluno(i) {

    if (confirm("Deseja excluir este aluno?")) {

        alunos.splice(i, 1);

        salvarDados();
        mostrarAlunos();
        limparFormulario();
    }
}

// Limpar formulário

function limparFormulario() {

    formulario.reset();

    indiceEdicao = -1;

    document.getElementById("salvar").textContent = "Salvar";
}

// Salvar os dados

function salvarDados() {

    localStorage.setItem("turmas", JSON.stringify(turmas));

    localStorage.setItem("alunos", JSON.stringify(alunos));
}

// Iniciar página

salvarDados();
mostrarTurmas();
mostrarAlunos();