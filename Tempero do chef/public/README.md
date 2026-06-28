# 🍕 Tempero do Chef

Site de receitas completo desenvolvido como Trabalho Prático da disciplina de Desenvolvimento Web — PUC Minas.

## 📋 Funcionalidades

- Home com carrossel de destaques, cards de receitas e gráfico por categoria
- Pesquisa de receitas por nome, descrição ou categoria
- Login e cadastro de usuários com controle de sessão via sessionStorage
- Marcação de receitas como favoritas (visível apenas para usuários logados)
- Página de favoritos do usuário logado
- Página de detalhes de cada receita
- CRUD completo de receitas restrito a administradores
- Layout responsivo com Bootstrap e CSS customizado

## 🛠 Tecnologias

- HTML5, CSS3, JavaScript (vanilla)
- JSON Server (API REST / back end)
- Node.js
- Font Awesome (ícones)
- Google Fonts

## 🚀 Como executar

1. Clone o repositório
2. Instale as dependências:
```bash
   npm install
```
3. Inicie o servidor:
```bash
   npm start
```
4. Acesse no navegador: `http://localhost:3000`

## 👤 Usuários de teste

| Login | Senha | Perfil |
|-------|-------|--------|
| admin | 123 | Administrador |
| user | 123 | Usuário comum |

## 📁 Estrutura do projeto

/db
  db.json
/public
  index.html
  login.html
  favoritos.html
  detalhes.html
  cadastro_itens.html
  /assets
    /css → styles.css
    /img → imagens do projeto
    /scripts → app.js, login.js
package.json

👨‍💻 Autor
Desenvolvido por Rodrigo Ventura — Engenharia de Software, PUC Minas.