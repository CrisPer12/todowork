# Architecture Documentation

## Overview

This project follows a **feature-based architecture** using Next.js 14 App Router with TypeScript, TailwindCSS, and RSuite. The structure is designed for maximum scalability, maintainability, and clarity.

## Directory Structure

```
src/
├── app/                          # Next.js App Router (Pages & Routing)
│   ├── board/                   # Board page route
│   │   └── page.tsx             # Board page (/board)
│   ├── layout.tsx               # Root layout (fonts, metadata)
│   ├── page.tsx                 # Landing page (/)
│   ├── globals.css              # Global styles
│   └── favicon.ico              # Site favicon
│
├── features/                     # Feature-based modules
│   ├── landing/                 # Landing page feature
│   │   ├── components/          # Landing-specific components
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── CTA.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── index.ts         # Barrel exports
│   │   ├── constants/           # Landing constants
│   │   │   └── pricing.ts       # Pricing plans data
│   │   └── types/               # Landing-specific types
│   │       └── index.ts
│   │
│   └── board/                   # Board/Kanban feature
│       ├── components/          # Board-specific components
│       │   ├── Sidebar.tsx      # Navigation sidebar
│       │   ├── Header.tsx       # Board header
│       │   ├── Column.tsx       # Kanban column
│       │   ├── TaskCard.tsx     # Task card
│       │   └── index.ts         # Barrel exports
│       ├── data/                # Board data
│       │   └── mockTasks.ts     # Mock task data
│       ├── types/               # Board types
│       │   └── index.ts         # Task, Column interfaces
│       └── utils/               # Board utilities
│           └── progressColors.ts # Progress bar color logic
│
├── components/                   # Shared/Common components
│   ├── ui/                      # UI primitives (future)
│   │   └── index.ts
│   └── layout/                  # Layout components
│       ├── Navbar.tsx           # Shared navigation
│       └── index.ts             # Barrel exports
│
├── lib/                         # External library configs
│   └── utils.ts                 # Utility functions (cn, formatDate, etc.)
│
├── config/                      # App configuration
│   ├── site.ts                  # Site metadata, contact info
│   └── constants.ts             # Global constants (routes, storage keys)
│
└── types/                       # Global TypeScript types (future)
    └── index.ts
```

## Architecture Principles

### 1. Feature-Based Organization

**Why?** Features are isolated, making them easier to understand, test, and maintain.

- Each feature has its own `components/`, `types/`, `utils/`, and `data/`
- Features are self-contained and can be developed independently
- Easy to add new features without affecting existing ones

### 2. Simple Page Structure

**Why?** Clean, straightforward routing without complexity.

- `app/page.tsx` → `/` (Landing page)
- `app/board/page.tsx` → `/board` (Board page)
- No route groups or complex nesting
- Easy to understand and navigate

### 3. Colocation

**Why?** Related code stays together, reducing cognitive load.

- Types are defined close to where they're used
- Utils are feature-specific when possible
- Constants are grouped by domain

### 4. Barrel Exports

**Why?** Clean, organized imports.

```typescript
// ✅ Good
import { Hero, Features, Pricing } from '@/features/landing/components';

// ❌ Bad
import { Hero } from '@/features/landing/components/Hero';
import { Features } from '@/features/landing/components/Features';
import { Pricing } from '@/features/landing/components/Pricing';
```

## Import Paths

### Absolute Imports (from `src/`)

```typescript
// Config
import { SITE_CONFIG } from '@/config/site';
import { ROUTES } from '@/config/constants';

// Features
import { Hero } from '@/features/landing/components';
import { TaskCard } from '@/features/board/components';

// Shared
import { Navbar } from '@/components/layout';
import { cn } from '@/lib/utils';
```

### Relative Imports (within features)

```typescript
// Inside board feature
import { Task } from '../types';
import { getProgressColor } from '../utils/progressColors';
import { MOCK_TASKS } from '../data/mockTasks';
```

## Key Concepts

### Feature Modules

Each feature is a self-contained module:

```
features/landing/
├── components/    # UI components
├── constants/     # Static data
└── types/         # TypeScript types
```

### Configuration Files

Centralized configuration for easy maintenance:

- `config/site.ts` - Site metadata, SEO, contact info
- `config/constants.ts` - App-wide constants

## Adding New Features

### 1. Create Feature Directory

```bash
mkdir -p src/features/my-feature/{components,types,utils,data}
```

### 2. Add Components

```typescript
// src/features/my-feature/components/MyComponent.tsx
export const MyComponent = () => {
  return <div>My Feature</div>;
};
```

### 3. Create Barrel Export

```typescript
// src/features/my-feature/components/index.ts
export { MyComponent } from './MyComponent';
```

### 4. Add Page

```typescript
// src/app/my-feature/page.tsx
import { MyComponent } from '@/features/my-feature/components';

export default function MyFeaturePage() {
  return <MyComponent />;
}
```

## Best Practices

### 1. Keep Features Isolated

- Don't import from other features directly
- Use shared components for cross-feature needs
- Keep feature-specific logic within the feature

### 2. Use TypeScript

- Define types close to where they're used
- Use interfaces for public APIs
- Leverage type inference when possible

### 3. Organize Imports

```typescript
// 1. React/Next
import React from 'react';
import Link from 'next/link';

// 2. External libraries
import { Progress } from 'rsuite';

// 3. Internal absolute imports
import { SITE_CONFIG } from '@/config/site';

// 4. Internal relative imports
import { Task } from '../types';

// 5. Styles (if any)
import './styles.css';
```

### 4. Component Structure

```typescript
// 1. Imports
import React from 'react';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export const MyComponent: React.FC<Props> = ({ title }) => {
  // 4. Hooks
  const [state, setState] = React.useState();

  // 5. Handlers
  const handleClick = () => {};

  // 6. Render
  return <div>{title}</div>;
};
```

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **UI Components**: RSuite (Progress bars)
- **Icons**: Heroicons
- **Fonts**: Geist Sans & Geist Mono

## File Naming Conventions

- **Components**: PascalCase (`TaskCard.tsx`)
- **Utils**: camelCase (`progressColors.ts`)
- **Constants**: camelCase (`pricing.ts`)
- **Types**: camelCase (`index.ts`)
- **Config**: camelCase (`site.ts`)
- **Pages**: camelCase (`page.tsx`)

## Future Enhancements

### Planned Features

1. **Authentication** (`features/auth/`)
2. **User Profile** (`features/profile/`)
3. **Settings** (`features/settings/`)
4. **Analytics** (`features/analytics/`)

### Shared Components

As the app grows, create reusable UI components:

```
components/ui/
├── Button.tsx
├── Card.tsx
├── Input.tsx
└── Modal.tsx
```

### State Management

When needed, add state management:

```
lib/
├── store/
│   ├── boardStore.ts
│   └── userStore.ts
```

## Conclusion

This architecture provides:

- ✅ **Clarity**: Easy to understand where things belong
- ✅ **Scalability**: Simple to add new features
- ✅ **Maintainability**: Changes are isolated and predictable
- ✅ **Performance**: Code splitting by feature
- ✅ **Developer Experience**: Fast navigation and clear patterns
- ✅ **Simplicity**: No complex route groups or nesting

For questions or suggestions, refer to the implementation plan or create an issue.
