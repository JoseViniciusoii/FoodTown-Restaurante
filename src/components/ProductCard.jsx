import { useCart } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ id, nome, preco, descricao, imagem }) {
  const { adicionarAoCarrinho } = useCart();

  // Garante que o preço seja tratado como número para não quebrar 
  const precoNumerico = Number(preco) || 0;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={imagem} alt={nome} />
      </div>
      <div className="product-info">
        <h3>{nome}</h3>
        <p className="product-description">{descricao}</p>
        
        {/* div para o preço para evitar que ele encoste no botão */}
        <div className="price-container">
          <span className="price">R$ {precoNumerico.toFixed(2).replace('.', ',')}</span>
        </div>

        <button 
          className="add-button" 
          onClick={() => adicionarAoCarrinho({ id, nome, preco: precoNumerico })}
        >
          ADICIONAR
        </button>
      </div>
    </div>
  );
}

export default ProductCard;