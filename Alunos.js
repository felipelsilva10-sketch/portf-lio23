// Turmas de exemplo para o campo de seleção
let turmas = ["Turma 1A", "Turma 1B", "Turma 2A"];

// Lista de alunos de exemplo
let alunos = [
    { nome: "João Silva", email: "joao@email.com", matricula: "2026001", turma: "Turma 1A" },
    { nome: "Maria Souza", email: "maria@email.com", matricula: "2026002", turma: "Turma 1B" }
];

let indiceEdicao = -1;

let formulario = document.getElementById("form-aluno");
let lista = document.getElementById("lista-alunos");
let selectTurma = document.getElementById("turma");

// Mostrar as turmas no campo de seleção
function mostrarTurmas() {
    selectTurma.innerHTML = '<option value="">Selecione uma turma</option>';

    for (let i = 0; i < turmas.length; i++) {
        let opcao = document.createElement("option");
        opcao.value = turmas[i];
        opcao.textContent = turmas[i];
        selectTurma.appendChild(opcao);
    }
}

// Mostrar os alunos na tela
function mostrarAlunos() {
    lista.innerHTML = "";

    for (let i = 0; i < alunos.length; i++) {
        let aluno = alunos[i];

        let card = document.createElement("div");
        card.className = "aluno";

        card.innerHTML =
            "<h3>" + aluno.nome + "</h3>" +
            "<p>E-mail: " + aluno.email + "</p>" +
            "<p>Matrícula: " + aluno.matricula + "</p>" +
            "<p>Turma: " + aluno.turma + "</p>";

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

        card.appendChild(editar);
        card.appendChild(excluir);
        lista.appendChild(card);
    }
}

// Cadastrar ou atualizar um aluno
formulario.onsubmit = function(event) {
    event.preventDefault();

    let aluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        matricula: document.getElementById("matricula").value,
        turma: selectTurma.value
    };

    if (indiceEdicao == -1) {
        alunos.push(aluno);
    } else {
        alunos[indiceEdicao] = aluno;
    }

    mostrarAlunos();
    limparFormulario();
};

// Colocar os dados do aluno no formulário
function editarAluno(i) {
    document.getElementById("nome").value = alunos[i].nome;
    document.getElementById("email").value = alunos[i].email;
    document.getElementById("matricula").value = alunos[i].matricula;
    selectTurma.value = alunos[i].turma;

    indiceEdicao = i;
    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir um aluno
function excluirAluno(i) {
    if (confirm("Deseja excluir este aluno?")) {
        alunos.splice(i, 1);
        mostrarAlunos();
        limparFormulario();
    }
}

// Limpar o formulário
function limparFormulario() {
    formulario.reset();
    indiceEdicao = -1;
    document.getElementById("salvar").textContent = "Salvar";
}

// Mostrar os dados quando abrir a página
mostrarTurmas();
mostrarAlunos();