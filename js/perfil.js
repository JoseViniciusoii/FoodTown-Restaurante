async function carregarPerfil() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  document.getElementById("nome").value = usuario.nome;
  document.getElementById("cpf").value = usuario.cpf;
  document.getElementById("endereco").value = usuario.endereco;
}

async function salvarPerfil() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const nome = document.getElementById("nome").value;
  const cpf = document.getElementById("cpf").value;
  const endereco = document.getElementById("endereco").value;

  const { error } = await supabase
    .from('usuarios')
    .update({
      nome,
      cpf,
      endereco
    })
    .eq('id', usuario.id);

  if (error) {
    console.error(error);
    alert("Erro ao atualizar!");
  } else {
    alert("Perfil atualizado!");

    // atualiza localStorage
    usuario.nome = nome;
    usuario.cpf = cpf;
    usuario.endereco = endereco;

    localStorage.setItem("usuario", JSON.stringify(usuario));
  }
}