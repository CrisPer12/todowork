# Todo Work - Project Management Platform

Uma aplicação moderna e completa de gerenciamento de projetos com **Landing Page profissional** e **Board Kanban**, construída com Next.js 14, TypeScript, TailwindCSS e RSuite.

## 🌐 Rotas Disponíveis

- **Landing Page**: `/` - Página inicial com Hero, Features, Pricing e CTA
- **Board Kanban**: `/board` - Interface de gerenciamento de tarefas estilo Kanban

## 🏗️ Arquitetura

Este projeto segue uma **arquitetura baseada em features** (feature-based architecture) para máxima escalabilidade e manutenibilidade.

```
src/
├── app/                          # Next.js App Router
│   ├── board/                   # Board page
│   │   └── page.tsx             # Board (/board)
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing (/)
│   └── globals.css              # Global styles
│
├── features/                     # Feature modules
│   ├── landing/                 # Landing feature
│   │   ├── components/          # Hero, Features, Pricing, etc.
│   │   ├── constants/           # Pricing data
│   │   └── types/               # Landing types
│   │
│   └── board/                   # Board feature
│       ├── components/          # Sidebar, Header, Column, TaskCard
│       ├── data/                # Mock tasks
│       ├── types/               # Task, Column types
│       └── utils/               # Progress colors
│
├── components/                   # Shared components
│   ├── layout/                  # Navbar
│   └── ui/                      # UI primitives (future)
│
├── config/                      # Configuration
│   ├── site.ts                  # Site metadata
│   └── constants.ts             # Global constants
│
└── lib/                         # Utilities
    └── utils.ts                 # Helper functions
```

Para documentação detalhada da arquitetura, veja [ARCHITECTURE.md](./ARCHITECTURE.md).

## 🎨 Design System

### Cores
- **Background Principal**: `#0a0a0a` (preto profundo)
- **Background Secundário**: `#1e1e1e` (cinza escuro)
- **Texto Primário**: `#ffffff` (branco)
- **Texto Secundário**: `#9ca3af` (cinza)
- **Accent**: Gradientes de `purple-500` a `pink-500`

### Componentes

#### Landing Page
- **Hero**: Headline, CTAs, prova social, background animado
- **Features**: 6 cards com ícones e gradientes
- **Pricing**: 3 planos (Starter, Professional, Enterprise)
- **CTA**: Conversão final com trust badges
- **Footer**: Links, contato, social media

#### Board Kanban
- **Sidebar**: Navegação hierárquica com seções colapsáveis
- **Header**: Busca, filtros, notificações, perfil
- **Columns**: 3 colunas (To do, In progress, Done)
- **TaskCard**: Progresso dinâmico, comentários, anexos, avatares

## 🛠️ Tecnologias

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática
- **TailwindCSS 4**: Utility-first CSS
- **RSuite**: Biblioteca de componentes (Progress Bar)
- **Heroicons**: Ícones SVG
- **Geist Font**: Tipografia moderna

## 📦 Estrutura de Dados

### Task Interface
```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  progress: number;
  maxProgress: number;
  date: string;
  comments?: number;
  attachments?: number;
  assignees?: string[];
}
```

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start
```

Acesse: `http://localhost:3000`

## 📝 Import Paths

### Absolute Imports
```typescript
// Features
import { Hero } from '@/features/landing/components';
import { TaskCard } from '@/features/board/components';

// Config
import { SITE_CONFIG } from '@/config/site';
import { ROUTES } from '@/config/constants';

// Shared
import { Navbar } from '@/components/layout';
import { cn } from '@/lib/utils';
```

### Relative Imports (dentro de features)
```typescript
// Inside board feature
import { Task } from '../types';
import { getProgressColor } from '../utils/progressColors';
```

## 🎯 Próximos Passos

### Funcionalidades
1. [ ] Drag & Drop nas tasks
2. [ ] CRUD de tarefas
3. [ ] Autenticação
4. [ ] Persistência de dados
5. [ ] Notificações em tempo real

### Landing Page
1. [ ] Blog section
2. [ ] Testimonials
3. [ ] FAQ
4. [ ] Contact form
5. [ ] Newsletter

### Otimizações
1. [ ] SEO meta tags
2. [ ] Analytics
3. [ ] A/B testing
4. [ ] Lazy loading
5. [ ] Framer Motion animations

## 📚 Documentação

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitetura detalhada

## 🎨 Customização

Para personalizar o tema, edite as variáveis CSS em `src/app/globals.css`:

```css
:root {
  --background: #0a0a0a;
  --foreground: #ededed;
}
```

Para ajustar cores da barra de progresso, modifique `src/features/board/utils/progressColors.ts`.

## 📊 Métricas

| Métrica | Valor |
|---------|-------|
| **Componentes** | 12 |
| **Features** | 2 (Landing, Board) |
| **Páginas** | 2 (/, /board) |
| **Linhas de Código** | ~1.500 |
| **Consistência** | 100% |
| **Responsividade** | ✅ Full |

---

**Desenvolvido com foco em Clean Architecture, escalabilidade e boas práticas de desenvolvimento.**
