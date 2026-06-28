const API = 'http://localhost:3000';

// ── Session ──
function getUser() {
  const u = sessionStorage.getItem('usuario');
  return u ? JSON.parse(u) : null;
}

function setUser(user) {
  sessionStorage.setItem('usuario', JSON.stringify(user));
}

function logout() {
  sessionStorage.removeItem('usuario');
  window.location.href = '/index.html';
}

// ── Toast ──
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── Navbar dinâmica ──
function renderNav() {
  const user = getUser();
  const nav = document.getElementById('nav-dynamic');
  if (!nav) return;

  if (user) {
    nav.innerHTML = `
      <li><a href="/favoritos.html">♡ Favoritos</a></li>
      ${user.admin ? '<li><a href="/cadastro_itens.html">Cadastro</a></li>' : ''}
      <li><a href="#" onclick="logout()" class="btn-nav">Sair (${user.nome.split(' ')[0]})</a></li>
    `;
  } else {
    nav.innerHTML = `
      <li><a href="/login.html" class="btn-nav">Entrar</a></li>
    `;
  }
}

// ── Favoritos ──
async function getFavoritosUsuario() {
  const user = getUser();
  if (!user) return [];
  const res = await fetch(`${API}/favoritos?usuarioId=${user.id}`);
  return res.json();
}

async function toggleFavorito(receitaId, btnEl) {
  const user = getUser();
  if (!user) { showToast('Faça login para favoritar receitas!'); return; }

  const favs = await getFavoritosUsuario();
  const existing = favs.find(f => f.receitaId === receitaId);

  if (existing) {
    await fetch(`${API}/favoritos/${existing.id}`, { method: 'DELETE' });
    if (btnEl) { btnEl.textContent = '♡'; btnEl.classList.remove('ativo'); }
    showToast('Removido dos favoritos');
  } else {
    await fetch(`${API}/favoritos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuarioId: user.id, receitaId })
    });
    if (btnEl) { btnEl.textContent = '♥'; btnEl.classList.add('ativo'); }
    showToast('Adicionado aos favoritos!');
  }
}

async function isFavorito(receitaId) {
  const favs = await getFavoritosUsuario();
  return favs.some(f => f.receitaId === receitaId);
}
