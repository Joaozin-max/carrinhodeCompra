let totalGeral = 0;
limpar();

function adicionar() {

    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;

    //calculo valores
    let calculoValores = valorUnitario * quantidade;

    //adicionar no carinho
    let listaCarrinho = document.getElementById('lista-produtos');
    listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${calculoValores}</span>
        </section>`;

    //valores carrinho
    totalGeral = totalGeral + calculoValores;
    let valoresCarrinho = document.getElementById('valor-total');
    valoresCarrinho.textContent = `R$${totalGeral}`;
    document.getElementById('quantidade').value = '0';
}



function limpar() {
totalGeral = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').textContent = 'R$ 0';

}