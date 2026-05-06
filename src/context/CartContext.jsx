import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabase';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [itens, setItens] = useState([]);
  const [valorTotal, setValorTotal] = useState(0);

  const carregarCarrinhoDoBanco = useCallback(async () => {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));
    if (!usuarioLogado) return;

    const { data, error } = await supabase
      .from('carrinho')
      .select(`
        id,
        quantidade,
        produtos (id, nome, preco, imagem)
      `)
      .eq('usuario_id', usuarioLogado.id);

    if (!error && data) {
      const itensFormatados = data.map(item => ({
        id: item.id,
        produto_id: item.produtos.id,
        nome: item.produtos.nome,
        preco: item.produtos.preco,
        quantidade: item.quantidade,
        imagem: item.produtos.imagem
      }));
      setItens(itensFormatados);
    }
  }, []);

  useEffect(() => {
    carregarCarrinhoDoBanco();
  }, [carregarCarrinhoDoBanco]);

  useEffect(() => {
    const total = itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
    setValorTotal(total);
  }, [itens]);

  const adicionarAoCarrinho = async (produto) => {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));

    if (!usuarioLogado) {
      setItens(prev => {
        const existe = prev.find(item => item.produto_id === (produto.id || produto.produto_id));
        if (existe) {
          return prev.map(item =>
            item.produto_id === (produto.id || produto.produto_id)
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          );
        }
        return [...prev, {
          id: Date.now(),
          produto_id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          quantidade: 1,
          imagem: produto.imagem
        }];
      });
      return;
    }

    const { data: existente } = await supabase
      .from('carrinho')
      .select('*')
      .eq('usuario_id', usuarioLogado.id)
      .eq('produto_id', produto.id)
      .maybeSingle();

    if (existente) {
      await supabase
        .from('carrinho')
        .update({ quantidade: existente.quantidade + 1 })
        .eq('id', existente.id);
    } else {
      await supabase
        .from('carrinho')
        .insert([{
          usuario_id: usuarioLogado.id,
          produto_id: produto.id,
          quantidade: 1
        }]);
    }

    carregarCarrinhoDoBanco();
  };

  const removerItem = async (id) => {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));
    if (!usuarioLogado) {
      setItens(prev => prev.filter(item => item.id !== id));
      return;
    }
    await supabase.from('carrinho').delete().eq('id', id);
    carregarCarrinhoDoBanco();
  };

  const limparCarrinho = async () => {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));
    if (usuarioLogado) {
      await supabase.from('carrinho').delete().eq('usuario_id', usuarioLogado.id);
    }
    setItens([]);
  };

// Dentro da função finalizarCompra no CartContext.jsx
const finalizarCompra = async () => {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));
  if (!usuarioLogado || itens.length === 0) return { success: false };

  try {
    // Salva o pedido
    const { data: pedidoCriado, error: erroPedido } = await supabase
      .from('pedidos')
      .insert([{
        usuario_id: usuarioLogado.id,
        total: valorTotal,
        status: 'pendente'
      }])
      .select()
      .single();

    if (erroPedido) throw erroPedido;

    // Prepara os itens com o ID do pedido gerado
    const itensParaSalvar = itens.map(item => ({
      pedido_id: pedidoCriado.id, // ID da tabela 'pedidos'
      produto_id: item.produto_id, // ID da tabela 'produtos'
      quantidade: item.quantidade,
      preco_unitario: item.preco
    }));

    const { error: erroItens } = await supabase
      .from('itens_pedido')
      .insert(itensParaSalvar);

    if (erroItens) throw erroItens;

    await limparCarrinho();
    return { success: true };

  } catch (error) {
    console.error("Erro detalhado:", error);
    return { success: false, error: error.message };
  }
};

  return (
    <CartContext.Provider value={{
      itens,
      valorTotal,
      adicionarAoCarrinho,
      removerItem,
      limparCarrinho,
      carregarCarrinhoDoBanco,
      finalizarCompra
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);