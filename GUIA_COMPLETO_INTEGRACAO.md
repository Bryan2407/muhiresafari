# GUIA COMPLETO - INTEGRAÇÃO API COM REACT

## 📋 ÍNDICE
1. [Visão Geral da Arquitetura](#visão-geral)
2. [Estrutura da API Backend](#estrutura-api)
3. [Como o Banner Funciona](#banner)
4. [Como os Pacotes Funcionam](#pacotes)
5. [Como as Acomodações Funcionam](#acomodacoes)
6. [Solução de Problemas](#problemas)
7. [Checklist de Verificação](#checklist)

---

## 📐 VISÃO GERAL DA ARQUITETURA

### Fluxo de Dados Completo

```
[API Backend] → [Fetch no React] → [Estado Local] → [Renderização UI]
localhost:5000      useEffect         useState        JSX Components
```

### Tecnologias Usadas
- **Frontend**: React + TypeScript + Vite
- **Estilização**: Tailwind CSS
- **Carrossel**: Embla Carousel + Autoplay
- **Backend**: Express.js (assumido)
- **API Base URL**: `http://localhost:5000/api`

---

## 🔌 ESTRUTURA DA API BACKEND

### Endpoints Necessários

#### 1. **GET /api/banners**
Retorna array de banners para o carrossel principal.

**Resposta Esperada (JSON):**
```json
[
  {
    "image": "uploads\\banners\\banner1.jpg",
    "text": "Descubra Seu Próximo Destino de Sonho",
    "slogan": "Experiências únicas ao redor do mundo esperando por você"
  },
  {
    "image": "uploads\\banners\\banner2.jpg",
    "text": "Ilhas Gregas Paradisíacas",
    "slogan": "Explore as maravilhosas ilhas da Grécia"
  }
]
```

**Campos:**
- `image` (string): Caminho relativo da imagem (pode ter \\ ou /)
- `text` (string): Título principal do banner
- `slogan` (string): Subtítulo/descrição do banner

---

#### 2. **GET /api/packages**
Retorna array de pacotes turísticos.

**Resposta Esperada (JSON):**
```json
[
  {
    "id": 1,
    "name": "Safari Serengeti Completo",
    "description": "7 dias explorando a vida selvagem",
    "price": 2500,
    "image": "uploads\\packages\\safari1.jpg",
    "duration": "7 dias"
  }
]
```

**Campos:**
- `id` (number): ID único do pacote
- `name` (string): Nome do pacote
- `description` (string): Descrição curta
- `price` (number): Preço em USD
- `image` (string): Caminho da imagem
- `duration` (string): Duração do pacote

---

#### 3. **GET /api/acomod-package**
Retorna array de acomodações.

**Resposta Esperada (JSON):**
```json
[
  {
    "id": 1,
    "name": "Luxury Safari Lodge",
    "description": "Lodge de luxo com vista para savana",
    "price": 450,
    "image": "uploads\\acomodations\\lodge1.jpg"
  }
]
```

**Campos:**
- `id` (number): ID único da acomodação
- `name` (string): Nome da acomodação
- `description` (string): Descrição
- `price` (number): Preço por noite
- `image` (string): Caminho da imagem

---

## 🎬 COMO O BANNER FUNCIONA (DETALHADO)

### Localização do Componente
**Arquivo:** `src/components/Hero.tsx`

### Passo 1: Configuração Inicial

```typescript
const API_BASE = "http://localhost:5000/api";
```
- Define a URL base da API
- Todas as requisições usam essa constante

---

### Passo 2: Interface TypeScript

```typescript
interface Banner {
  image: string;
  text: string;
  slogan: string;
}
```
- Define o tipo de dados do banner
- Garante type-safety no TypeScript

---

### Passo 3: Banners de Fallback

```typescript
const fallbackBanners = [
  {
    image: heroImage,
    text: "Descubra Seu Próximo Destino de Sonho",
    slogan: "Experiências únicas ao redor do mundo esperando por você"
  },
  // ... mais banners
];
```

**Por que existem?**
- Caso a API esteja offline
- Caso não haja banners no banco de dados
- Para desenvolvimento sem backend

---

### Passo 4: Estados do React

```typescript
const [banners, setBanners] = useState(fallbackBanners);
const [loading, setLoading] = useState(true);
```

**Estado `banners`:**
- Armazena array de banners (da API ou fallback)
- Valor inicial: fallbackBanners

**Estado `loading`:**
- Controla exibição do loading skeleton
- Valor inicial: `true`

---

### Passo 5: Carregamento dos Dados (useEffect)

```typescript
useEffect(() => {
  const loadBanners = async () => {
    try {
      // 1. Fazer requisição
      const res = await fetch(`${API_BASE}/banners`);
      
      // 2. Converter para JSON
      const data: Banner[] = await res.json();
      
      // 3. Verificar se há dados
      if (data && data.length > 0) {
        // 4. Formatar banners
        const formattedBanners = data.map((b) => ({
          image: `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`,
          text: b.text || "",
          slogan: b.slogan || ""
        }));
        
        // 5. Atualizar estado
        setBanners(formattedBanners);
      }
    } catch (err) {
      console.error("Erro ao carregar banners da API:", err);
      // Mantém fallbackBanners em caso de erro
    } finally {
      setLoading(false);
    }
  };

  loadBanners();
}, []);
```

---

### 🔍 DETALHAMENTO DA FORMATAÇÃO DE IMAGENS

#### Problema: Caminhos com Backslashes do Windows

A API pode retornar:
```
"uploads\\banners\\banner1.jpg"
```

#### Solução: Formatação de URL

```typescript
const formattedBanners = data.map((b) => ({
  image: `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`
}));
```

**Passo a Passo da Transformação:**

1. **API_BASE original:**
   ```
   "http://localhost:5000/api"
   ```

2. **Remover "/api":**
   ```javascript
   API_BASE.replace("/api", "")
   // Resultado: "http://localhost:5000"
   ```

3. **Caminho da imagem original:**
   ```
   "uploads\\banners\\banner1.jpg"
   ```

4. **Substituir backslashes:**
   ```javascript
   b.image.replace(/\\/g, '/')
   // Resultado: "uploads/banners/banner1.jpg"
   ```

5. **URL Final:**
   ```javascript
   `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`
   // Resultado: "http://localhost:5000/uploads/banners/banner1.jpg"
   ```

---

### Passo 6: Loading State

```typescript
if (loading) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-muted">
      <div className="animate-pulse text-center">
        <div className="h-12 w-64 bg-muted-foreground/20 rounded-lg mx-auto mb-4"></div>
        <div className="h-6 w-96 bg-muted-foreground/20 rounded-lg mx-auto"></div>
      </div>
    </section>
  );
}
```

**O que acontece:**
- Mostra skeleton animado enquanto carrega
- Usa classes do Tailwind (`animate-pulse`)
- Evita tela em branco durante carregamento

---

### Passo 7: Renderização do Carrossel

```typescript
return (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <Carousel
      opts={{ loop: true }}
      plugins={[
        Autoplay({
          delay: 8000, // 8 segundos entre slides
        }),
      ]}
      className="w-full h-full"
    >
      <CarouselContent className="h-screen">
        {banners.map((banner, index) => (
          <CarouselItem key={index} className="h-screen">
            {/* Conteúdo do banner */}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  </section>
);
```

**Configurações do Carrossel:**
- `loop: true` - Volta ao início após último slide
- `Autoplay delay: 8000` - Troca automática a cada 8 segundos
- `h-screen` - Altura 100% da tela

---

### Passo 8: Estrutura de Cada Banner

```typescript
<CarouselItem key={index} className="h-screen">
  <div className="relative h-full w-full">
    {/* CAMADA 1: Imagem de Fundo */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${banner.image})` }}
    >
      {/* CAMADA 2: Overlay Escuro */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
    </div>
    
    {/* CAMADA 3: Conteúdo de Texto */}
    <div className="relative z-10 h-full flex items-center justify-center text-center px-4 max-w-5xl mx-auto">
      <div className="animate-fade-in">
        {/* Título */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          {banner.text.split(" ").slice(0, -2).join(" ")}
          <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mt-2">
            {banner.text.split(" ").slice(-2).join(" ")}
          </span>
        </h1>
        
        {/* Slogan */}
        <p className="text-lg md:text-xl lg:text-2xl text-white mb-8 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg backdrop-blur-sm bg-black/10 px-6 py-4 rounded-lg border border-white/10">
          {banner.slogan}
        </p>
      </div>
    </div>
  </div>
</CarouselItem>
```

---

### 🎨 DETALHAMENTO DO ESTILO DO TEXTO

#### Título com Gradiente

```typescript
<h1>
  {banner.text.split(" ").slice(0, -2).join(" ")}
  <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
    {banner.text.split(" ").slice(-2).join(" ")}
  </span>
</h1>
```

**Exemplo:**
- Texto original: "Descubra Seu Próximo Destino de Sonho"
- Primeira parte: "Descubra Seu Próximo Destino" (branco)
- Segunda parte: "de Sonho" (gradiente colorido)

**Como funciona:**
1. `split(" ")` - Divide em palavras
2. `slice(0, -2)` - Pega todas menos as 2 últimas
3. `slice(-2)` - Pega apenas as 2 últimas
4. Gradiente aplicado apenas na segunda parte

---

#### Slogan Estilizado

```typescript
<p className="text-lg md:text-xl lg:text-2xl text-white mb-8 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg backdrop-blur-sm bg-black/10 px-6 py-4 rounded-lg border border-white/10">
  {banner.slogan}
</p>
```

**Classes Aplicadas:**
- `text-lg md:text-xl lg:text-2xl` - Tamanhos responsivos
- `drop-shadow-lg` - Sombra no texto
- `backdrop-blur-sm` - Desfoque do fundo
- `bg-black/10` - Fundo preto 10% opacidade
- `border border-white/10` - Borda branca 10% opacidade
- `rounded-lg` - Cantos arredondados

---

## 📦 COMO OS PACOTES FUNCIONAM

### Localização
**Arquivo:** `src/components/Packages.tsx`

### Estrutura Similar ao Banner

1. **Fetch da API:**
```typescript
const res = await fetch(`${API_BASE}/packages`);
const data = await res.json();
```

2. **Formatação de Imagens:**
```typescript
const formattedPackages = data.map(pkg => ({
  ...pkg,
  image: `http://localhost:5000/${pkg.image.replace(/\\/g, '/')}`
}));
```

3. **Exibição dos Primeiros 4:**
```typescript
{formattedPackages.slice(0, 4).map((pkg) => (
  <PackageCard key={pkg.id} {...pkg} />
))}
```

---

## 🏨 COMO AS ACOMODAÇÕES FUNCIONAM

### Localização
**Arquivo:** `src/components/Accommodations.tsx`

### Processo Idêntico aos Pacotes

1. Endpoint: `/api/acomod-package`
2. Formatação de imagem igual
3. Exibe primeiros 4 resultados

---

## 🔧 SOLUÇÃO DE PROBLEMAS

### ❌ Problema 1: Imagens Não Aparecem

**Sintomas:**
- Texto do banner aparece
- Imagem não carrega
- Console mostra erro 404

**Causas Possíveis:**

1. **Caminho da Imagem Incorreto**
   
   ✅ **Verificar:**
   ```javascript
   console.log(banner.image);
   // Deve mostrar: "http://localhost:5000/uploads/banners/banner1.jpg"
   ```

2. **Backslashes não Convertidos**
   
   ✅ **Solução:**
   ```javascript
   .replace(/\\/g, '/')
   ```

3. **Pasta uploads Não Existe no Backend**
   
   ✅ **Verificar no Backend:**
   ```bash
   backend/
   ├── uploads/
   │   ├── banners/
   │   │   └── banner1.jpg
   │   ├── packages/
   │   └── acomodations/
   ```

4. **Backend Não Serve Arquivos Estáticos**
   
   ✅ **Adicionar no Express:**
   ```javascript
   app.use('/uploads', express.static('uploads'));
   ```

---

### ❌ Problema 2: CORS Error

**Sintoma:**
```
Access to fetch at 'http://localhost:5000/api/banners' from origin 'http://localhost:5173' has been blocked by CORS policy
```

✅ **Solução no Backend:**
```javascript
const cors = require('cors');
app.use(cors());
```

---

### ❌ Problema 3: API Retorna Array Vazio

**Sintoma:**
- API funciona (200 OK)
- Retorna `[]`
- Mostra banners fallback

✅ **Verificar:**
1. Banco de dados tem registros?
2. Query SQL está correta?
3. Campos estão sendo retornados?

---

### ❌ Problema 4: Loading Infinito

**Sintoma:**
- Fica eternamente no skeleton
- Nunca mostra banners

✅ **Adicionar Debug:**
```typescript
useEffect(() => {
  const loadBanners = async () => {
    try {
      console.log('1. Iniciando fetch...');
      const res = await fetch(`${API_BASE}/banners`);
      console.log('2. Resposta recebida:', res.status);
      
      const data = await res.json();
      console.log('3. Dados:', data);
      
      // ... resto do código
    } catch (err) {
      console.error('ERRO:', err);
    } finally {
      console.log('4. Finalizando...');
      setLoading(false);
    }
  };
  loadBanners();
}, []);
```

---

## ✅ CHECKLIST DE VERIFICAÇÃO

### Backend

- [ ] API está rodando em `localhost:5000`
- [ ] Endpoint `/api/banners` retorna JSON válido
- [ ] Endpoint `/api/packages` retorna JSON válido
- [ ] Endpoint `/api/acomod-package` retorna JSON válido
- [ ] CORS está habilitado
- [ ] Pasta `uploads` existe
- [ ] Express serve arquivos estáticos: `app.use('/uploads', express.static('uploads'))`
- [ ] Imagens existem fisicamente nas pastas

### Frontend

- [ ] `API_BASE` está correto: `http://localhost:5000/api`
- [ ] Função `replace(/\\/g, '/')` está presente
- [ ] `setLoading(false)` está no `finally`
- [ ] Componentes importam `useEffect` e `useState`
- [ ] Carrossel tem plugin `Autoplay` instalado

### Teste Manual

1. **Abrir DevTools (F12)**
2. **Aba Network:**
   - Ver requisição para `/api/banners`
   - Status deve ser 200
   - Preview deve mostrar array de objetos

3. **Aba Console:**
   - Não deve ter erros vermelhos
   - Verificar logs de debug

4. **Testar URL da Imagem Direto:**
   - Copiar URL da imagem do console
   - Colar no navegador
   - Imagem deve aparecer

---

## 🎯 RESUMO EXECUTIVO

### Como Tudo se Conecta

1. **React faz fetch** → `http://localhost:5000/api/banners`
2. **Backend retorna** → `[{ image: "uploads\\banners\\1.jpg", ... }]`
3. **React formata** → `"http://localhost:5000/uploads/banners/1.jpg"`
4. **React renderiza** → `<div style={{ backgroundImage: url(...) }} />`
5. **Navegador busca** → `http://localhost:5000/uploads/banners/1.jpg`
6. **Express serve** → Arquivo físico da pasta uploads

### Pontos Críticos

⚠️ **A imagem NÃO aparece se:**
- Caminho tem `\\` ao invés de `/`
- Express não serve `/uploads`
- Arquivo não existe fisicamente
- CORS bloqueia requisição
- URL final está incorreta

✅ **Tudo funciona quando:**
- API retorna dados corretos
- Backslashes são convertidos
- Express serve arquivos estáticos
- Imagens existem nas pastas
- CORS está habilitado

---

## 🚀 PRÓXIMOS PASSOS

1. **Adicionar Paginação** aos pacotes e acomodações
2. **Implementar Busca/Filtros** usando CategoryFilters
3. **Otimizar Imagens** (lazy loading, WebP)
4. **Cache de API** com React Query
5. **Variáveis de Ambiente** para API_BASE

---

**Criado para:** Muhire Safari Project  
**Data:** 2025-10-26  
**Versão:** 1.0
