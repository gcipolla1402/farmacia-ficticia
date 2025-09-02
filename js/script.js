let carrinho = [];

// Adiciona produto ao carrinho
function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  atualizarCarrinho();
  alert(nome + " foi adicionado ao carrinho!");
}

// Atualiza a lista e o total na tela
function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const total = document.getElementById("total-carrinho");

  lista.innerHTML = "";
  let soma = 0;

  carrinho.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
    lista.appendChild(li);
    soma += item.preco;
  });

  total.textContent = "Total: R$ " + soma.toFixed(2);
}
