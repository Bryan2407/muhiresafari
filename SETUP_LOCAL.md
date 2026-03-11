# 🚀 Setup para Desenvolvimento Local

## Pré-requisitos
- Node.js instalado
- MongoDB rodando localmente
- Backend Node.js configurado

## 📦 Passo 1: Rodar o Backend

```bash
cd backend
npm install
npm start
```

O backend deve estar rodando em `http://localhost:5000`

## 🌐 Passo 2: Rodar o Frontend Localmente

**IMPORTANTE**: O preview do Lovable não consegue acessar `localhost:5000`. Para desenvolvimento local, você precisa rodar o frontend localmente também.

### Opção A: Baixar o código via GitHub

1. Conecte seu projeto ao GitHub (botão GitHub no topo)
2. Clone o repositório localmente
3. Rode os comandos:

```bash
npm install
npm run dev
```

4. Acesse `http://localhost:5173`

### Opção B: Usar Dev Mode

1. Ative o Dev Mode (botão no topo)
2. Baixe os arquivos do projeto
3. Execute localmente conforme Opção A

## 🔧 Configuração da API

O arquivo `.env.local` já está configurado com:
```
VITE_API_URL=http://localhost:5000
```

## ⚠️ Problemas Comuns

### CORS Error
Se você ver erros de CORS no console, verifique se o backend tem:

```javascript
// server.js
app.use(cors());
```

### Backend não está rodando
Verifique se o backend está realmente em execução:
```bash
curl http://localhost:5000/api/packages
```

### Porta 5000 já está em uso
Mude a porta no backend e atualize `.env.local`:
```
VITE_API_URL=http://localhost:3001
```

## 📝 Estrutura de URLs

- **API Base**: `http://localhost:5000/api`
- **Uploads**: `http://localhost:5000/uploads`
- **Packages**: `http://localhost:5000/api/packages`
- **Accommodations**: `http://localhost:5000/api/acomodations`
- **Banners**: `http://localhost:5000/api/banners`

## 🚀 Para Produção

Quando fizer deploy do backend (Heroku, Railway, Render, etc):

1. Atualize a variável de ambiente no Lovable:
   - Vá em Settings → Environment Variables (quando disponível)
   
2. Ou publique o frontend com a URL de produção configurada

3. Certifique-se de que o backend aceita requisições do domínio Lovable:
```javascript
app.use(cors({
  origin: ['https://seu-dominio.lovable.app', 'http://localhost:5173']
}));
```
