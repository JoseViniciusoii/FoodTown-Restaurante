// ==========================
// 📥 BUSCAR CARRINHO
// ==========================
async function buscarCarrinho() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    console.error("Usuário não logado");
    return [];
  }

  const { data, error } = await supabase
    .from('carrinho')
    .select(`
      id,
      quantidade,
      produtos (
        id,
        nome,
        descricao,
        preco,
        imagem
      )
    `)
    .eq('usuario_id', usuario.id);

  if (error) {
    console.error("Erro ao buscar carrinho:", error);
    return [];
  }

  return data;
}

// ==========================
// ➕ ADICIONAR AO CARRINHO
// ==========================
async function adicionarCarrinho(idProduto) {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    alert("Você precisa estar logado!");
    return;
  }

  // verifica se já existe
  const { data: existente, error } = await supabase
    .from('carrinho')
    .select('*')
    .eq('usuario_id', usuario.id)
    .eq('produto_id', idProduto)
    .maybeSingle();

  if (error) {
    console.error("Erro ao verificar carrinho:", error);
    return;
  }

  if (existente) {
    // aumenta quantidade
    const { error: erroUpdate } = await supabase
      .from('carrinho')
      .update({ quantidade: existente.quantidade + 1 })
      .eq('id', existente.id);

    if (erroUpdate) {
      console.error("Erro ao atualizar quantidade:", erroUpdate);
      return;
    }
  } else {
    // cria novo item
    const { error: erroInsert } = await supabase
      .from('carrinho')
      .insert([
        {
          usuario_id: usuario.id,
          produto_id: idProduto,
          quantidade: 1
        }
      ]);

    if (erroInsert) {
      console.error("Erro ao inserir no carrinho:", erroInsert);
      return;
    }
  }

  alert("Produto adicionado ao carrinho!");
}

// ==========================
// ➖ REMOVER ITEM
// ==========================
async function removerDoCarrinho(idItem) {
  const { error } = await supabase
    .from('carrinho')
    .delete()
    .eq('id', idItem);

  if (error) {
    console.error("Erro ao remover:", error);
  }
}

// ==========================
// 🔄 ATUALIZAR QUANTIDADE
// ==========================
async function atualizarQuantidade(idItem, novaQtd) {
  if (novaQtd <= 0) {
    await removerDoCarrinho(idItem);
    return;
  }

  const { error } = await supabase
    .from('carrinho')
    .update({ quantidade: novaQtd })
    .eq('id', idItem);

  if (error) {
    console.error("Erro ao atualizar:", error);
  }
}

// ==========================
// 💰 CALCULAR TOTAL
// ==========================
function calcularTotal(carrinho) {
  let total = 0;

  carrinho.forEach(item => {
    total += item.produtos.preco * item.quantidade;
  });

  return total;
}

// ==========================
// 🧾 FINALIZAR PEDIDO
// ==========================
async function finalizarPedido() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    alert("Usuário não logado!");
    return;
  }

  const carrinho = await buscarCarrinho();

  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  const total = calcularTotal(carrinho);

  // ✅ CRIAR PEDIDO
  const { data: pedidoData, error: erroPedido } = await supabase
    .from('pedidos')
    .insert([
      {
        usuario_id: usuario.id,
        total: total,
        status: 'pendente'
      }
    ])
    .select();

  if (erroPedido || !pedidoData || pedidoData.length === 0) {
    console.error("Erro ao criar pedido:", erroPedido);
    alert("Erro ao criar pedido!");
    return;
  }

  const pedido = pedidoData[0];

  // ✅ CRIAR ITENS DO PEDIDO
  const itens = carrinho.map(item => ({
    pedido_id: pedido.id,
    produto_id: item.produtos.id,
    quantidade: item.quantidade,
    preco_unitario: item.produtos.preco
  }));

  const { error: erroItens } = await supabase
    .from('itens_pedido')
    .insert(itens);

  if (erroItens) {
    console.error("Erro ao salvar itens:", erroItens);
    alert("Erro ao salvar itens!");
    return;
  }

  // ✅ LIMPAR CARRINHO
  const { error: erroDelete } = await supabase
    .from('carrinho')
    .delete()
    .eq('usuario_id', usuario.id);

  if (erroDelete) {
    console.error("Erro ao limpar carrinho:", erroDelete);
  }

  alert("Pedido realizado com sucesso!");
}

// ==========================
// 🔗 NAVEGAÇÃO
// ==========================
function irParaCarrinho() {
  window.location.href = "carrinho.html";
}

function irParaPagamento() {
  window.location.href = "pagamento.html";
}