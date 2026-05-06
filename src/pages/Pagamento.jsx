import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Pagamento.css';

function Pagamento() {
  // Chamamos finalizarCompra do nosso Context
  const { itens, valorTotal, removerItem, finalizarCompra } = useCart();
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [metodoPagamento, setMetodoPagamento] = useState('pix');
  const [carregando, setCarregando] = useState(false);

  const finalizarPedido = async () => {
    if (!usuario) {
      alert("Quase lá! Para finalizar o seu pedido, por favor, faça login ou cadastre-se.");
      return navigate('/login');
    }

    setCarregando(true);
    try {
      // Usamos a função robusta do Context que salva em ambas as tabelas
      const resultado = await finalizarCompra();

      if (resultado.success) {
        alert("Pedido enviado com sucesso!");
        navigate('/historico'); // Agora os itens aparecerão aqui!
      } else {
        throw new Error(resultado.error || "Erro ao processar pedido");
      }

    } catch (err) {
      alert("Erro ao finalizar: " + err.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="pagamento-container">
      <div className="resumo-box">
        <h2>RESUMO DO PEDIDO</h2>
        <div className="itens-lista">
          {itens.map((item, index) => (
            <div key={index} className="item-linha" style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '10px' 
            }}>
              <span>{item.quantidade}x {item.nome}</span>
              
              <div className="item-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 'bold' }}>R$ {(item.preco * item.quantidade).toFixed(2)}</span>
                
                <button 
                  onClick={() => removerItem(item.id)} 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    fontSize: '1.2rem',
                    color: '#d9534f', 
                    padding: '0'
                  }}
                  title="Remover item"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="total-destaque">
          <span>TOTAL:</span>
          <strong>R$ {valorTotal.toFixed(2)}</strong>
        </div>

        <div className="forma-pagamento">
          <h3>FORMA DE PAGAMENTO</h3>
          <select value={metodoPagamento} onChange={(e) => setMetodoPagamento(e.target.value)}>
            <option value="pix">PIX (5% OFF)</option>
            <option value="cartao">Cartão de Crédito/Débito</option>
            <option value="dinheiro">Dinheiro (Pagar na entrega)</option>
          </select>
        </div>

        <button 
          className="finalizar-btn" 
          onClick={finalizarPedido}
          disabled={carregando || itens.length === 0}
        >
          {carregando ? 'PROCESSANDO...' : 'FINALIZAR PEDIDO'}
        </button>
      </div>
    </div>
  );
}

export default Pagamento;