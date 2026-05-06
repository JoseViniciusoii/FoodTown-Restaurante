async function buscarPedidos() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const { data, error } = await supabase
    .from('pedidos')
    .select(`
      id,
      total,
      status,
      feito_em,
      itens_pedidos (
        quantidade,
        preco_unitario,
        produtos (
          nome
        )
      )
    `)
    .eq('usuario_id', usuario.id)
    .order('feito_em', { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}


async function mostrarPedidos() {
  const lista = document.getElementById("lista-pedidos");
  const pedidos = await buscarPedidos();

  lista.innerHTML = "";

  pedidos.forEach(pedido => {
    let itensHTML = "";

    pedido.itens_pedidos.forEach(item => {
      itensHTML += `
        <li>
          ${item.produtos.nome} (x${item.quantidade}) - R$ ${item.preco_unitario}
        </li>
      `;
    });

    lista.innerHTML += `
      <div style="border:1px solid black; margin:10px; padding:10px;">
        <h3>Pedido #${pedido.id}</h3>
        <p>Status: ${pedido.status}</p>
        <p>Data: ${new Date(pedido.feito_em).toLocaleString()}</p>
        <p>Total: R$ ${pedido.total}</p>

        <ul>
          ${itensHTML}
        </ul>
      </div>
    `;
  });
}

mostrarPedidos();