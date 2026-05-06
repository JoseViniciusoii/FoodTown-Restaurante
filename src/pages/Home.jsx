import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import ProductCard from '../components/ProductCard';
import './Home.css';

const banners = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format',
    titulo: 'SMASH BURGER',
    sub: 'O verdadeiro sabor artesanal'
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format',
    titulo: 'PIZZAS NO FORNO',
    sub: '20% OFF em toda linha Premium'
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format',
    titulo: 'BBQ RIBS',
    sub: 'Costelas que derretem na boca'
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format',
    titulo: 'COMBO GALERA',
    sub: 'Pague 2, Leve 3 toda quarta'
  },
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1200&auto=format',
    titulo: 'SOBREMESAS',
    sub: 'Peça seu Brownie com Sorvete'
  }
];

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    async function carregarDados() {
      const { data } = await supabase.from('produtos').select('*');
      if (data) setProdutos(data);
      setLoading(false);
    }
    carregarDados();

    const timer = setInterval(() => {
      setAtual(prev => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const proximo = () => setAtual(atual === banners.length - 1 ? 0 : atual + 1);
  const anterior = () => setAtual(atual === 0 ? banners.length - 1 : atual - 1);

  // --- FILTRO MANUAL POR ID ---
  // Basta trocar os números dentro dos colchetes pelos IDs reais do seu banco
  const idsPromocoes = ['15c7ca35-c0ee-4c04-899f-92dd3179459c', '4118ba68-df20-4155-a66e-41d1b2fb04c2', '4e30ce72-1986-427f-be07-3f4dfba12b21', 'a386bdd3-f1b4-4a67-b50a-6bc0352c802d', 'b76ac993-e916-437b-b8c6-7d6eae3922ee', 'e789a7c4-7086-45d9-9972-848f4de50eaa', 'ec4bd9ea-187b-46c8-9a00-26edb5c782d8']; // Ex: IDs dos pratos de parmegiana, cubana, etc.
  const idsPizzas = ['112d705f-f7e8-437b-a28b-3fc074584222', '8b6aae93-2f32-4f82-890b-0240c19ca660', '8d1677ee-8390-4599-8185-2bc13878e643', '91213519-b832-4a43-a900-15a7d7a9788f', 'bc203785-88ae-4354-9256-cc06abee68c3', 'f898d8e4-7128-4470-8b07-1339ac50641a'];    // IDs das 6 pizzas que você cadastrou
  const idsPratos = ['4e30ce72-1986-427f-be07-3f4dfba12b21', 'da88f401-9a17-457b-8e88-be38b4fcaf06', 'da3a9d5e-0d1e-4ab7-ad59-f58e5eee0e3f'];
  const idsBurgers = ['0e229f8e-ff79-421e-84a3-379aea5c7fa9', 'f743f665-9396-4c39-81d4-33de9afdd063', 'fab13d33-ab2a-45cc-bee1-f6850370d394'];
  const idsBebidas = ['05490ce4-8341-4e29-b256-8eed09322147', '38d950c7-8f56-4aaf-b279-87320b603955', '3b2ccaef-37d6-4298-9d55-ee2cf3aa3d83', '7d31b48b-7c2a-4dd6-b180-95d5b142fd3b', 'dbcb5daf-14ab-4a02-9009-388024e3fd9d', 'e2d8a1e3-5c9a-4ed6-8fa7-f81ea93a55b9'];

  const produtosPromocao = produtos.filter(p => idsPromocoes.includes(p.id));
  const produtosPizzas = produtos.filter(p => idsPizzas.includes(p.id));
  const produtosPratos = produtos.filter(p => idsPratos.includes(p.id));
  const produtosBurgers = produtos.filter(p => idsBurgers.includes(p.id));
  const produtosBebidas = produtos.filter(p => idsBebidas.includes(p.id));

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Carregando FoodTown...</div>;

  return (
    <>
      <section className="carousel-container">
        <button className="nav-btn prev-btn" onClick={anterior}>❮</button>
        <button className="nav-btn next-btn" onClick={proximo}>❯</button>

        <div className="carousel-slide" style={{ backgroundImage: `url(${banners[atual].img})` }}>
          <div className="carousel-overlay">
            <div className="carousel-text">
              <p>{banners[atual].sub}</p>
              <h1>{banners[atual].titulo}</h1>
            </div>
          </div>
        </div>

        <div className="dots-container">
          {banners.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === atual ? 'active' : ''}`}
              onClick={() => setAtual(i)}
            />
          ))}
        </div>
      </section>

      <main className="main-content">
        {/* SEÇÃO DE PROMOÇÕES */}
        <div id="promocoes" className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>PROMOÇÕES</h2>
          <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
        </div>

        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '30px',
          padding: '0 5% 50px'
        }}>
          {produtosPromocao.map(item => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>

        {/* NOVA SEÇÃO: PIZZAS NO FORNO */}
        <div id="pizzas" className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>PIZZAS</h2>
          <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
        </div>

        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '30px',
          padding: '0 5% 50px'
        }}>
          {produtosPizzas.map(item => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>

        {/* NOVA SEÇÃO: PRATOS EXECUTIVOS */}
        <div id="pratos" className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>PRATOS</h2>
          <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
        </div>
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', padding: '0 5% 50px' }}>
          {produtosPratos.map(item => <ProductCard key={item.id} {...item} />)}
        </div>

        {/* NOVA SEÇÃO: BURGERS ARTESANAIS */}
        <div id="burgers" className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>BURGERS</h2>
          <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
        </div>
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', padding: '0 5% 50px' }}>
          {produtosBurgers.map(item => <ProductCard key={item.id} {...item} />)}
        </div>

        {/* NOVA SEÇÃO: BEBIDAS GELADAS */}
        <div id="bebidas" className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>BEBIDAS</h2>
          <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
        </div>
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', padding: '0 5% 50px' }}>
          {produtosBebidas.map(item => <ProductCard key={item.id} {...item} />)}
        </div>

        <section className="location-section">
          <div className="section-title" style={{ textAlign: 'center', margin: '60px 0' }}>
            <h2 style={{ fontSize: '2rem', color: '#2b1a12' }}>ONDE ESTAMOS</h2>
            <div style={{ width: '80px', height: '4px', background: '#F58A07', margin: '10px auto' }}></div>
          </div>

          <div className="location-container">
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.3905851087434!2d-34.903631!3d-8.061268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMDMnNDAuNiJTIDM0wrA1NCcxMy4xIlc!5e0!3m2!1spt-BR!2sbr!4v1714920000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="450"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            <div className="location-info">
              <h3 style={{ color: '#F58A07', fontSize: '1.8rem', marginBottom: '15px' }}>FoodTown Restaurante</h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>📍 Av. Principal, 123 - Centro, Recife - PE</p>
              <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>📞 (81) 97446-8755</p>
              <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>⏰ Terça a Domingo: 18h às 23h</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;