# Game Academy (Canonical Product Workspace)

## Project overview

`full-version` is the canonical production workspace for the Game Academy web product.
The app is a React + TypeScript platform with a game catalog, direct game routes, and iframe integration for original HTML games.

## Game catalog system

- Game routes are declared in `src/App.tsx`.
- The `/games` catalog page is rendered by `src/pages/GamesPage.tsx`.
- A dedicated system route exists for pilot mode (`/games/pilot`).

## GAME_REGISTRY

- Central catalog data lives in `src/lib/edu-platform/core/gameRegistry.ts`.
- `GAME_REGISTRY` stores game metadata such as id, name, genre, subjects, description, route, and readiness status.
- Helper functions in the same module provide filtering and lookup (`getGameById`, `getGamesByGenre`, `getGamesBySubject`, `getGamesByStatus`).

## Pilot readiness metadata

- Readiness status is modeled as:
  - `pilot_ready`
  - `experimental`
- Status is derived from an internal pilot route set in `gameRegistry.ts` and attached to each game in `GAME_REGISTRY`.
- This allows pilot pack scoping without changing gameplay implementations.

## Catalog rendering

- `GamesPage.tsx` imports `GAME_REGISTRY` and renders cards directly from registry entries.
- Genre filters are also derived from registry data.
- Catalog output therefore depends on registry integrity and route parity with `App.tsx`.

## Iframe game bridge

- Iframe-hosted original games are served through `src/components/games/GameIframe.tsx`.
- The component maps route pathnames to game files in `public/games/originals/`.
- A postMessage bridge is used for runtime communication (`EDU_BRIDGE_READY`, `CODEX_TASK_REQUEST`, `CODEX_TASK_RESULT`) and task delivery.

## Development commands

```bash
npm install
npm run dev
npm run build
npm run test
npm run test:e2e
```
