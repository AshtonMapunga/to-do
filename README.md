# Mini Workboard — React Hiring Test Starter

A tiny Vite + React + TypeScript starter with TanStack Query and a JSON Server mock API.
Use this as the base for the take‑home described in the brief.

## Quickstart

```bash
# 1) Install deps
npm i

# 2) Run mock API (http://localhost:5174) AND Vite dev server (http://localhost:5173)
npm run dev:all
# (Alternatively, in two terminals)
npm run json:server
npm run dev
```

> Default API URL is `http://localhost:5174`. You can override with `VITE_API_URL` env.

## What’s Included
- **Vite + React 18 + TS**
- **TanStack Query** for data fetching/caching
- **Axios** for HTTP
- **Zod** for runtime validation
- **Vitest + RTL** preconfigured (see `src/__tests__`)
- **JSON Server** mock API and seed data (`/mocks/db.json`)

## Where to Build
- Add routes (e.g., `/tasks/:id`) and forms in `src/`.
- Extend the data layer in `src/api/client.ts`.
- Add components to `src/components/`.
- Create types in `src/types.ts`.

## Scripts
- `npm run dev` — Vite dev server (5173)
- `npm run json:server` — Mock API (5174)
- `npm run dev:all` — Run both with concurrently
- `npm test` — Vitest UI

## Testing Setup
Vitest + React Testing Library are configured. Example test included:

```bash
npm test
# open the UI and run tests in browser
```

## Notes for Candidates
- Please follow the brief you received (validation, optimistic updates, accessibility, etc.).
- Feel free to add any libs you need (router, form lib, dnd, etc.).
- Keep commits incremental and readable.
```

