let avatarSelecionadoCaminho = "logoandusers/drag2.webp";
let usuarioTentandoLogin = null;

document.addEventListener("DOMContentLoaded", function() {
    renderizarUsuarios();
});

function selecionarAvatar(elementoImagem) {
    const opcoes = document.querySelectorAll(".avatar-opcao");
    opcoes.forEach(img => img.style.borderColor = "transparent");
    elementoImagem.style.borderColor = "#E50914";
    avatarSelecionadoCaminho = elementoImagem.getAttribute("src");
}

function salvarNovoUsuario() {
    const nome = document.getElementById("nome-cadastro").value.trim();
    const email = document.getElementById("email-cadastro").value.trim();
    const senha = document.getElementById("senha-cadastro").value.trim();

    if (nome === "" || email === "" || senha === "") {
        alert("Por favor, preencha todos os campos do cadastro!");
        return;
    }

    let listaUsuarios = JSON.parse(localStorage.getItem("usuariosFakeflix")) || [];

    const novoUsuario = {
        nome: nome,
        email: email,
        senha: senha,
        avatar: avatarSelecionadoCaminho
    };

    listaUsuarios.push(novoUsuario);
    localStorage.setItem("usuariosFakeflix", JSON.stringify(listaUsuarios));

    document.getElementById("nome-cadastro").value = "";
    document.getElementById("email-cadastro").value = "";
    document.getElementById("senha-cadastro").value = "";

    renderizarUsuarios();
}

// MUDANÇA: RENDERIZAÇÃO DOS PERFIS ATUALIZADA PARA INCLUIR O BOTÃO DE EXCLUSÃO
function renderizarUsuarios() {
    const ulLista = document.getElementById("lista-usuarios");
    ulLista.innerHTML = "";

    let listaUsuarios = JSON.parse(localStorage.getItem("usuariosFakeflix")) || [];

    // O parâmetro 'index' serve para sabermos a posição exata do perfil no array do localStorage
    listaUsuarios.forEach(function(usuario, index) {
        const li = document.createElement("li");
        
        // Alinha os elementos na vertical (Foto/Nome em cima, Botão Excluir embaixo)
        li.style.display = "flex";
        li.style.flexDirection = "column";
        li.style.alignItems = "center";

        // Botão principal do perfil (foto e nome)
        const botaoPerfil = document.createElement("button");
        botaoPerfil.onclick = function() {
            prepararLogin(usuario);
        };
        botaoPerfil.innerHTML = `<img src="${usuario.avatar}" alt="foto"><p>${usuario.nome}</p>`;
        
        // MUDANÇA: Criação do botão exclusivo de exclusão para este perfil
        const botaoExcluir = document.createElement("button");
        botaoExcluir.innerText = "Excluir";
        
        // Aplica estilos visuais rápidos para deixar o botão menor e discreto abaixo do perfil
        botaoExcluir.style.backgroundColor = "transparent";
        botaoExcluir.style.color = "#ff3333";
        botaoExcluir.style.fontSize = "12px";
        botaoExcluir.style.marginTop = "5px";
        botaoExcluir.style.padding = "2px 8px";
        botaoExcluir.style.border = "1px solid #ff3333";
        
        // Define o evento de clique chamando a função de deletar passando a posição do índice
        botaoExcluir.onclick = function(evento) {
            // Evita disparar o clique do botão de login acidentalmente
            evento.stopPropagation(); 
            excluirUsuario(index);
        };

        // Insere as tags na árvore DOM do HTML
        li.appendChild(botaoPerfil);
        li.appendChild(botaoExcluir);
        ulLista.appendChild(li);
    });
}

// MUDANÇA: NOVA FUNÇÃO PARA EXCLUIR O USUÁRIO DO LOCALSTORAGE
function excluirUsuario(posicaoNoArray) {
    // Caixa de confirmação nativa do navegador para evitar deleções por engano
    const confirmar = confirm("Tem certeza que deseja deletar este perfil permanentemente?");
    
    if (confirmar) {
        let listaUsuarios = JSON.parse(localStorage.getItem("usuariosFakeflix")) || [];
        
        // Remove 1 item a partir da posição informada pelo index
        listaUsuarios.splice(posicaoNoArray, 1);
        
        // Devolve o array atualizado (agora menor) para o banco temporário
        localStorage.setItem("usuariosFakeflix", JSON.stringify(listaUsuarios));
        
        // Atualiza os perfis visíveis na tela
        renderizarUsuarios();
    }
}

function prepararLogin(usuario) {
    usuarioTentandoLogin = usuario;
    document.getElementById("secao-cadastro").style.display = "none";
    document.getElementById("secao-login").style.display = "flex";
    document.getElementById("nome-perfil-login").innerText = `Perfil: ${usuario.nome}`;
    
    const msgErro = document.getElementById("mensagem-erro-login");
    msgErro.style.display = "none";
    document.getElementById("senha-login").value = "";
}

function validarAcessoLogin() {
    const senhaDigitada = document.getElementById("senha-login").value.trim();
    const msgErro = document.getElementById("mensagem-erro-login");

    if (usuarioTentandoLogin && usuarioTentandoLogin.senha === senhaDigitada) {
        localStorage.setItem("usuarioLogado", usuarioTentandoLogin.nome);
        window.location.href = "lojinha.html";
    } else {
        msgErro.innerText = "Senha incorreta! Tente novamente.";
        msgErro.style.display = "block";
    }
}

function cancelarLogin() {
    document.getElementById("secao-cadastro").style.display = "flex";
    document.getElementById("secao-login").style.display = "none";
    usuarioTentandoLogin = null;
}
