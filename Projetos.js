// Buscar os alunos cadastrados

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

// Buscar os projetos cadastrados

let projetos = JSON.parse(localStorage.getItem("projetos")) || [];

let indiceEdicao = -1;

const formulario = document.getElementById("form-projeto");
const lista = document.getElementById("lista-projetos");
const selectAluno = document.getElementById("aluno");

// Criar IDs para alunos antigos que ainda não possuem ID

for (let i = 0; i < alunos.length; i++) {

    if (!alunos[i].id) {
        alunos[i].id = Date.now() + i;
    }
}

// Atualizar projetos antigos para usar o ID do aluno

for (let i = 0; i < projetos.length; i++) {

    if (!projetos[i].id) {
        projetos[i].id = Date.now() + 1000 + i;
    }

    if (projetos[i].alunoId == null && projetos[i].aluno) {

        for (let j = 0; j < alunos.length; j++) {

            if (projetos[i].aluno == alunos[j].nome) {
                projetos[i].alunoId = alunos[j].id;
            }
        }
    }
}

// Mostrar os alunos no campo de seleção

function mostrarAlunos() {

    selectAluno.innerHTML = "";

    let primeiraOpcao = document.createElement("option");
    primeiraOpcao.value = "";
    primeiraOpcao.textContent = "Selecione um aluno";

    selectAluno.appendChild(primeiraOpcao);

    for (let i = 0; i < alunos.length; i++) {

        let opcao = document.createElement("option");

        opcao.value = alunos[i].id;
        opcao.textContent = alunos[i].nome;

        selectAluno.appendChild(opcao);
    }
}

// Encontrar o nome do aluno pelo ID

function nomeDoAluno(id) {

    for (let i = 0; i < alunos.length; i++) {

        if (alunos[i].id == id) {
            return alunos[i].nome;
        }
    }

    return "Aluno não encontrado";
}

// Contar quantos projetos cada aluno possui

function contarProjetos(alunoId) {

    let quantidade = 0;

    for (let i = 0; i < projetos.length; i++) {

        if (projetos[i].alunoId == alunoId) {
            quantidade++;
        }
    }

    return quantidade;
}

// Mostrar os projetos cadastrados

function mostrarProjetos() {

    lista.innerHTML = "";
    lista.className = "lista-projetos";

    if (projetos.length == 0) {

        let mensagem = document.createElement("p");
        mensagem.textContent = "Nenhum projeto cadastrado.";

        lista.appendChild(mensagem);
    }

    for (let i = 0; i < projetos.length; i++) {

        let projeto = projetos[i];

        let card = document.createElement("div");
        card.className = "projeto";

        let titulo = document.createElement("h3");
        titulo.textContent = projeto.titulo;

        let aluno = document.createElement("p");
        aluno.textContent = "Aluno: " + nomeDoAluno(projeto.alunoId);

        let tecnologias = document.createElement("p");
        tecnologias.textContent = "Tecnologias: " + projeto.tecnologias;

        let descricao = document.createElement("p");
        descricao.textContent = projeto.descricao;

        card.append(titulo, aluno, tecnologias, descricao);

        // Mostrar imagem ou vídeo

        if (projeto.midia && projeto.midia.dados) {

            if (projeto.midia.tipo.startsWith("image/")) {

                let imagem = document.createElement("img");
                imagem.src = projeto.midia.dados;
                imagem.alt = projeto.titulo;

                card.appendChild(imagem);

            } else if (projeto.midia.tipo.startsWith("video/")) {

                let video = document.createElement("video");
                video.src = projeto.midia.dados;
                video.controls = true;

                card.appendChild(video);
            }

        } else {

            let midia = document.createElement("p");
            midia.textContent = "Mídia: Não enviada";

            card.appendChild(midia);
        }

        // Mostrar link de acesso

        if (projeto.link) {

            let link = document.createElement("a");

            link.href = projeto.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Abrir projeto";
            link.className = "link-projeto";

            card.appendChild(link);
        }

        // Botões de edição e exclusão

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

// Cadastrar ou atualizar projeto

formulario.onsubmit = function(event) {

    event.preventDefault();

    if (selectAluno.value == "") {

        alert("Selecione um aluno!");

        return;
    }

    let arquivo = document.getElementById("midia").files[0];

    let projeto = {

        id: indiceEdicao == -1
            ? Date.now()
            : projetos[indiceEdicao].id,

        titulo: document.getElementById("titulo").value,

        alunoId: Number(selectAluno.value),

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

        leitor.onerror = function() {

            alert("Não foi possível carregar o arquivo.");
        };

        leitor.readAsDataURL(arquivo);

    } else {

        if (indiceEdicao != -1) {

            projeto.midia = projetos[indiceEdicao].midia;

        } else {

            projeto.midia = null;
        }

        finalizarCadastro(projeto);
    }
};

// Finalizar cadastro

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

// Editar projeto

function editarProjeto(i) {

    document.getElementById("titulo").value = projetos[i].titulo;

    selectAluno.value = projetos[i].alunoId;

    document.getElementById("tecnologias").value = projetos[i].tecnologias;

    document.getElementById("link").value = projetos[i].link;

    document.getElementById("descricao").value = projetos[i].descricao;

    indiceEdicao = i;

    document.getElementById("salvar").textContent = "Atualizar";
}

// Excluir projeto

function excluirProjeto(i) {

    if (confirm("Deseja excluir este projeto?")) {

        projetos.splice(i, 1);

        salvarDados();
        mostrarProjetos();
        limparFormulario();
    }
}

// Limpar formulário

function limparFormulario() {

    formulario.reset();

    indiceEdicao = -1;

    document.getElementById("salvar").textContent = "Salvar";
}

// Salvar projetos e atualizar a quantidade de projetos dos alunos

function salvarDados() {

    for (let i = 0; i < alunos.length; i++) {

        alunos[i].projetos = contarProjetos(alunos[i].id);
    }

    try {

        localStorage.setItem("projetos", JSON.stringify(projetos));

        localStorage.setItem("alunos", JSON.stringify(alunos));

    } catch (erro) {

        alert("Não foi possível salvar. O armazenamento do navegador pode estar cheio.");
    }
}

// Iniciar página

salvarDados();
mostrarAlunos();
mostrarProjetos();