let turmas = JSON.parse(localStorage.getItem("turmas")) || [
    { nome: "Turma 1A" },
    { nome: "Turma 1B" },
    { nome: "Turma 2A" }
];

let alunos = JSON.parse(localStorage.getItem("alunos")) || [
    { nome: "Nome do Aluno 1", email: "aluno1@email.com", matricula: "000001", turma: "Turma 1A", projetos: 6 },
    { nome: "Nome do Aluno 2", email: "aluno2@email.com", matricula: "000002", turma: "Turma 1A", projetos: 8 },
    { nome: "Nome do Aluno 3", email: "aluno3@email.com", matricula: "000003", turma: "Turma 1B", projetos: 7 },
    { nome: "Nome do Aluno 4", email: "aluno4@email.com", matricula: "000004", turma: "Turma 2A", projetos: 10 }
];

let indiceEdicao = -1;

const formulario = document.getElementById("form-aluno");
const lista = document.getElementById("lista-alunos");
const selectTurma = document.getElementById("turma");

// Mostrar as turmas no select

function mostrarTurmas() {
    selectTurma.innerHTML = "";

    for (let i = 0; i < turmas.length; i++) {
        let opcao = document.createElement("option");

        opcao.value = turmas[i].nome;
        opcao.textContent = turmas[i].nome;

        selectTurma.appendChild(opcao);
    }
}


function mostrarAlunos() {
    lista.innerHTML = "";
    lista.className = "lista-alunos";

    for (let i = 0; i < alunos.length; i++) {

        let aluno = alunos[i];

        let card = document.createElement("div");
        card.className = "aluno";

        let nome = document.createElement("h3");
        nome.textContent = aluno.nome;

        let matricula = document.createElement("p");
        matricula.textContent = "Matrícula: " + aluno.matricula;

        let turma = document.createElement("p");
        turma.textContent = "Turma: " + aluno.turma;

        let projetos = document.createElement("p");
        projetos.textContent = "Projetos: " + aluno.projetos + "/10";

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

        card.append(nome, matricula, turma, projetos, acoes);

        lista.appendChild(card);
    }
}



formulario.onsubmit = function(event) {
    event.preventDefault();

    let aluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        matricula: document.getElementById("matricula").value,
        turma: selectTurma.value,
        projetos: 0
    };

    if (indiceEdicao == -1) {
        alunos.push(aluno);
    } else {
        aluno.projetos = alunos[indiceEdicao].projetos;
        alunos[indiceEdicao] = aluno;
    }

    salvarDados();
    mostrarAlunos();
    limparFormulario();
};


function editarAluno(i) {

    document.getElementById("nome").value = alunos[i].nome;
    document.getElementById("email").value = alunos[i].email;
    document.getElementById("matricula").value = alunos[i].matricula;
    selectTurma.value = alunos[i].turma;

    indiceEdicao = i;

    document.getElementById("salvar").textContent = "Atualizar";
}



function excluirAluno(i) {

    if (confirm("Deseja excluir este aluno?")) {

        alunos.splice(i, 1);

        salvarDados();
        mostrarAlunos();
        limparFormulario();
    }
}



function limparFormulario() {

    formulario.reset();

    indiceEdicao = -1;

    document.getElementById("salvar").textContent = "Salvar";
}

function salvarDados() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
}



mostrarTurmas();
mostrarAlunos();