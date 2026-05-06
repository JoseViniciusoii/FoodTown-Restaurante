import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login'; // Nova página de Login do cliente
import AdminLogin from './pages/AdminLogin';
import Cadastro from './pages/Cadastro';
import Historico from './pages/Historico';
import Pagamento from './pages/Pagamento';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext'; // Importando o contexto de autenticação
import AdminDashboard from './pages/AdminDashboard';
import Perfil from './pages/Perfil';
import './index.css';

function App() {
  return (
    <AuthProvider> {/* Envolvendo com AuthProvider para gerenciar o login */}
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} /> {/* Rota para o Login do cliente */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/historico" element={<Historico />} />
              <Route path="/pagamento" element={<Pagamento />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/perfil" element={<Perfil />} />
            </Routes>

            <footer className="main-footer">
              <p>&copy; 2026 FoodTown Restaurante - Todos os direitos reservados.</p>
              <div style={{ marginTop: '10px' }}>
                <a href="/admin" style={{ color: '#888', fontSize: '0.7rem', textDecoration: 'none' }}>
                  Acesso Restrito (Admin)
                </a>
              </div>
            </footer>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;