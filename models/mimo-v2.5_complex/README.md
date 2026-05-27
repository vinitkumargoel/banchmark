# HelixGRC

A unified governance, risk, and compliance (GRC) platform for B2B SaaS companies.

## Stack

- React 18 + Vite + TypeScript (strict mode)
- Tailwind CSS v4 via @tailwindcss/vite
- Framer Motion
- lucide-react
- Recharts
- React Router DOM v6
- clsx
- date-fns
- Zustand

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── ui/          # Reusable UI primitives
│   ├── layout/      # App layout, sidebar, header
│   ├── grc/         # GRC-specific components
│   └── charts/      # Chart components
├── pages/           # Page components
├── stores/          # Zustand stores
├── hooks/           # Custom hooks
├── types/           # TypeScript types
└── data/            # Mock data
```

## Features

- Theme toggle (light/dark/system)
- Density toggle (comfortable/compact)
- Sidebar collapse/expand
- Command palette (⌘K)
- Controls library with table/board views
- Risk register with heat map
- Vendor management
- Audit tracking
- Incident management
- Policy version control
- Task kanban board
- People directory
- Reports
- Settings
