import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { itens, valorTotal } = useCart();
  const { usuario, logout } = useAuth();

  const esconderMenu = location.pathname === '/login' || location.pathname === '/cadastro';

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="main-header">
      <div className="header-top">
        <img
          src="/logo.png"
          alt="FoodTown"
          className="logo"
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        />

        <div className="header-utils">
          <div className="util-item">
            <span>PEÇA AGORA</span>
            <strong>(81) 97446-8755</strong>
          </div>

          {usuario ? (
            <div className="util-item user-logged" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

              <div 
                onClick={() => navigate('/perfil')}
                style={{
                  width: '35px',
                  height: '35px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid white',
                  backgroundColor: '#ddd',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {usuario.foto_url ? (
                  <img src={usuario.foto_url} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: '1.2rem' }}>👤</span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span 
                  onClick={() => navigate('/perfil')} 
                  style={{ cursor: 'pointer' }}
                >
                  OLÁ, {usuario.nome.split(' ')[0].toUpperCase()}
                </span>
                <strong 
                  className="logout-btn" 
                  onClick={logout} 
                  style={{ cursor: 'pointer', textDecoration: 'underline', fontSize: '0.7rem', color: 'white' }}
                >
                  SAIR
                </strong>
              </div>
            </div>
          ) : (
            <div className="util-item" onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>
              <span>OLÁ, VISITANTE</span>
              <strong>FAÇA LOGIN</strong>
            </div>
          )}

          <div className="cart-box" onClick={() => navigate('/pagamento')}>
            <span className="cart-label">CONFIRA O SEU PEDIDO</span>
            <div className="cart-button">
              🛒 R$ {valorTotal.toFixed(2)}
              {itens.length > 0 && <span className="cart-badge">{itens.length}</span>}
            </div>
          </div>
        </div>
      </div>

      {!esconderMenu && (
        <nav className="main-nav">
          <ul>
            <li onClick={() => scrollToSection('promocoes')}>PROMOÇÕES</li>
            <li onClick={() => scrollToSection('pizzas')}>PIZZAS</li>
            <li onClick={() => scrollToSection('pratos')}>PRATOS</li>
            <li onClick={() => scrollToSection('burgers')}>BURGERS</li>
            <li onClick={() => scrollToSection('bebidas')}>BEBIDAS</li>
            <li onClick={() => navigate('/historico')}>MEUS PEDIDOS</li>
            <li onClick={() => navigate('/perfil')}>PERFIL</li> 
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;