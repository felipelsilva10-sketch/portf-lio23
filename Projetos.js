// Alunos de exemplo para o campo de seleção
let alunos = ["João Silva", "Maria Souza"];

// Lista de projetos de exemplo
let projetos = [
    { titulo: "Meu primeiro site", aluno: "João Silva", tecnologias: "HTML e CSS", link: "", descricao: "Um site criado durante as aulas." }
];

let indiceEdicao = -1;

let formulario = document.getElementById("form-projeto");
let lista = document.getElementById("lista-projetos");
let selectAluno = document.getElementById("aluno");

// Mostrar os alunos no campo de seleção
function mostrarAlunos() {
    selectAluno.innerHTML = '<option value="">Selecione um aluno</option>';

    for (let i = 0; i < alunos.length; i++) {
        let opcao = document.createElement("option");
        opcao.value = alunos[i];
        opcao.textContent = alunos[i];
        selectAluno.appendChild(opcao);
    }
}

// Mostrar os projetos na tela
function mostrarProjetos() {
    lista.innerHTML = "";

    for (let i = 0; i < projetos.length; i++) {
        let projeto = projetos[i];

        let card = document.createElement("div");
        card.className = "projeto";

        card.innerHTML =
            "<h3>" + projeto.titulo + "</h3>" +
            "<p>Aluno: " + projeto.aluno + "</p>" +
            "<p>Tecnologias: " + projeto.tecnologias + "</p>" +
            "<p>" + projeto.descricao + "</p>";

        if (projeto.link != "") {
            let link = document.createElement("a");
            link.href = projeto.link;
            link.target = "_blank";
            link.textContent = "Abrir projeto";
            card.appendChild(link);
        }

        let editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = function() {
            editarProjeto(i);
        };

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.onclick = function() {
            excluirProjeto(i);
        };

        card.appendChild(editar);
        card.appendChild(excluir);
        lista.appendChild(card);
    }
}

// Cadastrar ou atualizar um projeto
formulario.onsubmit = function(event) {
    event.preventDefault();

    let projeto = {
        titulo: document.getElementById("titulo").value,
        aluno: selectAluno.value,
        tecnologias: document.getElementById("tecnologias").value,
        link: document.getElementById("link").value,
        descricao: document.getElementById("descricao").value
    };

    if (indiceEdicao == -1) {
        projetos.push(projeto);
    } else {
        projetos[indiceEdicao] = projeto;
    }

    mostrarProjetos();
    limparFormulario();
};

// Colocar os dados do projeto no formulário
function editarProjeto(i) {
    document.getElementById("titulo").value = projetos[i].titulo;
    selectAluno.value = projetos[i].aluno;
    document.getElementById("tecnologias").value = projetos[i].tecnologias;
    document.getElementById("link").value = projetos[i].link;
    document.getElementById("descricao").value = projetos[i].descricao;

    indiceEdicao = i;
    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir um projeto
function excluirProjeto(i) {
    if (confirm("Deseja excluir este projeto?")) {
        projetos.splice(i, 1);
        mostrarProjetos();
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
mostrarAlunos();
mostrarProjetos();