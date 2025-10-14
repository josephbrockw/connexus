# ConNexus - Tech Conference App

A modern conference management application built with Next.js, Prisma, and SQLite.

## Tech Stack

- **Framework:** Next.js 15.5.5 (App Router)
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up the database
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Theme System

### Overview

ConNexus uses a **CSS variables + React Context** approach for theming, providing:

- ✅ Light and dark mode support
- ✅ System preference detection
- ✅ Persistent user preference (localStorage)
- ✅ No flash of unstyled content (FOUC)
- ✅ Type-safe theme access via React hooks
- ✅ Tailwind CSS integration

### How It Works

#### 1. **CSS Variables** (`src/app/globals.css`)

All theme colors are defined as CSS variables in RGB format:

```css
:root {
  --primary: 99 102 241;        /* Light mode primary */
  --background: 255 255 255;    /* Light mode background */
  --text: 17 24 39;             /* Light mode text */
  /* ... more colors */
}

.dark {
  --primary: 129 140 248;       /* Dark mode primary */
  --background: 15 23 42;       /* Dark mode background */
  --text: 241 245 249;          /* Dark mode text */
  /* ... more colors */
}
```

**Why RGB format?** Allows Tailwind to apply opacity modifiers like `bg-primary/50` for 50% opacity.

#### 2. **Theme Provider** (`src/components/ThemeProvider.tsx`)

A React Context provider that:

- **Detects system preference** on first load
- **Reads localStorage** for saved user preference
- **Toggles the `.dark` class** on `<html>` element
- **Persists changes** to localStorage
- **Prevents theme flash** by checking preference before render

```typescript
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  
  useEffect(() => {
    // Check localStorage first
    const stored = localStorage.getItem('theme');
    if (stored) {
      setThemeState(stored);
      document.documentElement.classList.toggle('dark', stored === 'dark');
    } 
    // Fall back to system preference
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setThemeState('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);
  
  // ... toggle and set functions
}
```

#### 3. **Root Layout Integration** (`src/app/layout.tsx`)

The provider wraps all app content:

```typescript
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Usage in Components

#### Using the `useTheme` Hook

```typescript
import { useTheme } from '@/components/ThemeProvider';

export default function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme('dark')}>Force Dark</button>
    </div>
  );
}
```

#### Using Tailwind Classes

Tailwind automatically picks up the CSS variables:

```tsx
<div className="bg-background text-text">
  <h1 className="text-primary">Hello World</h1>
  <p className="text-text-secondary">Secondary text</p>
  <button className="bg-primary hover:bg-primary-dark text-white">
    Click me
  </button>
</div>
```

#### Available Color Classes

- `bg-primary` / `text-primary` - Primary brand color
- `bg-primary-dark` / `text-primary-dark` - Darker primary shade
- `bg-secondary` / `text-secondary` - Secondary accent
- `bg-accent` / `text-accent` - Accent color
- `bg-background` - Main background
- `bg-surface` - Card/surface background
- `text-text` - Primary text color
- `text-text-secondary` - Secondary text color
- `border-border` - Border color
- `bg-success` / `text-success` - Success state
- `bg-warning` / `text-warning` - Warning state
- `bg-error` / `text-error` - Error state

### Theme Toggle Example

Create a theme toggle button:

```typescript
import { useTheme } from '@/components/ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-surface hover:bg-primary/10 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-primary" />
      ) : (
        <Moon className="w-5 h-5 text-primary" />
      )}
    </button>
  );
}
```

### Customizing Colors

To add or modify theme colors:

1. **Add CSS variable** in `src/app/globals.css`:
   ```css
   :root {
     --custom-color: 255 0 128; /* RGB values */
   }
   
   .dark {
     --custom-color: 255 128 200;
   }
   ```

2. **Register with Tailwind** in the `@theme` block:
   ```css
   @theme inline {
     --color-custom: rgb(var(--custom-color));
   }
   ```

3. **Use in components**:
   ```tsx
   <div className="bg-custom text-custom">Custom colored!</div>
   ```

## Database Schema

The app uses Prisma with SQLite. Key models:

- **User** - User accounts (NextAuth)
- **Conference** - Conference events
- **Speaker** - Conference speakers
- **Registration** - User conference registrations
- **Account/Session** - NextAuth authentication

See `prisma/schema.prisma` for the complete schema.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with ThemeProvider
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles + theme variables
│   └── branding/
│       └── page.tsx        # Brand guide showcase
├── components/
│   └── ThemeProvider.tsx   # Theme context provider
└── db/
    └── index.ts            # Prisma client instance
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations
- `npx prisma generate` - Regenerate Prisma Client

## License

MIT