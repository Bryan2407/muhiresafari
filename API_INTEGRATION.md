# 🔌 Integração com API do Backend

Este projeto React agora está configurado para se conectar com sua API Node.js rodando em `http://localhost:5000`.

## ✅ O que foi implementado

### 1. **Hero/Banner** (src/components/Hero.tsx)
- Conectado ao endpoint: `GET /api/banners`
- Carrega banners dinamicamente da sua API
- Transição automática a cada 8 segundos
- Fallback com banners de exemplo caso a API esteja offline

### 2. **Pacotes** (src/components/Packages.tsx)
- Conectado ao endpoint: `GET /api/packages`
- Exibe até 4 pacotes principais
- Imagens carregadas de: `http://localhost:5000/uploads/packages/`
- Estado de loading com skeleton animado

### 3. **Acomodações** (src/components/Accommodations.tsx)
- Conectado ao endpoint: `GET /api/acomod-package`
- Exibe até 4 acomodações principais
- Imagens carregadas dinamicamente
- Estado de loading com skeleton animado

### 4. **Filtros de Categoria** (src/components/CategoryFilters.tsx)
- Botões de filtro por categoria
- Pronto para implementar lógica de filtro

### 5. **Design System**
- Tema inspirado em safári/Ruanda (verdes e laranjas)
- Cores configuradas em `src/index.css`
- Sistema de cores HSL totalmente configurável

## 🚀 Como usar

### 1. Certifique-se que sua API está rodando:
```bash
# No diretório do seu backend
node server.js
# ou
npm start
```

### 2. Inicie este projeto React:
```bash
# No diretório deste projeto
npm run dev
```

### 3. Acesse:
```
http://localhost:8080
```

## 📡 Endpoints esperados

Sua API deve responder nos seguintes endpoints:

### Banners
```
GET http://localhost:5000/api/banners
```
Resposta esperada:
```json
[
  {
    "image": "uploads/banners/banner1.jpg",
    "text": "Título do Banner",
    "slogan": "Slogan do Banner"
  }
]
```

### Pacotes
```
GET http://localhost:5000/api/packages
```
Resposta esperada:
```json
[
  {
    "name": "Nome do Pacote",
    "image": "package1.jpg",
    "location": "Localização",
    "rating": 4.5,
    "price": "1500",
    "duration": "7 dias",
    "people": "2-4 pessoas"
  }
]
```

### Acomodações
```
GET http://localhost:5000/api/acomod-package
```
Resposta esperada:
```json
[
  {
    "name": "Nome da Acomodação",
    "image": "uploads/accommodations/acomod1.jpg",
    "location": "Localização",
    "rating": 4.8,
    "price": "500",
    "people": "2 pessoas"
  }
]
```

## 🎨 Personalizando cores

Edite o arquivo `src/index.css` para personalizar o tema:

```css
:root {
  --primary: 145 55% 38%;      /* Verde principal */
  --secondary: 35 75% 55%;     /* Laranja/dourado */
  --accent: 150 65% 45%;       /* Verde accent */
  /* ... mais cores */
}
```

## 🔧 Próximos passos

Para completar a integração você pode:

1. **Implementar busca funcional** no componente Search
2. **Adicionar filtros dinâmicos** no CategoryFilters
3. **Criar páginas de detalhes** para pacotes e acomodações
4. **Adicionar paginação** para listar todos os itens
5. **Implementar carrinho/reserva** de pacotes

## 💡 Dicas

- Se a API estiver offline, os componentes mostrarão dados de exemplo (fallback)
- Todos os toasts de erro/sucesso aparecem automaticamente
- Os estados de loading garantem boa UX durante o carregamento
- O projeto já está otimizado para SEO e responsivo

## 🐛 Troubleshooting

### Erro CORS
Se encontrar erro de CORS, adicione no seu backend:
```javascript
app.use(cors({
  origin: 'http://localhost:8080'
}));
```

### Imagens não carregam
Verifique se:
- A pasta `uploads/` está no lugar correto
- O servidor está servindo arquivos estáticos
- Os caminhos nas respostas da API estão corretos

### API não responde
- Confirme que a API está rodando na porta 5000
- Teste os endpoints diretamente no navegador ou Postman
- Verifique o console do navegador para erros de rede
