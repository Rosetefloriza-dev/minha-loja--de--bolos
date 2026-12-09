console.log("Minha loja de bolos está funcionando!");
console.log("Bem-vindos à minha loja!");
let nomeBolo = "Bolo de Chocolate";

console.log(nomeBolo);
let precoBolo = 95;

console.log(precoBolo);
let preco = 95;
let quantidade = 3;
let despesas = 40;

let lucro = (preco * quantidade) - despesas;

console.log(lucro);


const botoes = document.querySelectorAll(".botao-pedido");

const carrinho = {};

const listaCarrinho = document.querySelector("#lista-carrinho");
const contadorCarrinho = document.querySelector("#contador-carrinho");
const botaoCarrinho = document.querySelector("#abrir-carrinho");

// Abrir e fechar o carrinho
botaoCarrinho.addEventListener("click", function() {
    listaCarrinho.hidden = !listaCarrinho.hidden;
});

// Formatar valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Atualizar o carrinho
function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    let totalItens = 0;
    let totalCompra = 0;

    for (let bolo in carrinho) {

        const item = document.createElement("li");

        const subtotal = carrinho[bolo].quantidade * carrinho[bolo].preco;

        totalItens += carrinho[bolo].quantidade;
        totalCompra += subtotal;

        const descricao = document.createElement("span");

        descricao.textContent =
            bolo + " - " +
            carrinho[bolo].quantidade + " unidade(s) - " +
            formatarMoeda(carrinho[bolo].preco) +
            " cada - Subtotal: " + formatarMoeda(subtotal);

        // Botão para diminuir a quantidade
        const botaoMenos = document.createElement("button");
        botaoMenos.textContent = "−";
        botaoMenos.type = "button";

        botaoMenos.addEventListener("click", function() {

            carrinho[bolo].quantidade--;

            if (carrinho[bolo].quantidade === 0) {
                delete carrinho[bolo];
            }

            atualizarCarrinho();
        });

        // Botão para aumentar a quantidade
        const botaoMais = document.createElement("button");
        botaoMais.textContent = "+";
        botaoMais.type = "button";

        botaoMais.addEventListener("click", function() {

            carrinho[bolo].quantidade++;

            atualizarCarrinho();
        });

        item.appendChild(descricao);
        item.appendChild(botaoMenos);
        item.appendChild(botaoMais);

        listaCarrinho.appendChild(item);
    }

    contadorCarrinho.textContent = totalItens;

    if (totalItens === 0) {
        const mensagem = document.createElement("li");
        mensagem.textContent = "Seu carrinho está vazio.";
        listaCarrinho.appendChild(mensagem);
    }

    const total = document.createElement("li");
    total.textContent = "Total da compra: " + formatarMoeda(totalCompra);

    listaCarrinho.appendChild(total);
}

// Adicionar bolos ao carrinho
botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const nome = botao.dataset.bolo;
        const preco = Number(botao.dataset.preco);

        if (carrinho[nome]) {
            carrinho[nome].quantidade++;
        } else {
            carrinho[nome] = {
                quantidade: 1,
                preco: preco
            };
        }

        atualizarCarrinho();
    });
});

// Botão para finalizar o pedido
const botaoFinalizar = document.querySelector("#finalizar-pedido");

botaoFinalizar.addEventListener("click", function() {

    let totalItens = 0;

    for (let bolo in carrinho) {
        totalItens += carrinho[bolo].quantidade;
    }

    if (totalItens === 0) {
    alert("Seu carrinho está vazio!");
} else {
    const formulario = document.querySelector("#formulario-pedido");

    formulario.hidden = false;
}

});


// Enviar pedido pelo WhatsApp
const botaoWhatsApp = document.querySelector("#enviar-whatsapp");

botaoWhatsApp.addEventListener("click", function() {

    const nomeCliente = document.querySelector("#nome-cliente").value;
    const telefoneCliente = document.querySelector("#telefone-cliente").value;
    const dataEntrega = document.querySelector("#data-entrega").value;
    const observacoes = document.querySelector("#observacoes").value;

    if (nomeCliente === "" || telefoneCliente === "" || dataEntrega === "") {
        alert("Preencha seu nome, telefone e data de entrega!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer uma encomenda.\n\n";

    mensagem += "Nome: " + nomeCliente + "\n";
    mensagem += "Telefone: " + telefoneCliente + "\n";
    mensagem += "Data de entrega: " + dataEntrega + "\n\n";

    mensagem += "Meu pedido:\n";

    for (let bolo in carrinho) {
        mensagem += bolo + " - " +
            carrinho[bolo].quantidade + " unidade(s) - " +
            formatarMoeda(carrinho[bolo].preco * carrinho[bolo].quantidade) + "\n";
    }

    mensagem += "\nObservações: " + observacoes;

    let total = 0;

    for (let bolo in carrinho) {
        total += carrinho[bolo].quantidade * carrinho[bolo].preco;
    }

    mensagem += "\nTotal: " + formatarMoeda(total);

    const numeroWhatsApp = "5581999888567";

    const link = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensagem);

    window.open(link, "_blank");

});
