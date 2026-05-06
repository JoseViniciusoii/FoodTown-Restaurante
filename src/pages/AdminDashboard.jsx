import { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import './AdminLogin.css';

function AdminDashboard() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState(''); // Novo estado para categoria
  const [imagemUrl, setImagemUrl] = useState('');
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);
    try {
      const { data: listaProdutos } = await supabase.from('produtos').select('*').order('nome');
      setProdutos(listaProdutos || []);

      const { data: listaPedidos } = await supabase
        .from('pedidos')
        .select('id, total, status, usuarios ( nome )')
        .order('id', { ascending: false });
      
      setPedidos(listaPedidos || []);
    } catch (error) {
      console.error("Erro ao carregar:", error.message);
    } finally {
      setLoading(false);
    }
  }

  const handleUploadImagem = async (e) => {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    try {
      setLoading(true);
      const fileName = `${Date.now()}_${arquivo.name}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, arquivo);
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from('avatars').getPublicUrl(fileName);
      setImagemUrl(data.publicUrl);
    } catch (error) {
      alert("Erro no upload: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSalvarProduto = async (e) => {
    e.preventDefault();
    if (!categoria) return alert("Por favor, selecione uma categoria!");

    try {
      const { error } = await supabase.from('produtos').insert([
        { 
          nome, 
          preco: parseFloat(preco), 
          descricao, 
          categoria, // Salvando a categoria selecionada
          imagem_url: imagemUrl 
        }
      ]);
      if (error) throw error;
      alert(`Produto ${nome} cadastrado com sucesso!`);
      
      // Limpa os campos
      setNome(''); setPreco(''); setDescricao(''); setCategoria(''); setImagemUrl('');
      carregarDados();
    } catch (error) {
      alert("Erro ao cadastrar: " + error.message);
    }
  };

  const handleExcluirProduto = async (id) => {
    if (!window.confirm("Deseja excluir este produto?")) return;
    await supabase.from('produtos').delete().eq('id', id);
    carregarDados();
  };

  return (
    <div className="main-content" style={{ padding: '40px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ color: 'var(--cor-primaria)', borderBottom: '2px solid #eee', paddingBottom: '10px', textAlign: 'center' }}>
        PAINEL ADMINISTRATIVO
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '20px' }}>
        
        {/* FORMULÁRIO COM SELEÇÃO DE TIPO */}
        <section style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>+ NOVO PRODUTO</h3>
          <form onSubmit={handleSalvarProduto} style={{ marginTop: '15px' }}>
            <div className="input-group">
              <label>Nome do Item</label>
              <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Preço (R$)</label>
                <input type="number" step="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} required />
              </div>
              
              {/* SELECT DE CATEGORIA */}
              <div className="input-group" style={{ flex: 1 }}>
                <label>Tipo/Categoria</label>
                <select 
                  value={categoria} 
                  onChange={(e) => setCategoria(e.target.value)} 
                  required
                  style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  <option value="">Selecione...</option>
                  <option value="PROMOÇÕES">PROMOÇÕES</option>
                  <option value="PIZZAS">PIZZAS</option>
                  <option value="PRATOS">PRATOS</option>
                  <option value="BURGERS">BURGERS</option>
                  <option value="BEBIDAS">BEBIDAS</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>Descrição</label>
              <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} rows="2" required />
            </div>

            <div className="input-group">
              <label>Imagem do Produto</label>
              <input type="file" accept="image/*" onChange={handleUploadImagem} />
              {imagemUrl && <p style={{ color: 'green', fontSize: '0.8rem' }}>✅ Foto vinculada</p>}
            </div>

            <button type="submit" className="login-button" disabled={loading} style={{ marginTop: '10px' }}>
              {loading ? 'SALVANDO...' : 'CADASTRAR NO CARDÁPIO'}
            </button>
          </form>
        </section>

        {/* PEDIDOS PENDENTES */}
        <section>
          <h3>PEDIDOS PENDENTES</h3>
          <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '15px', maxHeight: '420px', overflowY: 'auto' }}>
            {pedidos.map(ped => (
              <div key={ped.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                <p><strong>#{ped.id.substring(0,8)}</strong> - Cliente: <b>{ped.usuarios?.nome || 'João'}</b></p>
                <p>Total: <span style={{ color: '#f29405' }}>R$ {ped.total?.toFixed(2)}</span> | Status: {ped.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* LISTA DE PRODUTOS */}
      <h3 style={{ marginTop: '40px' }}>PRODUTOS NO CARDÁPIO</h3>
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '15px' }}>
        {produtos.map(prod => (
          <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img src={prod.imagem_url || 'https://via.placeholder.com/50'} alt="" style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
              <div>
                <strong>{prod.nome}</strong> 
                <span style={{ fontSize: '0.7rem', background: '#eee', padding: '2px 6px', borderRadius: '10px', marginLeft: '10px', color: '#666' }}>
                  {prod.categoria}
                </span>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>R$ {prod.preco?.toFixed(2)}</p>
              </div>
            </div>
            <button onClick={() => handleExcluirProduto(prod.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>EXCLUIR</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;