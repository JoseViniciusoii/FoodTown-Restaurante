async function login() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('email', email)
    .eq('senha', senha)
    .single();

  if (error || !data) {
    alert("Email ou senha inválidos!");
    return;
  }

  // salva usuário
  localStorage.setItem("usuario", JSON.stringify(data));

  alert("Login realizado com sucesso!");

  // 🔥 REDIRECIONAMENTO
  if (data.tipo === 'admin') {
    window.location.href = "admin.html";
  } else {
    window.location.href = "cliente.html";
  }
}