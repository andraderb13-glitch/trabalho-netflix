let avatarSelecionadoCaminho = "logoandusers/drag2.webp";
let usuarioTentandoLogin = null;
document.addEventListener("DOMContentLoaded", function () {
    renderizarUsuarios();
});
// ============================================================
// SELEÇÃO DE AVATAR
// ============================================================
function selecionarAvatar(elementoImagem) {
    const opcoes = document.querySelectorAll(".avatar-opcao");
    opcoes.forEach(function (img) {
        img.classList.remove("selecionado");
    });

    elementoImagem.classList.add("selecionado");
    avatarSelecionadoCaminho =
        elementoImagem.getAttribute("src");
}
// ============================================================
// CADASTRO DE NOVO USUÁRIO
// ============================================================
function salvarNovoUsuario() {

    const nome =
        document.getElementById("nome-cadastro").value.trim();

    const email =
        document.getElementById("email-cadastro").value.trim();

    const senha =
        document.getElementById("senha-cadastro").value.trim();

    if (nome === "" || email === "" || senha === "")
    {

        mostrarModal(
            "Cadastro",
            "Por favor, preencha todos os campos do cadastro.",
            "erro"
        );

        return;
    }

    let listaUsuarios =
        JSON.parse(
            localStorage.getItem("usuariosFakeflix")
        ) || [];


    const emailJaExiste =
        listaUsuarios.some(function (usuario) {

            return usuario.email.toLowerCase() === email.toLowerCase();

        });


    if (emailJaExiste) {

        mostrarModal(
            "E-mail já cadastrado",
            "Este e-mail já está sendo utilizado por outro perfil.",
            "erro"
        );

        return;
    }

    const novoUsuario = {

        nome: nome,

        email: email,

        senha: senha,

        avatar: avatarSelecionadoCaminho,

        personalizacao: {

            moldura: "nenhuma",

            tema: "padrao",

            selo: ""

        }

    };

    listaUsuarios.push(novoUsuario);


    localStorage.setItem(
        "usuariosFakeflix",
        JSON.stringify(listaUsuarios)
    );


    document.getElementById("nome-cadastro").value = "";


    document.getElementById("email-cadastro").value = "";


    document.getElementById("senha-cadastro").value = "";


    avatarSelecionadoCaminho =
        "logoandusers/drag2.webp";


    const avatares =
        document.querySelectorAll(".avatar-opcao");


    avatares.forEach(function (avatar, index) 
    {
        avatar.classList.remove("selecionado");

        if (index === 0) 
        {
            avatar.classList.add("selecionado");

        }

    });

    renderizarUsuarios();

    mostrarModal(
        "Perfil criado!",
        "Seu novo perfil foi criado com sucesso.",
        "sucesso"
    );

}
// ============================================================
// RENDERIZAÇÃO DOS PERFIS
// ============================================================

function renderizarUsuarios() 
{

    const ulLista =
        document.getElementById("lista-usuarios");
    
        ulLista.innerHTML = "";

    let listaUsuarios =
        JSON.parse(
            localStorage.getItem("usuariosFakeflix")
        ) || [];

    listaUsuarios.forEach(function (usuario, index) 
    {

        const li =
            document.createElement("li");

        li.classList.add("perfil-item");

        const botaoPerfil =
            document.createElement("button");

        botaoPerfil.classList.add("botao-perfil");

        botaoPerfil.onclick = function () 
        {

            prepararLogin(usuario);

        };

        const imagemAvatar =
            document.createElement("img");
        
            imagemAvatar.src = usuario.avatar;

            imagemAvatar.alt =
            "Avatar de " + usuario.nome;
       
            imagemAvatar.classList.add("avatar-perfil");

        if (usuario.personalizacao) 
        {

            if (usuario.personalizacao.moldura) {

                imagemAvatar.classList.add(
                    "moldura-" +
                    usuario.personalizacao.moldura
                );

            }

        }

        const nomePerfil =
            document.createElement("p");
        
            nomePerfil.innerText =
            usuario.nome;
        nomePerfil.classList.add("nome-perfil");

        botaoPerfil.appendChild(imagemAvatar);

        botaoPerfil.appendChild(nomePerfil);

        const botaoExcluir =
            document.createElement("button");

        botaoExcluir.innerText =
            "Excluir";

        botaoExcluir.classList.add(
            "btn-excluir"
        );

        botaoExcluir.onclick = function (evento)
        {

            evento.stopPropagation();

            solicitarExclusao(index);

        };

        li.appendChild(botaoPerfil);

        li.appendChild(botaoExcluir);

        ulLista.appendChild(li);

    });

}
// ============================================================
// SISTEMA DE EXCLUSÃO COM SENHA
// ============================================================

function solicitarExclusao(posicaoNoArray) 
{

    const modal =
        document.getElementById("modal-notificacao");

    const titulo =
        document.getElementById("modal-titulo");

    const mensagem =
        document.getElementById("modal-mensagem");

    const acoes =
        document.getElementById("modal-acoes");

    titulo.innerText =
        "Excluir perfil";

    mensagem.innerText =
        "Digite a senha de exclusão para continuar.";

    acoes.innerHTML = "";

    const campoSenha =
        document.createElement("input");

    campoSenha.type =
        "password";

    campoSenha.placeholder =
        "Senha de exclusão";

    campoSenha.classList.add(
        "campo-modal"
    );

    acoes.appendChild(campoSenha);

    const botaoConfirmar =
        document.createElement("button");

    botaoConfirmar.innerText =
        "Excluir perfil";

    botaoConfirmar.classList.add(
        "btn-modal-perigo"
    );

    botaoConfirmar.onclick = function () 
    {

    const listaUsuarios =
    JSON.parse(
        localStorage.getItem("usuariosFakeflix")
    ) || [];


    const usuario =
    listaUsuarios[posicaoNoArray];


    if (
    usuario &&
   
    campoSenha.value === usuario.senha)
    {
    fecharModal();

    excluirUsuario(posicaoNoArray);

    } 
    else 
    {

        mostrarModal
        (
        "Senha incorreta",
        "A senha informada não corresponde à senha deste perfil.",
        "erro"
        );

    }
    };

    const botaoCancelar =
        document.createElement("button");

    botaoCancelar.innerText =
        "Cancelar";

    botaoCancelar.classList.add(
        "btn-modal-cancelar"
    );

    botaoCancelar.onclick =
        fecharModal;

    acoes.appendChild(botaoConfirmar);

    acoes.appendChild(botaoCancelar);

    modal.classList.add("ativo");

    campoSenha.focus();

}

// ============================================================
// EXCLUSÃO DO USUÁRIO
// ============================================================

function excluirUsuario(posicaoNoArray) {

    let listaUsuarios =
        JSON.parse(
            localStorage.getItem("usuariosFakeflix")
        ) || [];

    const usuarioExcluido =
        listaUsuarios[posicaoNoArray];

    if (!usuarioExcluido) 
        {

        mostrarModal(
            "Erro",
            "Não foi possível encontrar esse perfil.",
            "erro"
        );

        return;

    }

    listaUsuarios.splice(
        posicaoNoArray,
        1
    );
    localStorage.setItem(
        "usuariosFakeflix",
        JSON.stringify(listaUsuarios)
    );

    if (
        localStorage.getItem("usuarioLogado") ===
        usuarioExcluido.nome
    ) 
    {
        localStorage.removeItem("usuarioLogado");
    }

    renderizarUsuarios();

    mostrarModal(
        "Perfil excluído",
        "O perfil foi removido com sucesso.",
        "sucesso"
    );

}
// ============================================================
// PREPARAR LOGIN
// ============================================================

function prepararLogin(usuario) 
{
    usuarioTentandoLogin = usuario;

    document.getElementById(
        "secao-cadastro"
    ).style.display = "none";

    document.getElementById(
        "secao-login"
    ).style.display = "flex";

    document.getElementById(
        "nome-perfil-login"
    ).innerText =
        `Perfil: ${usuario.nome}`;

    const msgErro =
        document.getElementById(
            "mensagem-erro-login"
        );

    msgErro.innerText = "";

    msgErro.style.display = "none";

    document.getElementById(
        "senha-login"
    ).value = "";

    document.getElementById(
        "senha-login"
    ).focus();

}

// ============================================================
// VALIDAR LOGIN
// ============================================================

function validarAcessoLogin() 
{

    const senhaDigitada =
        document.getElementById(
            "senha-login"
        ).value.trim();

    const msgErro =
        document.getElementById(
            "mensagem-erro-login"
        );

    if (
        usuarioTentandoLogin &&
        usuarioTentandoLogin.senha === senhaDigitada
    ) {

        localStorage.setItem(
            "usuarioLogado",
            usuarioTentandoLogin.nome
        );


        window.location.href =
            "lojinha.html";


    } 
    else 
    {

        msgErro.innerText =
            "Senha incorreta! Tente novamente.";

        msgErro.style.display =
            "block";

    }

}

// ============================================================
// CANCELAR LOGIN
// ============================================================

function cancelarLogin() 
{

    document.getElementById(
        "secao-cadastro"
    ).style.display = "flex";

    document.getElementById(
        "secao-login"
    ).style.display = "none";

    usuarioTentandoLogin = null;

}
// ============================================================
// SISTEMA DE MODAL / POP-UP
// ============================================================

function mostrarModal(titulo, mensagem, tipo) 
{

    const modal =
        document.getElementById(
            "modal-notificacao"
        );

    const tituloElemento =
        document.getElementById(
            "modal-titulo"
        );

    const mensagemElemento =
        document.getElementById(
            "modal-mensagem"
        );

    const acoes =
        document.getElementById(
            "modal-acoes"
        );

    tituloElemento.innerText =
        titulo;

    mensagemElemento.innerText =
        mensagem;

    acoes.innerHTML = "";

    const botaoOK =
        document.createElement("button");

    botaoOK.innerText =
        "OK";

    botaoOK.classList.add(
        "btn-modal-ok"
    );

    botaoOK.onclick =
        fecharModal;

    acoes.appendChild(botaoOK);

    modal.classList.add("ativo");

}
// ============================================================
// FECHAR MODAL
// ============================================================

function fecharModal() 
{
    const modal =
        document.getElementById(
            "modal-notificacao"
        );

    modal.classList.remove("ativo");

}