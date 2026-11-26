let alunos = JSON.parse(localStorage.getItem("alunos")) || [
    { nome: "Nome do Aluno 1", projetos: 6 },
    { nome: "Nome do Aluno 2", projetos: 8 },
    { nome: "Nome do Aluno 3", projetos: 7 },
    { nome: "Nome do Aluno 4", projetos: 10 }
];

let projetosSalvos = localStorage.getItem("projetos");

let projetos = projetosSalvos ? JSON.parse(projetosSalvos) : [];

let indiceEdicao = -1;

const formulario = document.getElementById("form-projeto");
const lista = document.getElementById("lista-projetos");
const selectAluno = document.getElementById("aluno");



function mostrarAlunos() {
    selectAluno.innerHTML = "";

    for (let i = 0; i < alunos.length; i++) {
        let opcao = document.createElement("option");

        opcao.value = alunos[i].nome;
        opcao.textContent = alunos[i].nome;

        selectAluno.appendChild(opcao);
    }
}



function contarProjetos(nome) {
    let quantidade = 0;

    for (let i = 0; i < projetos.length; i++) {
        if (projetos[i].aluno == nome) {
            quantidade++;
        }
    }

    return quantidade;
}


function mostrarProjetos() {
    lista.innerHTML = "";
    lista.className = "lista-projetos";

    for (let i = 0; i < projetos.length; i++) {

        let projeto = projetos[i];

        let card = document.createElement("div");
        card.className = "projeto";

        let titulo = document.createElement("h3");
        titulo.textContent = projeto.titulo;

        let aluno = document.createElement("p");
        aluno.textContent = "Aluno: " + projeto.aluno;

        let tecnologias = document.createElement("p");
        tecnologias.textContent = "Tecnologias: " + projeto.tecnologias;

        let midia = document.createElement("p");

        midia.textContent = "Mídia: " +
            (projeto.midia && projeto.midia.tipo ? projeto.midia.tipo : "Não enviada");

        card.append(titulo, aluno, tecnologias, midia);



        if (projeto.midia && projeto.midia.dados) {

            let arquivo;

            if (projeto.midia.tipo.startsWith("image/")) {
                arquivo = document.createElement("img");
            } else {
                arquivo = document.createElement("video");
                arquivo.controls = true;
            }

            arquivo.src = projeto.midia.dados;

            card.appendChild(arquivo);
        }

       

        if (projeto.link) {
            let link = document.createElement("a");

            link.href = projeto.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Abrir projeto";
            link.className = "link-projeto";

            card.appendChild(link);
        }

        let descricao = document.createElement("p");
        descricao.textContent = projeto.descricao;

        card.appendChild(descricao);

        let acoes = document.createElement("div");
        acoes.className = "acoes";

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

        acoes.append(editar, excluir);
        card.appendChild(acoes);

        lista.appendChild(card);
    }
}



formulario.onsubmit = function(event) {
    event.preventDefault();

    let nomeAluno = selectAluno.value;

    if (contarProjetos(nomeAluno) >= 10 &&
        (indiceEdicao == -1 || projetos[indiceEdicao].aluno != nomeAluno)) {

        alert("Este aluno já possui 10 projetos!");

        return;
    }

    let arquivo = document.getElementById("midia").files[0];

    let projeto = {
        titulo: document.getElementById("titulo").value,
        aluno: nomeAluno,
        tecnologias: document.getElementById("tecnologias").value,
        link: document.getElementById("link").value,
        descricao: document.getElementById("descricao").value
    };

    if (arquivo) {

        if (arquivo.size > 1024 * 1024) {
            alert("O arquivo deve ter no máximo 1 MB!");
            return;
        }

        let leitor = new FileReader();

        leitor.onload = function() {

            projeto.midia = {
                nome: arquivo.name,
                tipo: arquivo.type,
                dados: leitor.result
            };

            finalizarCadastro(projeto);
        };

        leitor.readAsDataURL(arquivo);

    } else {

        if (indiceEdicao != -1) {
            projeto.midia = projetos[indiceEdicao].midia;
        } else {
            projeto.midia = {
                nome: "",
                tipo: "",
                dados: ""
            };
        }

        finalizarCadastro(projeto);
    }
};



function finalizarCadastro(projeto) {

    if (indiceEdicao == -1) {
        projetos.push(projeto);
    } else {
        projetos[indiceEdicao] = projeto;
    }

    salvarDados();
    mostrarProjetos();
    limparFormulario();
}



function editarProjeto(i) {

    document.getElementById("titulo").value = projetos[i].titulo;
    selectAluno.value = projetos[i].aluno;
    document.getElementById("tecnologias").value = projetos[i].tecnologias;
    document.getElementById("link").value = projetos[i].link;
    document.getElementById("descricao").value = projetos[i].descricao;

    indiceEdicao = i;

    document.getElementById("salvar").textContent = "Atualizar";
}



function excluirProjeto(i) {

    if (confirm("Deseja excluir este projeto?")) {

        projetos.splice(i, 1);

        salvarDados();
        mostrarProjetos();
        limparFormulario();
    }
}



function limparFormulario() {

    formulario.reset();

    indiceEdicao = -1;

    document.getElementById("salvar").textContent = "Salvar";
}



function salvarDados() {

    localStorage.setItem("projetos", JSON.stringify(projetos));

    for (let i = 0; i < alunos.length; i++) {
        alunos[i].projetos = contarProjetos(alunos[i].nome);
    }

    localStorage.setItem("alunos", JSON.stringify(alunos));
}

// Iniciar página

mostrarAlunos();
mostrarProjetos();