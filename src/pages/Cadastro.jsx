import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import './Login.css'; 

function Cadastro() {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [endereco, setEndereco] = useState('');
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase
        .from('usuarios')
        .insert([{ nome, cpf, email, senha, endereco, tipo: 'cliente' }]);

      if (error) throw error;

      alert("Cadastro realizado com sucesso! Faça seu login.");
      navigate('/login');
    } catch (err) {
      alert("Erro ao cadastrar: " + err.message);
    }
  };

  return (
    <div className="login-container">
      {/* Aumentamos a largura máxima apenas nesta box para acomodar as colunas */}
      <div className="login-box" style={{ maxWidth: '600px' }}>
        <h2>CADASTRO DE CLIENTE</h2>
        <p>Crie sua conta para fazer pedidos!</p>

        <form onSubmit={handleCadastro}>
          {/* Linha 1: Nome e CPF */}
          <div className="form-row" style={{ display: 'flex', gap: '15px' }}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Nome Completo</label>
              <input type="text" placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>CPF</label>
              <input type="text" placeholder="Seu CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} required />
            </div>
          </div>

          {/* Linha 2: E-mail e Senha */}
          <div className="form-row" style={{ display: 'flex', gap: '15px' }}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>E-mail</label>
              <input type="email" placeholder="Seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Senha</label>
              <input type="password" placeholder="Crie uma senha" value={senha} onChange={(e) => setSenha(e.target.value)} required />
            </div>
          </div>

          {/* Linha 3: Endereço (Largura total) */}
          <div className="input-group">
            <label>Endereço</label>
            <input
              type="text"
              placeholder="Seu endereço, ex: Rua das Flores"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">FINALIZAR CADASTRO</button>
        </form>

        <p className="signup-text">
          Já tem conta? <span className="signup-link" onClick={() => navigate('/login')}>Faça login aqui</span>
        </p>
      </div>
    </div>
  );
}

export default Cadastro;