# SCR TypeScript Rewrite — Implementation Tracker

## Overview
Rewriting `scr/web/` (JS, Next.js 12 Pages Router) as `scr/app/` (TS, Next.js 15 App Router).
No blockchain, no NFT, no wallet. Pure game mechanics.

---

## Tech Stack
- Next.js 15 App Router + TypeScript
- React Three Fiber (`@react-three/fiber`)
- `@react-three/drei`, `@react-three/cannon`
- Zustand (typed)
- Tailwind CSS v4

---

## Phase 1: Scaffold [x] DONE

| Task | Status | Notes |
|------|--------|-------|
| `npx create-next-app@latest app --typescript --tailwind --app --src-dir --no-eslint` | [x] | |
| Install deps: `@react-three/fiber @react-three/drei @react-three/cannon three zustand` | [x] | |
| Install devDeps: `@types/three` | [x] | |
| Copy `.glb` files from `web/public/` → `app/public/models/` | [x] | 9 GLBs copied |
| Configure `next.config.ts` — `transpilePackages: ['three']` | [x] | |
| Configure `tsconfig.json` — strict, `@/*` path alias | [x] | Already set by create-next-app |

---

## Phase 2: Types [x] DONE

| File | Status | Source |
|------|--------|--------|
| `src/types/common.ts` | [x] | new |
| `src/types/car.ts` | [x] | `web/game/store.js` |
| `src/types/map.ts` | [x] | `web/game/store.js`, `web/pages/levels/` |

### Types defined
**common.ts**
- `Vector3Tuple = [number, number, number]`
- `Environment = 'Land' | 'Air' | 'Sea'`
- `EditTool = 'Translate' | 'Scale' | 'Paint' | 'Config' | 'None'`

**car.ts**
- `FaceId` — 12-member union
- `FaceColor { id: FaceId; hex: string }`
- `Body { id; one–eight: Vector3Tuple; position; colors; speed/handling/acceleration/mass/brake }`
- `Wheel { id; environment; name; axis; width; radius; scale; rotation; position; stats }`
- `Engine { id; environment; name; width; height; depth; scale; rotation; position; stats }`
- `Car { id; environment; name; speed; handling; acceleration; mass; brake; power; bodies; wheels; engines }`

**map.ts**
- `LevelBlock { name; frontLeft; frontRight; backLeft; backRight; position; rotation; color }`
- `Level { id; name; items: LevelBlock[] }`
- `LandTile { id; x; z; elevation; color }`

---

## Phase 3: Zustand Stores [x] DONE

| File | Status | Source |
|------|--------|--------|
| `src/store/carStore.ts` | [x] | `web/game/store.js` (car slice) |
| `src/store/mapStore.ts` | [x] | `web/game/store.js` (level slice) |

### carStore actions to port
- `setVehicleName`, `setEditTool`, `setSelectedPaintColor`
- `setTrianglePaintColor(bodyId, faceId, hex)`
- `setCarAttribute(key, value)`
- `setCarBodyShape(bodyId, vertex, value)` — with symmetry logic
- `setCarWheelPosition(wheelId, key, value)` — with mirror logic
- `setCarWheelScale(wheelId, key, value)` — with mirror logic
- `setCarEngineAttributes(engineId, key, value)` — with mirror logic
- `resetShape()` — random colors, default shape
- `randomize()` — random colors + random shape from preset pool
- `saveConfiguration()` — stat calc from `web/pages/vehicles/create.js`

### mapStore actions to port
- `addLevelItem(levelId, item)`
- `editLevelItem(levelId, item)`
- `removeLevelItem(levelId, name)`
- `setActiveLevelId(id)`
- `setEditLevelMode(onOff)`

---

## Phase 4: Car Builder [x] DONE

| File | Status | Source |
|------|--------|--------|
| `src/components/car-builder/Body.tsx` | [x] | `web/game/edit-car/body.js` |
| `src/components/car-builder/Wheel.tsx` | [x] | `web/game/edit-car/wheel.js` |
| `src/components/car-builder/Engine.tsx` | [x] | `web/game/edit-car/engine.js` |
| `src/components/car-builder/placeholders/LandEngine.tsx` | [x] | `web/game/edit-car/placeholders/LandEngine.js` |
| `src/components/car-builder/placeholders/MotoEngine.tsx` | [x] | `web/game/edit-car/placeholders/MotoEngine.js` |
| `src/components/car-builder/placeholders/TrikeEngine.tsx` | [x] | `web/game/edit-car/placeholders/TrikeEngine.js` |
| `src/components/car-builder/placeholders/AirEngine.tsx` | [x] | `web/game/edit-car/placeholders/AirEngine.js` |
| `src/components/car-builder/placeholders/AirEngineEnclosed.tsx` | [x] | `web/game/edit-car/placeholders/AirEngineEnclosed.js` |
| `src/components/car-builder/placeholders/SeaEngine.tsx` | [x] | `web/game/edit-car/placeholders/SeaEngine.js` |
| `src/components/car-builder/placeholders/SeaEngineEnclosed.tsx` | [x] | `web/game/edit-car/placeholders/SeaEngineEnclosed.js` |
| `src/components/car-builder/CarScene.tsx` | [x] | `web/game/edit-car/index.js` + `web/components/editor.js` |
| `src/components/car-builder/Toolbar.tsx` | [x] | `web/pages/vehicles/create.js` (right panel) |
| `src/app/car-builder/StatsPanel.tsx` | [x] | `web/pages/vehicles/create.js` (left stats) |
| `src/app/car-builder/page.tsx` | [x] | `web/pages/vehicles/create.js` (page shell) |

### Type fix notes
- `ThreeElements['group']` from `@react-three/fiber` — correct prop type for GLB placeholder components
- GLTF node cast: `as unknown as { nodes: { engine: THREE.Mesh } }` — avoids strict overlap error
- `useRef<T>(null)` gives `RefObject<T | null>` in React 18+ — helper accepts `{ current: T | null }`

### Key implementation notes
- `Body.tsx`: forwardRef<THREE.Group, BodyProps>; Triangle sub-component; shadeColor util; symmetry on vertex drag
- `Wheel.tsx`: forwardRef; Select+TransformControls; mirror wheel logic (pairs: 2/3, 5/6, 7/8, 9/10, 12/13)
- `Engine.tsx`: forwardRef; Select+TransformControls; mirror engine logic; switch by environment
- `CarScene.tsx`: Canvas camera `[-5,5,5]` fov 50; OrbitControls; ambient+point lights; renders Car group
- Placeholders: GLB path updated to `/models/*.glb` (not `/`)

---

## Phase 5: Map Builder [x] DONE

| File | Status | Source |
|------|--------|--------|
| `src/components/map-builder/Block.tsx` | [x] | `web/game/levels/models/block.js` |
| `src/components/map-builder/TownCenter.tsx` | [x] | `web/game/levels/models/TownCenter.js` |
| `src/components/map-builder/Plane.tsx` | [x] | `web/game/plane.js` |
| `src/components/map-builder/MapScene.tsx` | [x] | `web/pages/levels/[id].js` (Canvas part) |
| `src/components/map-builder/MapSceneClient.tsx` | [x] | new (ssr:false wrapper, accepts MapSceneProps) |
| `src/components/map-builder/MapBuilderShell.tsx` | [x] | new ('use client' state bridge) |
| `src/components/map-builder/BlockEditor.tsx` | [x] | `web/pages/levels/[id].js` (panel) |
| `src/app/map-builder/page.tsx` | [x] | `web/pages/levels/[id].js` (page shell) |

### Key implementation notes
- `Block.tsx`: manual convex hull (8 verts / 12 faces, coords ÷2 to match scale=0.5); `useConvexPolyhedron` ref cast via `as unknown as RefObject<Mesh>`; `three-stdlib Geometry` removed
- `Plane.tsx`: `planeBufferGeometry` → `planeGeometry`; `usePlane` ref cast same pattern
- `MapScene.tsx`: raycasting with `recursive: true`; grid snap `floor().addScalar(0.5)`; `intersectsRef` for stable pointer-down reads; `<Debug>` removed; `crypto.randomUUID()` for block names
- `MapBuilderShell.tsx`: holds toolAction / selectedColor / height state; bridges MapSceneClient ↔ BlockEditor; seeds default level on mount
- `types/map.ts`: added `ToolAction` export; `mapStore.ts`: `editLevelItem` accepts `Partial<LevelBlock> & { name }`

---

## Phase 6: Movement Models [x] DONE

| File | Status | Notes |
|------|--------|-------|
| `src/hooks/useVehicleControls.ts` | [x] | W/A/S/D + arrow keys → engineForce / steeringValue / brakeForce |
| `src/components/movement/Vehicle.tsx` | [x] | `useRaycastVehicle` from `@react-three/cannon` |
| `src/components/movement/Track.tsx` | [x] | Renders a `Level` as a physics track using `Block` components |
| `src/components/movement/CameraRig.tsx` | [x] | `useFrame` lerp chase cam |
| `src/components/movement/DriveScene.tsx` | [x] | Canvas + Physics container |
| `src/components/movement/DriveSceneClient.tsx` | [x] | `dynamic({ ssr: false })` wrapper |
| `src/app/drive/page.tsx` | [x] | Server Component page shell with HUD overlay |

### Key implementation notes
- `useVehicleControls`: ref (not state) to avoid per-frame re-renders; W/S/A/D + arrows + Space
- `Vehicle.tsx`: 4 individual wheel refs; `useBox` for chassis; `useRaycastVehicle`; rear-wheel drive (indices 2,3); front steering (indices 0,1)
- `Track.tsx`: `usePlane` ground + level blocks from mapStore via existing `Block` component
- `CameraRig.tsx`: returns null; lerp 0.05; offset `[0,3,8]` applied via chassis quaternion
- `DriveSceneClient.tsx`: `dynamic({ ssr: false })` in `'use client'` wrapper per CLAUDE.md rule 6
- `npx tsc --noEmit` — zero errors

### Fix applied
- Wheel `useBox` bodies now spawn at expected resting position and use `collisionFilterGroup: 0 / collisionFilterMask: 0` — prevents first-frame ground collision impulse that was throwing the chassis backward.

---

## Phase 7: App Shell [x] DONE

| File | Status | Source |
|------|--------|--------|
| `src/app/layout.tsx` | [x] | updated metadata + Navbar |
| `src/app/page.tsx` | [x] | landing page with three section cards |
| `src/components/ui/Navbar.tsx` | [x] | `web/components/navbar.js` stripped of wallet; plain `useState` toggle |

### Key implementation notes
- `Navbar.tsx`: `'use client'`; `useState` hamburger toggle; no `@headlessui/react`; no wallet code
- `layout.tsx`: metadata updated to "Sunset City Racers"; `<Navbar />` above `{children}`
- `page.tsx`: Server Component; three `<Link>` cards for `/car-builder`, `/map-builder`, `/drive`
- `npx tsc --noEmit` — zero errors

---

## Verification Checklist

### TypeScript
- [x] `npx tsc --noEmit` — zero errors

### App Shell
- [x] `/` returns HTTP 200
- [x] Landing page renders "Sunset City Racers" h1 + "Build. Design. Race." tagline
- [x] Landing page has three section cards: Car Builder, Map Builder, Drive
- [x] Navbar renders "SUNSET CITY RACERS" logo + 3 nav links
- [x] `/car-builder` returns HTTP 200 — CarScene, Toolbar, StatsPanel present in HTML
- [x] `/map-builder` returns HTTP 200 — MapBuilder present in HTML
- [x] `/drive` returns HTTP 200 — DriveScene present in HTML

### Car Builder
- [x] 3D car renders with bodies, wheels, engines
- [x] Translate tool moves vertices with symmetry
- [x] Scale tool resizes wheels/engines with mirroring
- [x] Paint tool colors individual faces
- [x] Config panel changes environment / wheel/engine type
- [x] Randomize button randomizes shape + colors
- [x] Stats panel updates (speed, handling, acceleration, mass, brake, power)

### Map Builder (manual browser check required)
- [ ] Grid renders
- [ ] Draw tool places blocks on click
- [ ] Edit tool selects and modifies block heights / color
- [ ] Delete tool removes blocks

### Movement (manual browser check required)
- [x] Vehicle spawns on test track
- [x] W/A/S/D controls vehicle movement
- [x] Camera follows vehicle

---

## GLB Files Copied
From `web/public/` to `app/public/models/`: 9 files
`LandEngine.glb`, `MotoEngine.glb`, `TrikeEngine.glb`, `AirEngine.glb`,
`AirEngineEnclosed.glb`, `SeaEngine.glb`, `SeaEngineEnclosed.glb`, `TownCenter.glb`, `Land.glb`

All placeholder GLB paths updated: `/LandEngine.glb` → `/models/LandEngine.glb`

---

## Known Issues / Decisions
- `three-stdlib` `Geometry` class (used in `block.js` `toConvexProps`) is deprecated — use `BufferGeometry` directly
- `planeBufferGeometry` → `planeGeometry` (Three.js r125+ deprecation)
- `sphereBufferGeometry` → `sphereGeometry`
- `@react-three/cannon` needs `Physics` provider wrapping any scene that uses physics hooks
- `@headlessui/react` RadioGroup not needed — replace with plain `<button>` groups
- `r3f-perf` removed (debug only)
