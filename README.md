# 🏆 Cohort Executive Election Portal

A highly performant, fully mobile-responsive, type-safe voting system built with the **Next.js Pages Router**, **TypeScript**, **TanStack React Query**, and **Tailwind CSS v4**. 

This application features a unique dynamic write-in candidate architecture backed by an explicit chronological tie-breaker engine, local state synchronization persistence, and an isolated, user-preference-retaining Light/Dark theme configuration hook.

---

## 🛠️ Technology Stack Ecosystem

This project relies purely on modern, tree-shakable web technologies with **zero heavy external UI component libraries**:
*   **Framework Engine:** Next.js v15+ (Pages Router architecture)
*   **Runtime Environments & Package Managers:** Bun (Primary high-speed bundler) & Node.js/npm (Fallback standard)
*   **State Management & Server Cache:** TanStack React Query v5+
*   **Styling & UI Tokens:** Tailwind CSS v4 (Class-based dark selector variant configuration)
*   **Type Safety Layer:** TypeScript strict-mode structural declarations
*   **Asset Icon Library:** React Icons (Material Design package variant sub-modules)

---

## 🚀 Getting Started From Scratch (Step-by-Step Initialization)

If you are starting a brand-new project from an empty directory, follow these execution milestones precisely.

### Step 1: Initialize Next.js with Custom Configurations
Run the framework creation script inside your workspace folder terminal prompt. To use our custom architectural parameters instead of automatic standard templates, configure your options during initialization as follows:

```bash
# Using Bun (Recommended)
bun create next-app voting-app

# Using npm
npx create-next-app@latest voting-app
```

When the interactive setup tool prompt appears, select these options:
*   **Would you like to use TypeScript?** → `Yes` (Enforces compile-time data safety contracts)
*   **Would you like to use ESLint?** → `Yes` (Enforces codebase syntax checks)
*   **Would you like to use Tailwind CSS?** → `Yes` (Injects compilation style processors)
*   **Would you like to use src/ directory?** → `Yes` (Isolates system features cleanly)
*   **Would you like to use App Router? (recommended)** → `No` 👈 *(Select NO to enforce standard Pages Router initialization)*
*   **Would you like to customize the default import alias (@/*)?** → `Yes`

### Step 2: Navigate to Project Directory
```bash
cd voting-app
```

### Step 3: Install Supplementary Dependencies
Download and map the shared asset icon modules and TanStack database engines required by our application layer:

**Option A: Using Bun**
```bash
bun add @tanstack/react-query react-icons
```

**Option B: Using npm**
```bash
npm install @tanstack/react-query react-icons
```

---

## 📂 Project Directory Structure Layout

Ensure your `src` workspace structural blueprint balances layout, feature page routing canvas, and state management custom hooks folders as follows:

```text
src/
├── component/
│   ├── VoteForm.tsx       # Form input validations, roster selection & text normalize engine
│   └── WinnerModal.tsx    # Chronological Option C data analytics & wipe configurations
├── hooks/
│   ├── useElection.ts     # Core business state logic mutation layer & tie processors
│   └── useTheme.tsx       # Next.js Server-Side-Rendering safe Dark Mode provider
├── layout/
│   ├── footer.tsx         # Mobile-first trademark container bounds
│   ├── layout.tsx         # Main global framework content wrapper anchor
│   └── navbar.tsx         # Shared navigation header mapping layer
├── pages/
│   ├── _app.tsx           # Global TanStack client tree composition shell
│   └── index.tsx          # Main high-contrast canvas workspace page router
└── styles/
    └── globals.css        # Tailwind v4 theme definitions and dark variants
```

---

## 🏗️ Core Code Implementation Guide & Architectural Deep Dive

### 1. Global Application Context & State Provider (`src/pages/_app.tsx`)
This layout mounts your state management query client tree across the entire lifecycle of the application. It disables background refetching intervals to save resource cycles while users interact with the app.

```tsx
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Layout from "@/layout/layout";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { ThemeProvider } from "@/hooks/useTheme";

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false, // Prevents unintended data resets when swapping tabs
        staleTime: Infinity,          // Preserves client-side data validity indefinitely
      },
    },
  }));

  return ( 
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
```

### 2. Next.js SSR-Safe Theme Engine Provider (`src/hooks/useTheme.tsx`)
**How it works:** Next.js pre-renders templates on a backend server context where client-side objects like `window` or `localStorage` do not exist. To prevent page crashes, we initialize the page cleanly to a safe text string default value (`"light"`). 

Once mounted on the browser, a `useEffect` hook triggers. This hook reads the user's saved preferences from `localStorage` and appends a global `.dark` class hook to the primary DOM document layout wrapper. To ensure code quality compliance and eliminate layout-cascade errors, the state registration pipeline is safely processed using a `requestAnimationFrame` macro-task runner wrapper.

```tsx
import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("app_theme") as Theme;
    let finalTheme: Theme = "light";

    if (savedTheme) {
      finalTheme = savedTheme;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      finalTheme = "dark";
    }

    if (finalTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    requestAnimationFrame(() => {
      if (finalTheme !== "light") {
        setTheme(finalTheme);
      }
    });
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("app_theme", nextTheme);
    
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
```

### 3. Dynamic Configuration Setup for Tailwind CSS v4 (`src/styles/globals.css`)
Tailwind CSS v4 replaces old configuration Javascript files with inline native CSS processing instructions. Add this code block to top of your styles file to register your dark variant triggers and custom typography variables:

```css
@import "tailwindcss";

/* Enforces class-selector variant triggers across custom components */
@variant dark (&:where(.dark, .dark *));

@theme {
  --font-title: var(--font-montserrat), sans-serif;
  --font-sans: var(--font-inter), sans-serif;
}
```

### 4. Custom Election Engine Custom Hook (`src/hooks/useElection.ts`)
This file is the backend controller for your application logic. It handles data synchronization with `localStorage`, normalizes write-in text values, and uses an advanced timestamp milestone logic array (`Option C`) to resolve ties.

*   **Candidate Write-In Text Normalization:** When a voter enters a candidate's name, the code uses regex filters to remove accidental spaces and converts the text layout to standard title case (`"  kosisochukwu  "` converts to `"Kosisochukwu"`). This ensures that typos do not split votes intended for the same candidate.
*   **Option C Chronological Tie-Breaker Engine:** If multiple candidates finish with the same number of votes, standard sorting loops can cause issues. To solve this, our engine saves a precise millisecond timestamp record (`Date.now()`) for every vote cast. It stores these records in an array for each candidate (`milestones[]`). When a tie occurs, the code compares the exact timestamp when each candidate reached that tied vote count. The candidate who achieved that vote count *first* chronologically wins the higher position!

```typescript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface VoteRecord {
  voterName: string;
  candidateName: string;
  timestamp: number;
}

export interface ElectionState {
  votes: VoteRecord[];
  isClosed: boolean;
}

