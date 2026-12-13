# TRXApps

Fondasi aplikasi web React, Vite, dan TypeScript dengan layout mobile-first.

## Requirements

- Node.js `^20.19.0` atau `>=22.12.0`
- npm

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run build
```

## Routes

| Route | Layout | Bottom component |
| --- | --- | --- |
| `/` | App | BottomNav |
| `/demo/standalone` | Standalone | BottomAction |
| `/demo/standalone-no-action` | Standalone | None |

## Layout rules

- Root layout uses a centered column with `width: 100%`, `max-width: 500px`, and full viewport height.
- Header is shared by App and Standalone.
- Only MainContent scrolls.
- BottomNav and BottomAction stay in normal document flow.
- Standalone BottomAction is optional and selected by route configuration.

Development changes are made on feature branches. The `main` branch is not modified directly.
