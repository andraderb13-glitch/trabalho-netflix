// ==========================================
// SEU CÓDIGO ORIGINAL DO CARRINHO (PRESERVADO)
// ==========================================
const botoesAdicionar = document.querySelectorAll(".btn-adicionar");
const listaCarrinhoHTML = document.getElementById("lista-carrinho");
const valorTotalElemento = document.getElementById("valor-total");
const btnFinalizar = document.getElementById("btn-finalizar");

let carrinho = [];

function atualizarTotal() {
    let total = 0;
    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
    });
    // Formata o valor de forma profissional para Real (R$)
    valorTotalElemento.innerText = total.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' });
}

function renderizarCarrinho() {
    listaCarrinhoHTML.innerHTML = "";

    carrinho.forEach((item, index) => {
        const li = document.createElement("li");
        li.classList.add("item-selecionado");

        li.innerHTML = `
            <span><strong>${item.quantidade}x</strong> ${item.nome}</span>
            <span class="preco-carrinho">${(item.preco * item.quantidade).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })}</span>
            <button class="btn-remover" data-index="${index}" title="Remover uma unidade">
                <i class="bi bi-trash"></i> X
            </button>
        `;

        listaCarrinhoHTML.appendChild(li);
    });

    atualizarTotal();
}

// Escuta o clique nos botões de adicionar produto
botoesAdicionar.forEach(botao => {
    botao.addEventListener("click", () => {
        const nome = botao.getAttribute("data-nome");
        const preco = parseFloat(botao.getAttribute("data-preco"));

        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({ nome, preco, quantidade: 1 });
        }

        renderizarCarrinho();
    });
});

// Escuta o clique para remover itens do carrinho (botão da lixeira)
listaCarrinhoHTML.addEventListener("click", (event) => {
    const botaoRemover = event.target.closest(".btn-remover");

    if (botaoRemover) {
        const index = parseInt(botaoRemover.getAttribute("data-index"));

        if (carrinho[index].quantidade > 1) {
            carrinho[index].quantidade--;
        } else {
            carrinho.splice(index, 1);
        }

        renderizarCarrinho();
    }
});

// Validação do botão finalizar compra
btnFinalizar.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione produtos antes de finalizar.");
    } else {
        alert("Compra realizada com sucesso! Obrigado por comprar na Fakeflix Loja :)");
        carrinho = [];
        renderizarCarrinho();
    }
});


// =================================================================
// NOVO: CONEXÃO COM O PERFIL LOGADO DO LOCALSTORAGE
// =================================================================
// Executa automaticamente quando a página da lojinha abre no navegador
document.addEventListener("DOMContentLoaded", function() {
    // 1. Busca o nome do perfil que foi clicado lá na tela Home
    const usuarioAtivo = localStorage.getItem("usuarioLogado");
    
    // 2. Procura a tag <h2> onde o nome deve aparecer
    const campoTexto = document.getElementById("boas-vindas-usuario");

    // 3. Injeta o nome do perfil dinamicamente na interface
    if (usuarioAtivo && campoTexto) {
        campoTexto.innerText = `Olá, ${usuarioAtivo}!`;
    } else if (campoTexto) {
        campoTexto.innerText = "Olá, Visitante!";
    }
    
    // Inicializa seu carrinho original limpando resíduos visuais
    renderizarCarrinho();
});
