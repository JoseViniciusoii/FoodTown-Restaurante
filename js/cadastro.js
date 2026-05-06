async function cadastrar() {
  const nome = document.getElementById('nome').value;
  const cpf = document.getElementById('cpf').value;
  const endereco = document.getElementById('endereco').value;
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;

  const { data, error } = await supabase
    .from('usuarios')
    .insert([
      {
        nome: nome,
        cpf: cpf,
        endereco: endereco,
        email: email,
        senha: senha
      }
    ]);

  if (error) {
    console.error(error);
    alert('Erro ao cadastrar!');
  } else {
    alert('Cadastro realizado com sucesso!');
  }
}


