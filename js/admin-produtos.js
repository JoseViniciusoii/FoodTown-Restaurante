// 🔒 proteção
const usuario = JSON.parse(localStorage.getItem("usuario"));

if (!usuario || usuario.tipo !== 'admin') {
  alert("Acesso negado!");
  window.location.href = "login.html";
}

// ==========================
// 📥 BUSCAR PRODUTOS
// ==========================
async function buscarProdutos() {
  const { data, error } = await supabase
    .from('produtos')
    .select('*');

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

// ==========================
// ➕ ADICIONAR PRODUTO
// ==========================
async function adicionarProduto() {
  const nome = document.getElementById("nome").value;
  const descricao = document.getElementById("descricao").value;
  const preco = document.getElementById("preco").value;
  const imagem = document.getElementById("imagem").value;

  const { error } = await supabase
    .from('produtos')
    .insert([
      { nome, descricao, preco, imagem }
    ]);

  if (error) {
    console.error(error);
    alert("Erro ao adicionar produto!");
  } else {
    alert("Produto adicionado!");
    carregarProdutos();
  }
}

// ==========================
// ❌ REMOVER PRODUTO
// ==========================
async function removerProduto(id) {
  const { error } = await supabase
    .from('produtos')
    .delete()
    .eq('id', id);

  if (error) {
    console.error(error);
    alert("Erro ao remover!");
  } else {
    carregarProdutos();
  }
}

// ==========================
// ✏️ EDITAR PRODUTO
// ==========================
async function editarProduto(id) {
  const novoNome = prompt("Novo nome:");
  const novaDescricao = prompt("Nova descrição:");
  const novoPreco = prompt("Novo preço:");
  const novaImagem = prompt("Nova URL da imagem:");

  if (!novoNome || !novoPreco) {
    alert("Nome e preço são obrigatórios!");
    return;
  }

  const { error } = await supabase
    .from('produtos')
    .update({
      nome: novoNome,
      descricao: novaDescricao,
      preco: parseFloat(novoPreco),
      imagem: novaImagem
    })
    .eq('id', id);

  if (error) {
    console.error(error);
    alert("Erro ao editar produto!");
  } else {
    alert("Produto atualizado!");
    carregarProdutos();
  }
}

// ==========================
// 📋 MOSTRAR PRODUTOS
// ==========================
async function carregarProdutos() {
  const lista = document.getElementById("lista-produtos");
  const produtos = await buscarProdutos();

  lista.innerHTML = "";

  produtos.forEach(p => {
    lista.innerHTML += `
      <div style="border:1px solid black; margin:10px; padding:10px;">
        <h4>${p.nome}</h4>
        <p>${p.descricao}</p>
        <p>R$ ${p.preco}</p>
        <img src="${p.imagem}" width="100">

        <br><br>

        <button onclick="editarProduto('${p.id}')">Editar</button>
        <button onclick="removerProduto('${p.id}')">Excluir</button>
      </div>
    `;
  });
}

carregarProdutos();