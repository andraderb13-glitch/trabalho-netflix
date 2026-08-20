const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const listaCarrinho = document.getElementById('lista-carrinho');
const valorTotalElemento = document.getElementById('valor-total');
const btnFinalizar = document.getElementById('btn-finalizar');

let carrinho = [];

function atualizarTotal() {
    let total = 0;
    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
    });
    valorTotalElemento.innerText = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderizarCarrinho() {
    listaCarrinho.innerHTML = '';

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('item-selecionado');

        
        li.innerHTML = `
            <div class="info-produto">
                <span><strong>${item.quantidade}x</strong> ${item.nome}</span>
                <span class="preco-carrinho">${(item.preco * item.quantidade).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
           <button class="btn-remover" data-index="${index}" title="Remover uma unidade">
                <i class="bi bi-trash"></i> X
            </button> 
        `;

        listaCarrinho.appendChild(li);
    });

    atualizarTotal();
}

botoesAdicionar.forEach(botao => {
    botao.addEventListener('click', () => {
        const nome = botao.getAttribute('data-nome');
        const preco = parseFloat(botao.getAttribute('data-preco'));

        
        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {
            itemExistente.quantidade += 1; 
        } else {
            carrinho.push({ nome, preco, quantidade: 1 }); 
        }

        renderizarCarrinho();
    });
});

listaCarrinho.addEventListener('click', (event) => {
    const botaoRemover = event.target.closest('.btn-remover');
    
    if (botaoRemover) {
        const index = parseInt(botaoRemover.getAttribute('data-index'));
        
        if (carrinho[index].quantidade > 1) {
            carrinho[index].quantidade -= 1; 
        } else {
            carrinho.splice(index, 1); 
        }
        
        renderizarCarrinho();
    }
});

btnFinalizar.addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione produtos antes de finalizar.");
    } else {
        alert("🎉 Compra realizada com sucesso! Obrigado por comprar na Fakeflix Loja.");
        carrinho = []; 
        renderizarCarrinho();
    }
});
