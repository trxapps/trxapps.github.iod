# TRXApps

Fondasi aplikasi web mobile-first menggunakan React, Vite, dan TypeScript.

## Requirements

- Node.js 22 or later
- npm

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

## Application layout

The application shell is composed from reusable layout components:

- `Header`
- `MainContent` — the scrollable content region
- `BottomNav` or `BottomAction` — normal document flow, not fixed
- `Overlay` — an independent overlay layer

The root layout uses a full-width, full-height flex column with a maximum width of 500px.

## Branch workflow

Project foundation work is isolated in `feat/project-foundation`. Changes should be reviewed and validated before merging into `main`.
