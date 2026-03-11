# 🌍 Muhire Safari - Plataforma de Turismo

Aplicação full-stack de turismo com frontend React + Backend Node.js/MongoDB.

## 📋 Estrutura do Projeto

```
Frontend (Lovable/React)
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── pages/          # Páginas da aplicação
│   └── config/
│       └── api.ts      # Configuração centralizada da API
└── .env.local          # Variáveis de ambiente

Backend (Node.js/Express/MongoDB)
├── models/             # Schemas do MongoDB
├── controllers/        # Lógica de negócio
├── routes/             # Rotas da API
└── uploads/            # Arquivos de upload
```

## 🚀 Setup Rápido

### 1️⃣ Backend (Primeiro!)

```bash
cd backend
npm install

# Configure o MongoDB em .env
MONGO_URI=mongodb://127.0.0.1:27017/muhiresafari
ADMIN_SECRET_CODE=MUHIRE-ADMIN-2025
JWT_SECRET=supersecretkey123
PORT=5000

# Rode o servidor
npm start
```

✅ Backend rodando em: `http://localhost:5000`

### 2️⃣ Frontend Local

**Importante**: O preview do Lovable NÃO consegue acessar seu localhost. Para desenvolvimento, rode localmente:

```bash
# Clone via GitHub (conecte o projeto primeiro)
git clone [seu-repositorio]
cd [nome-do-projeto]

npm install
npm run dev
```

✅ Frontend rodando em: `http://localhost:5173`

## 🔧 Configuração da API

O frontend usa variáveis de ambiente para conectar ao backend:

**`.env.local`** (já configurado):
```bash
VITE_API_URL=http://localhost:5000
```

Para produção, mude para sua URL deployada:
```bash
VITE_API_URL=https://seu-backend.herokuapp.com
```

## 📡 Endpoints da API

### Packages (Pacotes)
- `GET /api/packages` - Listar todos
- `GET /api/packages/:id` - Detalhes
- `POST /api/packages` - Criar (requer imagem)
- `PUT /api/packages/:id` - Atualizar
- `DELETE /api/packages/:id` - Deletar

### Accommodations (Acomodações)
- `GET /api/acomodations` - Listar todas
- `GET /api/acomodations/:id` - Detalhes
- `POST /api/acomodations` - Criar (múltiplas imagens)
- `PUT /api/acomodations/:id` - Atualizar
- `DELETE /api/acomodations/:id` - Deletar

### Accommodation Packages
- `GET /api/acomod-package` - Listar todos
- `GET /api/acomod-package/:id` - Detalhes
- `POST /api/acomod-package` - Criar
- `PUT /api/acomod-package/:id` - Atualizar
- `DELETE /api/acomod-package/:id` - Deletar

### Banners
- `GET /api/banners` - Listar todos
- `GET /api/banners/:id` - Detalhes
- `POST /api/banners` - Criar (imagem/vídeo)
- `PUT /api/banners/:id` - Atualizar
- `DELETE /api/banners/:id` - Deletar

### Auth
- `POST /api/auth/signup-admin` - Cadastro admin
- `POST /api/auth/login-admin` - Login admin

## ⚠️ Problemas Comuns

### "Failed to fetch" no console

**Causa**: Backend não está rodando ou há problema de CORS.

**Solução**:
1. Verifique se o backend está em execução:
   ```bash
   curl http://localhost:5000/api/packages
   ```

2. Rode o frontend localmente (não use o preview do Lovable)

3. Confirme que o backend tem CORS habilitado:
   ```javascript
   // server.js
   app.use(cors());
   ```

### CORS Error

**Solução**: No backend, configure CORS para aceitar localhost:
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000']
}));
```

### Imagens não carregam

**Solução**: Verifique se a pasta `uploads/` existe e tem permissões:
```bash
cd backend
mkdir -p uploads/packages uploads/acomodations uploads/banners uploads/blogs uploads/gallery
```

### Porta 5000 já está em uso

**Solução**: 
1. Mude a porta no backend (arquivo `.env`)
2. Atualize `.env.local` no frontend:
   ```
   VITE_API_URL=http://localhost:3001
   ```

## 🌐 Deploy para Produção

### Backend (Heroku/Railway/Render)

1. Faça deploy do backend em uma plataforma cloud
2. Configure as variáveis de ambiente no serviço
3. Anote a URL de produção (ex: `https://seu-app.herokuapp.com`)

### Frontend (Lovable)

1. No Lovable, atualize a URL da API para produção
2. Clique em "Publish" para fazer deploy

### Backend CORS para Produção

Atualize o backend para aceitar requisições do domínio Lovable:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://seu-dominio.lovable.app'
  ]
}));
```

## 📝 Estrutura do Banco de Dados

### Collections MongoDB

- **packages** - Pacotes de viagem
- **acomodpackages** - Categorias de acomodações
- **acomodations** - Acomodações individuais
- **banners** - Banners do hero
- **blogs** - Posts do blog
- **destinations** - Destinos
- **users** - Administradores
- **clients** - Usuários/clientes
- **payments** - Pagamentos (Flutterwave)

## 🛠️ Tecnologias

**Frontend:**
- React 18 + TypeScript
- Vite
- TailwindCSS
- Shadcn/ui
- React Router v6

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Multer (upload de arquivos)
- Bcrypt (hash de senhas)

## 📞 Suporte

- **Documentação Lovable**: https://docs.lovable.dev
- **Issues**: Abra uma issue no repositório do projeto

## 🔐 Segurança

⚠️ **IMPORTANTE**: 
- Nunca commite arquivos `.env` com credenciais reais
- Use variáveis de ambiente para dados sensíveis
- Em produção, configure CORS corretamente
- Use HTTPS para APIs em produção
