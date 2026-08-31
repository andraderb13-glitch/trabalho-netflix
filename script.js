document.addEventListener("DOMContentLoaded", function () {
    const botoesAdicionar = document.querySelectorAll(".btn-adicionar");
    const listaCarrinhoHTML = document.getElementById("lista-carrinho");
    const valorTotalElemento = document.getElementById("valor-total");
    const btnFinalizar = document.getElementById("btn-finalizar");
    let carrinho = [];

    // ========================================================
    // ATUALIZAR TOTAL
    // ========================================================

    function atualizarTotal() 
    {
        let total = 0;
        carrinho.forEach(function (item) 
        {
            total += item.preco * item.quantidade;

        });
        if (valorTotalElemento) {

            valorTotalElemento.innerText =
                total.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                });

        }
    }
    // ========================================================
    // RENDERIZAR CARRINHO
    // ========================================================

    function renderizarCarrinho() 
    {

        if (!listaCarrinhoHTML) {
            return;
        }

        listaCarrinhoHTML.innerHTML = "";
        carrinho.forEach(function (item, index) 
        {

            const li = document.createElement("li");

            li.classList.add("item-selecionado");

            li.innerHTML = `
                <span>
                    <strong>${item.quantidade}x</strong>
                    ${item.nome}
                </span>

                <span class="preco-carrinho">
                    ${(item.preco * item.quantidade).toLocaleString(
                "pt-BR",
                {
                    style: "currency",
                    currency: "BRL"
                }
            )}
                </span>

                <button
                    class="btn-remover"
                    data-index="${index}"
                    title="Remover uma unidade">
                    X
                </button>
            `;

            listaCarrinhoHTML.appendChild(li);

        });

        atualizarTotal();
    }

    // ========================================================
    // ADICIONAR PRODUTOS
    // ========================================================

    botoesAdicionar.forEach(function (botao) 
    {

        botao.addEventListener("click", function (event) 
        {
            event.preventDefault();

            const nome = botao.getAttribute("data-nome");

            const preco = parseFloat(
                botao.getAttribute("data-preco")
            );
            const itemExistente = carrinho.find(function (item) {

                return item.nome === nome;

            });

            if (itemExistente) {

                itemExistente.quantidade++;

            }

            else {

                carrinho.push({
                    nome: nome,
                    preco: preco,
                    quantidade: 1
                });

            }

            renderizarCarrinho();

        });

    });

    // ========================================================
    // REMOVER PRODUTOS
    // ========================================================

    if (listaCarrinhoHTML) 
    {

        listaCarrinhoHTML.addEventListener("click", function (event) 
        {
            const botaoRemover =
                event.target.closest(".btn-remover");

            if (!botaoRemover) {
                return;
            }

            const index = parseInt(
                botaoRemover.getAttribute("data-index")
            );

            if (!carrinho[index]) {
                return;
            }

            if (carrinho[index].quantidade > 1) {

                carrinho[index].quantidade--;

            }

            else {

                carrinho.splice(index, 1);

            }

            renderizarCarrinho();

        });

    }
// ========================================================
// FINALIZAR COMPRA
// ========================================================

if (btnFinalizar) {

    btnFinalizar.addEventListener(
        "click",
        function () 
        {

            if (carrinho.length === 0) {

                mostrarPopup(
                    "Carrinho vazio 🛒",
                    "Adicione algum produto antes de finalizar a compra."
                );

                return;
            }

            let totalCompra = 0;

            carrinho.forEach(function (item) 
            {

                totalCompra +=
                    item.preco * item.quantidade;

            });

            const valorFakeCoins =
                Math.round(totalCompra);

            const pagamentoAprovado =
                descontarMoedas(valorFakeCoins);


            if (!pagamentoAprovado) {

                return;

            }


            mostrarPopup(
                "Compra realizada! 🎉",
                `Você gastou ${valorFakeCoins} FakeCoins. Obrigado por comprar na Fakeflix!`
            );

            carrinho = [];


            renderizarCarrinho();

        }
    );

}
    // ========================================================
    // USUÁRIO LOGADO
    // ========================================================
    const usuarioAtivo =
        localStorage.getItem("usuarioLogado");

    const campoTexto =
        document.getElementById("boas-vindas-usuario");

    if (usuarioAtivo && campoTexto) {

        campoTexto.innerText =
            `Olá, ${usuarioAtivo}!`;

    }

    else if (campoTexto) {

        campoTexto.innerText =
            "Olá, Visitante!";

    }


    // ========================================================
    // INICIALIZAÇÃO
    // ========================================================

    renderizarCarrinho();

    // ========================================================
// SISTEMA DE FAKECOINS
// ========================================================

const usuarioAtual =
    localStorage.getItem("usuarioLogado");

const saldoElemento =
    document.getElementById("saldo-moedas");

const btnGanharMoedas =
    document.getElementById("btn-ganhar-moedas");

const jogoOverlay =
    document.getElementById("jogo-overlay");

const moedaJogo =
    document.getElementById("moeda-jogo");

const contadorJogo =
    document.getElementById("contador-jogo");

const fecharJogo =
    document.getElementById("fechar-jogo");

let acertosJogo = 0;

const acertosNecessarios = 10;

const recompensaJogo = 50;


// ========================================================
// FUNÇÃO PARA PEGAR A CHAVE DO SALDO
// ========================================================

function obterChaveSaldo() {

    return `saldoFakecoins_${usuarioAtual}`;
}

// ========================================================
// CARREGAR SALDO
// ========================================================

function carregarSaldo() {

    if (!usuarioAtual) {

        return 0;

    }
    const saldoSalvo =
        localStorage.getItem(obterChaveSaldo());

    return saldoSalvo ? parseInt(saldoSalvo) : 0;

}
// ========================================================
// MOSTRAR SALDO
// ========================================================

function atualizarSaldoMoedas() {

    if (!saldoElemento) {

        return;

    }

    const saldo = carregarSaldo();

    saldoElemento.innerText = saldo;

}
// ========================================================
// ADICIONAR MOEDAS
// ========================================================

function adicionarMoedas(quantidade) {

    const saldoAtual = carregarSaldo();

    const novoSaldo =
        saldoAtual + quantidade;

    localStorage.setItem(
        obterChaveSaldo(),
        novoSaldo
    );

    atualizarSaldoMoedas();

}

// ========================================================
// ABRIR JOGO
// ========================================================

if (btnGanharMoedas) {

    btnGanharMoedas.addEventListener(
        "click",
        function () {

            acertosJogo = 0;

            contadorJogo.innerText =
                `0 / ${acertosNecessarios}`;

            jogoOverlay.style.display = "flex";

            posicionarMoeda();

        }
    );

}

// ========================================================
// POSICIONAR MOEDA
// ========================================================

function posicionarMoeda() {

    const areaJogo =
        document.getElementById("area-jogo");

    if (!areaJogo || !moedaJogo) {

        return;

    }
    const limiteX =
        areaJogo.clientWidth - moedaJogo.offsetWidth;

    const limiteY =
        areaJogo.clientHeight - moedaJogo.offsetHeight;

    const novaPosicaoX =
        Math.floor(Math.random() * Math.max(limiteX, 1));

    const novaPosicaoY =
        Math.floor(Math.random() * Math.max(limiteY, 1));

    moedaJogo.style.left =
        `${novaPosicaoX}px`;

    moedaJogo.style.top =
        `${novaPosicaoY}px`;

}
// ========================================================
// CLICAR NA MOEDA
// ========================================================

if (moedaJogo) {

    moedaJogo.addEventListener(
        "click",
        function () {

            acertosJogo++;

            contadorJogo.innerText =
                `${acertosJogo} / ${acertosNecessarios}`;


            if (acertosJogo >= acertosNecessarios) {

                adicionarMoedas(recompensaJogo);

                jogoOverlay.style.display = "none";

                mostrarPopup(
                    "Parabéns! 🪙",
                    `Você ganhou ${recompensaJogo} FakeCoins!`
                );

                return;

            }

            posicionarMoeda();

        }
    );
}
// ========================================================
// FUNÇÃO PARA OBTER O SALDO ATUAL
// ========================================================

function obterSaldoAtual() {

    const usuarioAtual =
        localStorage.getItem("usuarioLogado");

    if (!usuarioAtual) {
        return 0;
    }

    const chaveSaldo =
        `saldoFakecoins_${usuarioAtual}`;

    const saldoSalvo =
        localStorage.getItem(chaveSaldo);

    return saldoSalvo
        ? parseInt(saldoSalvo)
        : 0;
}
// ========================================================
// DESCONTAR FAKECOINS
// ========================================================

function descontarMoedas(valorCompra) {

    const usuarioAtual =
        localStorage.getItem("usuarioLogado");

    if (!usuarioAtual) {

        mostrarPopup(
            "Erro",
            "Nenhum perfil está conectado."
        );

        return false;
    }

    const saldoAtual =
        obterSaldoAtual();

    if (saldoAtual < valorCompra) {

        mostrarPopup(
            "Saldo insuficiente 🪙",
            `Você possui ${saldoAtual} FakeCoins, mas precisa de ${valorCompra} FakeCoins.`
        );

        return false;
    }

    const novoSaldo =
        saldoAtual - valorCompra;

    const chaveSaldo =
        `saldoFakecoins_${usuarioAtual}`;

    localStorage.setItem(
        chaveSaldo,
        novoSaldo
    );

    atualizarSaldoMoedas();

    return true;
}
// ========================================================
// FECHAR JOGO
// ========================================================

if (fecharJogo) {

    fecharJogo.addEventListener(
        "click",
        function () {

            jogoOverlay.style.display = "none";

        }
    );

}

atualizarSaldoMoedas();
// ========================================================
// SISTEMA DE POP-UP
// ========================================================
const popupNotificacao =
    document.getElementById("popup-notificacao");

const popupTitulo =
    document.getElementById("popup-titulo");

const popupMensagem =
    document.getElementById("popup-mensagem");

const popupFechar =
    document.getElementById("popup-fechar");

// ========================================================
// MOSTRAR POP-UP
// ========================================================

function mostrarPopup(titulo, mensagem) {

    popupTitulo.innerText = titulo;

    popupMensagem.innerText = mensagem;

    popupNotificacao.style.display = "flex";

}
// ========================================================
// FECHAR POP-UP
// ========================================================

if (popupFechar) {

    popupFechar.addEventListener(
        "click",
        function () {

            popupNotificacao.style.display = "none";

        }
    );

}

});