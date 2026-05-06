async function carregarProdutos() {
  const { data, error } = await supabase
    .from('produtos')
    .select('*');

  if (error) {
    console.error(error);
    return;
  }

  const lista = document.getElementById("lista-produtos");
  lista.innerHTML = "";

  data.forEach(produto => {
    lista.innerHTML += `
      <div>
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco}</p>
        <img src="${produto.imagem}" width="100">
        <button onclick="adicionarCarrinho('${produto.id}')">Adicionar</button>
      </div>
    `;
  });
}

carregarProdutos();