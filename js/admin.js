// ==========================
// 🔒 PROTEÇÃO DE ACESSO
// ==========================
const usuario = JSON.parse(localStorage.getItem("usuario"));

if (!usuario || usuario.tipo !== 'admin') {
  alert("Acesso negado!");
  window.location.href = "login.html";
}

// ==========================
// 📦 BUSCAR TODOS OS PEDIDOS
// ==========================
async function buscarTodosPedidos() {
  const { data, error } = await supabase
    .from('pedidos')
    .select(`
      id,
      total,
      status,
      feito_em,
      usuarios (
        nome
      ),
      itens_pedido (
        quantidade,
        preco_unitario,
        produtos (
          nome
        )
      )
    `)
    .order('feito_em', { ascending: false });

  if (error) {
    console.error("Erro ao buscar pedidos:", error);
    return [];
  }

  // 🔥 segurança extra (evita undefined)
  const pedidosTratados = data.map(pedido => ({
    ...pedido,
    usuarios: pedido.usuarios || { nome: "Desconhecido" },
    itens_pedido: pedido.itens_pedido || []
  }));

  console.log("Pedidos carregados:", pedidosTratados);

  return pedidosTratados;
}