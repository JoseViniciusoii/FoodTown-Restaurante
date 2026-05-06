import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import './AdminLogin.css';

function Historico() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarHistorico() {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));

    if (usuarioLogado) {
      const { data, error } = await supabase
        .from('pedidos')
        .select(`
          id,
          total,
          status,
          feito_em, 
          itens_pedido (
            quantidade,
            produtos (nome)
          )
        `)
        .eq('usuario_id', usuarioLogado.id)
        .order('feito_em', { ascending: false });

      if (data) setPedidos(data);
      if (error) console.error("Erro ao carregar pedidos:", error.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    carregarHistorico();
  }, []);

  // Nova função para cancelar o pedido
  const cancelarPedido = async (pedidoId) => {
    const confirmar = window.confirm("Tem certeza que deseja cancelar e excluir este pedido?");
    if (!confirmar) return;

    try {
      // 1. Deletamos primeiro os itens do pedido (devido à restrição de chave estrangeira)
      const { error: erroItens } = await supabase
        .from('itens_pedido')
        .delete()
        .eq('pedido_id', pedidoId);

      if (erroItens) throw erroItens;

      // 2. Deletamos o pedido principal
      const { error: erroPedido } = await supabase
        .from('pedidos')
        .delete()
        .eq('id', pedidoId);

      if (erroPedido) throw erroPedido;

      alert("Pedido cancelado com sucesso!");
      // Atualiza a lista na tela
      carregarHistorico();
      
    } catch (error) {
      alert("Erro ao cancelar pedido: " + error.message);
    }
  };

  if (loading) return <div className="main-content">Carregando seus pedidos...</div>;

  return (
    <div className="main-content" style={{ padding: '20px 5%', minHeight: '60vh' }}>
      <h2 style={{ color: '#2b1a12', textAlign: 'center', margin: '40px 0' }}>
        MEUS PEDIDOS
      </h2>

      <div style={{ marginTop: '30px' }}>
        {pedidos.length === 0 ? (
          <p style={{ textAlign: 'center' }}>Você ainda não realizou nenhum pedido.</p>
        ) : (
          pedidos.map(pedido => (
            <div key={pedido.id} style={{
              background: 'white',
              margin: '15px 0',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              textAlign: 'left',
              borderLeft: '5px solid #F58A07',
              position: 'relative' // Necessário para posicionar o botão à direita
            }}>
              {/* Botão de Cancelar no canto direito */}
              <button 
                onClick={() => cancelarPedido(pedido.id)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.4rem',
                  color: '#d9534f',
                  padding: '5px'
                }}
                title="Cancelar pedido"
              >
                🗑️
              </button>

              <p>
                <strong>Pedido:</strong> #{pedido.id.slice(0, 8)} - {
                  pedido.feito_em 
                    ? new Date(pedido.feito_em).toLocaleDateString('pt-BR') 
                    : 'Data indisponível'
                }
              </p>

              <p>
                <strong>Itens:</strong> {
                  pedido.itens_pedido && pedido.itens_pedido.length > 0
                    ? pedido.itens_pedido.map(item => `${item.quantidade}x ${item.produtos?.nome}`).join(', ')
                    : 'Itens não carregados'
                }
              </p>

              <p style={{ marginTop: '10px', fontSize: '1.1rem' }}>
                <strong>Total:</strong> <span style={{ color: '#F58A07', fontWeight: 'bold' }}>R$ {pedido.total.toFixed(2)}</span>
              </p>
              
              <p>
                <strong>Status:</strong> <span style={{ textTransform: 'uppercase', fontSize: '0.9rem' }}>{pedido.status}</span>
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Historico;