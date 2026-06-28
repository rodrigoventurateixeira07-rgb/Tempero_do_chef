// ── Redireciona se já estiver logado ──
if (getUser()) window.location.href = '/index.html';

// ── Alternar entre telas ──
function trocarTela(tela) {
  document.getElementById('card-login').style.display = tela === 'login' ? 'block' : 'none';
  document.getElementById('card-cadastro').style.display = tela === 'cadastro' ? 'block' : 'none';
}

// ── Exibir mensagem de erro/sucesso ──
function msg(id, texto, tipo) {
  document.getElementById(id).innerHTML =
    `<div class="alert alert-${tipo}">${texto}</div>`;
}

// ── Login ──
async function fazerLogin() {
  const login = document.getElementById('login-input').value.trim();
  const senha = document.getElementById('senha-input').value.trim();

  if (!login || !senha) {
    msg('msg-login', 'Preencha todos os campos.', 'error');
    return;
  }

  const res = await fetch(`${API}/usuarios?login=${login}&senha=${senha}`);
  const users = await res.json();

  if (users.length === 0) {
    msg('msg-login', 'Login ou senha incorretos.', 'error');
  } else {
    setUser(users[0]);
    window.location.href = '/index.html';
  }
}

// ── Cadastro ──
async function cadastrar() {
  const nome  = document.getElementById('cad-nome').value.trim();
  const login = document.getElementById('cad-login').value.trim();
  const email = document.getElementById('cad-email').value.trim();
  const senha = document.getElementById('cad-senha').value.trim();

  if (!nome || !login || !email || !senha) {
    msg('msg-cadastro', 'Preencha todos os campos.', 'error');
    return;
  }

  // Verifica se login já existe
  const check = await fetch(`${API}/usuarios?login=${login}`);
  const existing = await check.json();
  if (existing.length > 0) {
    msg('msg-cadastro', 'Este login já está em uso.', 'error');
    return;
  }

  const res = await fetch(`${API}/usuarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, login, email, senha, admin: false })
  });

  const newUser = await res.json();
  setUser(newUser);
  window.location.href = '/index.html';
}

// ── Enter para submeter ──
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    if (document.getElementById('card-login').style.display !== 'none') fazerLogin();
    else cadastrar();
  }
});
