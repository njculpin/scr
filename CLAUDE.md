# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Sunset City Racers (SCR)** is an open-source revival of [Vector City Racers](https://www.gamedeveloper.com/game-platforms/interview-vector-mind-control-talk-i-vector-city-racers-i-flash) (2009-2012), a browser-based racing MMO originally built in Flash by Mind Control Software for Vector Entertainment. The original game featured real-time 3D racing in a top-down perspective, cel-shaded vector art, deep vehicle customization (click-and-pull body editing), 13 explorable cities, and a social playground approach to multiplayer racing.

The original Flash codebase is lost. This project rebuilds the game from scratch using modern web technologies.

**Game concept:** Top-down MMO where players design their car, explore the city, race, tackle obstacle courses, collect items, customize garages, and chat with friends.

**Monorepo structure:** `api/`, `web/`, `docs/`

## Historical Context (for AI agents and contributors)

The original VCR had 5 vehicle brands (Grid Motors, Mass Ballistic, Odonata Swift, Switchblade, Opter Loco), a currency system called "Rollers," ModShops for upgrades, and a proprietary Flash 3D engine called V3D. The art style was cel-shaded with minimalist colorful vector graphics. This revival aims to honor that aesthetic while modernizing the technology stack.

## Commands

### API (Serverless backend)
```bash
cd api && npm install
npx sls offline              # run locally (port 8000 via npm run local)
npm run deploy                # package + deploy to AWS
```

### Web (Next.js frontend)
```bash
cd web && npm install
npm run dev                   # local dev server
npm run build                 # production build
npm run lint                  # ESLint
```

### Docs (Next.js + Markdoc)
```bash
cd docs && npm install
npm run dev                   # local dev server
```

### Formatting
Prettier runs automatically on pre-commit via Husky + lint-staged. Config: single quotes, no semicolons.

## Architecture

### API (`api/`)
- **Framework**: Serverless Framework v3 + AWS Lambda + DynamoDB + S3
- **Bundler**: esbuild via serverless-esbuild
- **Entry point**: `serverless.ts` — defines all functions, IAM, and resources
- **Function pattern**: Each endpoint lives in `src/functions/<entity>/<action>/` with:
  - `handler.ts` — business logic, uses `@libs/api-gateway` and `@libs/lambda` (middy middleware)
  - `index.ts` — Serverless function config (HTTP event, path, method, authorizer)
  - `schema.ts` — request body schema (used by json-schema-to-ts for validation)
  - `mock.json` — test fixtures
- **Entities**: brands, cars (+ carNames), levels, parts, pin (IPFS pinning), upload (S3 presigned URLs)
- **Auth**: Custom Lambda authorizer (`src/functions/authorizers/`)
- **Resources**: DynamoDB tables, Cognito, S3 buckets defined in `src/resources/`
- **Libs** (`src/libs/`): `api-gateway.ts` (response formatting), `lambda.ts` (middy wrapper), `handler-resolver.ts`

### Web (`web/`)
- **Framework**: Next.js 12 + React 18 + Tailwind CSS
- **3D Engine**: Three.js via @react-three/fiber + @react-three/drei + @react-three/cannon (physics)
- **State**: Zustand store (`game/store.js`) — single source of truth for vehicle editing, brands, levels
- **Pages**: `pages/` — landing, admin panel, brands, vehicles, levels (Next.js file-based routing)
- **Game**: `game/` — car editor (body/wheel/engine), level editor, vehicle display, physics
- **Services**: `services/axios.js` — API client for CRUD, IPFS pinning, S3 uploads
- **Context**: `context/auth.js` (authentication)

### Docs (`docs/`)
- Next.js site with Markdoc for documentation content

## Key Patterns

- **Vehicle editing**: Procedural 3D mesh with 8 vertices, triangle-based body with symmetry constraints. Stats (speed, handling, etc.) derived from geometry calculations
- **Asset pipeline**: 3D model -> GLB export -> IPFS pin (Filebase) + S3 upload -> metadata JSON
- **API proxy**: `web/pages/api/*` routes proxy to Lambda backend with auth token headers
- **Tailwind theme**: Custom color palette defined in `tailwind.config.js` (gatered, sun, lightbay, darkbay, grass, pavement, sky, nightsky, fog, mission, polygonpurple)

## Conventions

- **TypeScript migration in progress** — all new code must be TypeScript, convert JS files on touch
- No `any` — use `unknown` and type guards; prefer `interface` for object shapes, `type` for unions
- Single quotes, no semicolons (Prettier config)
- Zustand for all game/editor state; React Context for auth
- All API responses go through `formatJSONResponse` wrapper
- Lambda handlers wrapped with `middyfy` (middy middleware for CORS + JSON parsing)
- See [STYLE_GUIDE.md](STYLE_GUIDE.md) for full TypeScript standards and visual identity
