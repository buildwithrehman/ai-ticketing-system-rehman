# AI-Driven Intelligent Ticketing System

## Project Overview

An AI-powered ticketing system for a 24-hour hackathon, designed to automate ticket classification, routing, and analysis using the Anthropic Claude API. The system features a modern, professional dashboard and real-time AI insights without a traditional database, leveraging a file-based mock data layer.

## Architecture

- **Frontend**: Next.js 14 App Router, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes for server-side logic and AI integration
- **AI Engine**: Anthropic Claude 3.5 Sonnet via `@anthropic-ai/sdk`
- **Data Layer**: Local JSON files (Mock DB) for rapid development and zero-setup deployment
- **Visualization**: Recharts for analytics and insights

## Tech Stack

- **Framework**: Next.js 14.x
- **Language**: TypeScript 5.x (Strict Mode)
- **Styling**: Tailwind CSS 3.x, Shadcn UI
- **AI SDK**: `@anthropic-ai/sdk`
- **Icons**: `lucide-react`
- **Charts**: `recharts`
- **Utilities**: `clsx`, `tailwind-merge`, `date-fns`

## Folder Structure

```
src/
├── app/                  # Next.js App Router pages and layouts
│   ├── api/              # API routes (ticket submission, analysis)
│   ├── dashboard/        # Dashboard layout and pages
│   └── layout.tsx        # Root layout
├── components/
│   ├── ui/               # Reusable UI components (buttons, inputs)
│   ├── tickets/          # Ticket-specific components (list, detail)
│   └── charts/           # Visualization components
├── lib/
│   ├── anthropic.ts      # Claude API client wrapper
│   ├── utils.ts          # Helper functions
│   └── db.ts             # Mock database interactions
├── types/                # TypeScript interfaces and types
└── data/                 # JSON files for mock data storage
```

## Development Workflow

1.  **Setup**: `npm install`
2.  **Environment**: Copy `.env.example` to `.env.local` and add `ANTHROPIC_API_KEY`
3.  **Run**: `npm run dev` to start the development server
4.  **Build**: `npm run build` for production optimization

## Naming Conventions

- **Files**: `kebab-case.tsx` or `camelCase.ts` depending on export
- **Components**: `PascalCase`
- **Functions/Variables**: `camelCase`
- **Types/Interfaces**: `PascalCase`
- **Constants**: `UPPER_SNAKE_CASE`

## API Structure

- `POST /api/tickets`: Create a new ticket (triggers AI analysis)
- `GET /api/tickets`: Retrieve all tickets
- `GET /api/insights`: Get aggregated metrics for dashboard
