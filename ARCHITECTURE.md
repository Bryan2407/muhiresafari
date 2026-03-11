# 🏗️ Arquitetura do Projeto

## Estrutura de Pastas

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── ui/             # Componentes UI base (shadcn)
│   └── ...             # Componentes específicos da aplicação
├── pages/              # Páginas/rotas da aplicação
├── services/           # Camada de serviços (comunicação com API)
├── hooks/              # Hooks personalizados
├── lib/                # Utilitários e helpers
├── contexts/           # Contextos React (estado global)
├── constants/          # Constantes e configurações
├── types/              # Definições de tipos TypeScript
├── assets/             # Imagens e arquivos estáticos
└── config/             # Configurações da aplicação
```

## Camadas da Arquitetura

### 1. Services (src/services/)
Responsável pela comunicação com o backend. Cada serviço encapsula as operações de uma entidade.

```typescript
import { authService } from "@/services";

// Login
const response = await authService.login({ email, password });

// Registro
await authService.register(data, profileImage);
```

**Serviços disponíveis:**
- `authService` - Autenticação e gestão de usuários
- `packagesService` - Pacotes turísticos
- `destinationsService` - Destinos
- `accommodationsService` - Acomodações
- `bannersService` - Banners do hero

### 2. Hooks (src/hooks/)
Hooks personalizados para lógica reutilizável.

```typescript
import { useAuth, useApi } from "@/hooks";

// Autenticação
const { user, isAuthenticated, login, logout } = useAuth();

// Chamadas de API com estado
const { data, isLoading, error, execute } = useApi(() => packagesService.getAll());
```

### 3. Lib (src/lib/)
Utilitários e helpers.

```typescript
import { cn, getImageUrl, sanitizeInput, env } from "@/lib";

// Concatenar classes CSS
className={cn("base-class", conditional && "optional-class")}

// Construir URL de imagem
const imageUrl = getImageUrl(package.image);

// Sanitizar input
const safeInput = sanitizeInput(userInput);

// Acessar variáveis de ambiente validadas
const apiUrl = env.VITE_API_URL;
```

### 4. Constants (src/constants/)
Valores constantes e configurações.

```typescript
import { ROUTES, ERROR_MESSAGES, UPLOAD } from "@/constants";

// Rotas
navigate(ROUTES.PROFILE);

// Mensagens
toast({ title: ERROR_MESSAGES.NETWORK });

// Configurações de upload
if (file.size > UPLOAD.MAX_FILE_SIZE) { ... }
```

### 5. Contexts (src/contexts/)
Estado global da aplicação.

- `AuthContext` - Gerencia autenticação, token JWT e dados do usuário

### 6. Types (src/types/)
Definições de tipos TypeScript.

```typescript
import type { User, LoginCredentials, RegisterData } from "@/types/user";
```

## Padrões de Código

### API Client
Todas as chamadas à API passam pelo `apiClient` centralizado que:
- Adiciona headers de autenticação automaticamente
- Trata erros de forma padronizada
- Suporta JSON e FormData

### Tratamento de Erros
O projeto inclui:
- `ErrorBoundary` global para capturar erros React
- `ApiError` para erros tipados da API
- Toast notifications para feedback ao usuário

### Validação
- Variáveis de ambiente validadas com Zod
- Inputs sanitizados com funções em `lib/sanitize.ts`

## Fluxo de Dados

```
Componente → Service → API Client → Backend
     ↑                                  ↓
     └────── Response/Error ←──────────┘
```

## Segurança

- Token JWT armazenado no localStorage
- Headers Authorization automáticos
- Sanitização de inputs
- Validação de URLs
- ErrorBoundary para falhas graceful
