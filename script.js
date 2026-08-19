const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const listaCarrinho = document.getElementById('lista-carrinho');
const valorTotalElemento = document.getElementById('valor-total');

let carrinho = [];

function atualizarTotal() {
    let total = 0;
    carrinho.forEach(item => {
        total += item.preco;
    });
    valorTotalElemento.innerText = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' , color: 'red'});
}

function renderizarCarrinho() {
    listaCarrinho.innerHTML = '';

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('item-selecionado');

        li.innerHTML = `
            <div class="info-produto">
                <span>${item.nome}</span>
                <span class="preco-carrinho">${item.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
           <button class="btn-remover" data-index="${index}" title="Remover produto">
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

        carrinho.push({ nome, preco });

        renderizarCarrinho();
    });
});

listaCarrinho.addEventListener('click', (event) => {
    const botaoRemover = event.target.closest('.btn-remover');
    
    if (botaoRemover) {
        const index = botaoRemover.getAttribute('data-index');
        
        carrinho.splice(index, 1);
        
        renderizarCarrinho();
    }
});
