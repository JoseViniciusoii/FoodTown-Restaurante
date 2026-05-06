import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulação de login
    navigate('/admin/dashboard');
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>LOGIN ADM</h2>
        <div className="input-group">
          <label>Usuário</label>
          <input type="text" required />
        </div>
        <div className="input-group">
          <label>Senha</label>
          <input type="password" required />
        </div>
        <button type="submit" className="login-button">ENTRAR NO PAINEL</button>
      </form>
    </div>
  );
}

export default AdminLogin;