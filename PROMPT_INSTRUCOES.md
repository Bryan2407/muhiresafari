# PROMPT - INSTRUÇÕES PARA CRIAR PÁGINA DE TURISMO COM API

## ESTRUTURA DA PÁGINA

Crie uma landing page de turismo com React + TypeScript + Tailwind CSS que contenha:

1. **Hero/Banner Carrossel**: Seção fullscreen com carrossel automático de banners
2. **Filtros de Categoria**: Botões de filtro para diferentes tipos de pacotes
3. **Busca**: Campo de pesquisa para destinos
4. **Sobre**: Seção sobre a empresa
5. **Pacotes**: Grid com 4 pacotes turísticos
6. **Acomodações**: Grid com 4 opções de hospedagem
7. **Features**: Destaques e diferenciais
8. **Footer**: Rodapé com informações de contato

---

## COMPONENTE HERO (Banner Carrossel)

**Arquivo**: `src/components/Hero.tsx`

### Requisitos:

1. **Importações necessárias**:
```typescript
import { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
```

2. **Configuração da API**:
```typescript
const API_BASE = "http://localhost:5000/api";
```

3. **Interface do Banner**:
```typescript
interface Banner {
  image: string;
  text: string;
  slogan: string;
}
```

4. **Banners de Fallback**: Criar array com pelo menos 4 banners locais usando imagens importadas

5. **Estados do React**:
```typescript
const [banners, setBanners] = useState(fallbackBanners);
const [loading, setLoading] = useState(true);
```

6. **Fetch da API no useEffect**:
   - Fazer `fetch` para `${API_BASE}/banners`
   - Converter resposta para JSON
   - **CRÍTICO**: Formatar URLs das imagens:
     ```typescript
     image: `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`
     ```
   - Atualizar estado com `setBanners(formattedBanners)`
   - Em caso de erro, manter fallbackBanners
   - Sempre executar `setLoading(false)` no `finally`

7. **Loading State**: Renderizar skeleton animado enquanto `loading === true`

8. **Carrossel**:
   - Usar componente `Carousel` com:
     - `opts={{ loop: true }}`
     - Plugin `Autoplay({ delay: 8000 })`
   - Altura fullscreen (`h-screen`)
   - Mapear banners em `CarouselItem`

9. **Estrutura de cada Banner**:
   - Div com `backgroundImage: url(${banner.image})`
   - Overlay escuro: `bg-gradient-to-b from-black/40 via-black/30 to-black/60`
   - Título: dividir texto em 2 partes
     - Primeira parte: texto branco normal
     - Últimas 2 palavras: gradiente colorido (`bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent`)
   - Slogan: texto grande responsivo com:
     - `text-lg md:text-xl lg:text-2xl`
     - `drop-shadow-lg`
     - `backdrop-blur-sm`
     - `bg-black/10`
     - `px-6 py-4 rounded-lg border border-white/10`

10. **Botões de navegação**: Estilizar com `bg-white/10 border-white/20 text-white hover:bg-white/20`

---

## COMPONENTE PACKAGES (Pacotes)

**Arquivo**: `src/components/Packages.tsx`

### Requisitos:

1. **Interface**:
```typescript
interface Package {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  duration: string;
}
```

2. **Mesmo processo de fetch**:
   - Endpoint: `${API_BASE}/packages`
   - Formatar imagens da mesma forma
   - Loading state com skeleton

3. **Renderização**:
   - Grid responsivo
   - Exibir apenas os primeiros 4 pacotes: `.slice(0, 4)`
   - Usar componente `PackageCard` para cada item
   - Botão "View All" para ver todos os pacotes

---

## COMPONENTE ACCOMMODATIONS (Acomodações)

**Arquivo**: `src/components/Accommodations.tsx`

### Requisitos:

1. **Interface**:
```typescript
interface Accommodation {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}
```

2. **Processo idêntico aos Packages**:
   - Endpoint: `${API_BASE}/acomod-package`
   - Formatação de imagens
   - Primeiros 4 resultados
   - Loading skeleton

---

## FORMATAÇÃO DE IMAGENS DA API

**CRÍTICO - Passo a passo da transformação**:

1. API retorna: `"uploads\\banners\\banner1.jpg"`

2. Remover `/api` da URL base:
   ```typescript
   API_BASE.replace("/api", "")
   // "http://localhost:5000/api" → "http://localhost:5000"
   ```

3. Substituir backslashes por forward slashes:
   ```typescript
   b.image.replace(/\\/g, '/')
   // "uploads\\banners\\banner1.jpg" → "uploads/banners/banner1.jpg"
   ```

4. Concatenar tudo:
   ```typescript
   `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`
   // Resultado: "http://localhost:5000/uploads/banners/banner1.jpg"
   ```

---

## ENDPOINTS DA API BACKEND

### GET /api/banners
```json
[
  {
    "image": "uploads\\banners\\banner1.jpg",
    "text": "Descubra Seu Próximo Destino de Sonho",
    "slogan": "Experiências únicas ao redor do mundo esperando por você"
  }
]
```

### GET /api/packages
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

### GET /api/acomod-package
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

---

## CONFIGURAÇÃO BACKEND NECESSÁRIA

1. **CORS habilitado**:
```javascript
const cors = require('cors');
app.use(cors());
```

2. **Servir arquivos estáticos**:
```javascript
app.use('/uploads', express.static('uploads'));
```

3. **Estrutura de pastas**:
```
backend/
├── uploads/
│   ├── banners/
│   ├── packages/
│   └── acomodations/
```

---

## DESIGN SYSTEM

**Usar apenas tokens semânticos do Tailwind**:
- Cores: `bg-primary`, `text-primary`, etc.
- Nunca usar cores diretas como `bg-white`, `text-black`
- Tudo em HSL no `index.css` e `tailwind.config.ts`

**Responsividade**:
- Mobile-first
- Breakpoints: `md:`, `lg:`, `xl:`

**Animações**:
- `animate-fade-in` para entrada
- `animate-pulse` para loading
- Transições suaves

---

## CHECKLIST FINAL

### Frontend:
- [ ] API_BASE = "http://localhost:5000/api"
- [ ] Função replace(/\\/g, '/') em todas as imagens
- [ ] setLoading(false) no finally
- [ ] Loading skeleton enquanto carrega
- [ ] Banners fallback para quando API estiver offline
- [ ] Carrossel com Autoplay de 8 segundos

### Backend:
- [ ] API rodando em localhost:5000
- [ ] CORS habilitado
- [ ] Pasta uploads com subpastas
- [ ] Express servindo arquivos estáticos
- [ ] Endpoints retornando JSON válido

### Teste:
- [ ] Abrir DevTools > Network
- [ ] Ver requisições para /api/banners, /api/packages, /api/acomod-package
- [ ] Status 200 OK
- [ ] Imagens carregando corretamente
- [ ] Sem erros no console
