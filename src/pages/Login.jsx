import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, senha);
      alert(`Bem-vindo, ${user.nome}!`);
      if (user.tipo === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      alert("Erro: " + err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img 
          src="/logo.png" 
          alt="FoodTown Logo" 
          className="login-logo" 
          onClick={() => navigate('/')} 
          style={{ cursor: 'pointer', maxWidth: '150px', marginBottom: '20px' }} 
        />
        
        <h2>ACESSE SUA CONTA</h2>
        <p>Peça seu burger ou pizza favorita!</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>E-mail</label>
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>Senha</label>
            <input 
              type="password" 
              placeholder="Sua senha" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="login-btn">ENTRAR</button>
        </form>

        {/* CORREÇÃO DO LINK DE CADASTRO */}
        <p className="signup-text">
          Não tem conta? <span className="signup-link" onClick={() => navigate('/cadastro')}>Cadastre-se aqui</span>
        </p>
      </div>
    </div>
  );
}

export default Login;