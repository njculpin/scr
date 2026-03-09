# SCR TypeScript Rewrite — Errors Fixed

---

## Phase 4: Car Builder

### Error 1 — `RefObject<T | null>` vs `RefObject<T>`

**File:** `src/components/car-builder/Body.tsx`

**Error:**
```
Argument of type 'RefObject<Mesh | null>' is not assignable to parameter of type 'RefObject<Mesh>'.
  Type 'Mesh | null' is not assignable to type 'Mesh'.
    Type 'null' is not assignable to type 'Mesh'.
```

**Cause:**
In React 18+, `useRef<T>(null)` returns `RefObject<T | null>`, NOT `RefObject<T>`.
Any helper function typed to accept `RefObject<T>` will reject it.

**Fix:**
Change helper parameter type from `RefObject<THREE.Mesh>` to `{ current: THREE.Mesh | null }`,
and use optional chaining instead of non-null assertion:

```ts
// WRONG
const pos = (r: React.RefObject<THREE.Mesh>) => ({
  x: r.current!.position.x,
})

// CORRECT
const pos = (r: { current: THREE.Mesh | null }) => ({
  x: r.current?.position.x ?? 0,
})
```

Also update any array of refs typed as `React.RefObject<THREE.Mesh>[]` to `React.RefObject<THREE.Mesh | null>[]`.

---

### Error 2 — `TransformControls` ref type mismatch

**File:** `src/components/car-builder/Body.tsx`

**Error:**
```
Type 'RefObject<Object3D | null>' is not assignable to type 'Ref<TransformControls> | undefined'.
```

**Cause:**
Passing a `useRef<THREE.Object3D>(null)` as the `ref` prop of `<TransformControls>`.
TransformControls expects its own specific ref type.

**Fix:**
Remove the `ref` prop from `<TransformControls>` entirely if it is not actually used in logic.
The ref was only carried over from the original JS — it served no purpose in the port.

```tsx
// WRONG
const transformRef = useRef<THREE.Object3D>(null)
<TransformControls ref={transformRef} object={active} ... />

// CORRECT — just omit the ref
<TransformControls object={active} ... />
```

---

### Error 3 — `JSX.IntrinsicElements` not available in placeholder components

**Files:** All 7 `src/components/car-builder/placeholders/*.tsx`

**Error:**
```
error TS2503: Cannot find namespace 'JSX'.
```

**Cause:**
Using `JSX.IntrinsicElements['group']` as a prop type for R3F group components.
The global `JSX` namespace requires explicit configuration and is not reliably available
in all R3F file contexts.

**Fix:**
Import `ThreeElements` from `@react-three/fiber` and use `ThreeElements['group']`:

```ts
// WRONG
export default function LandEngine(props: JSX.IntrinsicElements['group']) {

// CORRECT
import type { ThreeElements } from '@react-three/fiber'
export default function LandEngine(props: ThreeElements['group']) {
```

---

### Error 4 — GLTF node cast too strict

**Files:** All 7 `src/components/car-builder/placeholders/*.tsx`

**Error:**
```
Conversion of type 'GLTF & ObjectMap' to type '{ nodes: { engine: Mesh } }' may be a mistake
because neither type sufficiently overlaps with the other.
```

**Cause:**
`useGLTF` returns `GLTF & ObjectMap` where `nodes` is typed as `{ [name: string]: Object3D }`.
Casting directly to a specific named-node type fails strict overlap check.

**Fix:**
Use double cast via `unknown`:

```ts
// WRONG
const { nodes } = useGLTF('/models/LandEngine.glb') as LandEngineGLTF

// CORRECT
const { nodes } = useGLTF('/models/LandEngine.glb') as unknown as { nodes: { engine: THREE.Mesh } }
```

---

---

## Dev Server Setup (Next.js 16 + Tailwind v4)

### Error 5 — `ssr: false` not allowed in Server Components

**File:** `src/app/car-builder/page.tsx`

**Error:**
```
`ssr: false` is not allowed with `next/dynamic` in Server Components.
Please move it into a Client Component.
```

**Cause:**
`page.tsx` is a Server Component by default. `dynamic(..., { ssr: false })` can only be called inside a Client Component.

**Fix:**
Create a dedicated `'use client'` wrapper file and import that in the page instead:

```tsx
// src/components/car-builder/CarSceneClient.tsx
'use client'
import dynamic from 'next/dynamic'
const CarScene = dynamic(() => import('./CarScene'), { ssr: false })
export default function CarSceneClient() { return <CarScene /> }
```

---

### Error 6 — Turbopack CSS parsing failure (`[-:|]`)

**File:** `src/app/globals.css` (compiled output, not source)

**Error:**
```
Parsing CSS source code failed
.\[-\:\|\] {
  -: |;    ← Unexpected token Semicolon
```

**Cause:**
Turbopack + Tailwind v4 scans ALL files including `node_modules` CSS files (e.g. `next/font/google/target.css`). It finds strings that match Tailwind's arbitrary property syntax `[-:|]` and generates invalid CSS from them.

**Fix:**
Disable Turbopack entirely and use webpack:
```json
"dev": "next dev --webpack"
```

---

### Error 7 — `--no-turbopack` is not a valid flag

**File:** `package.json`

**Error:**
```
error: unknown option '--no-turbopack'
(Did you mean --turbopack?)
```

**Cause:**
In Next.js 16, the flag to disable Turbopack is `--webpack`, not `--no-turbopack`.

**Fix:**
```json
"dev": "next dev --webpack"
```

---

### Error 8 — `turbopack.root: __dirname` breaks `tailwindcss` resolution

**File:** `next.config.ts`

**Error:**
```
Error: Can't resolve 'tailwindcss' in 'C:\...\scr'
  using description file: C:\...\scr\package.json
  C:\...\scr\node_modules doesn't exist or is not a directory
```

**Cause:**
Setting `turbopack.root: __dirname` made Turbopack treat `scr/app/` as root, but the parent directory `scr/` has its own `package.json` (the original JS web project). Turbopack followed the workspace chain to `scr/package.json` and tried to resolve `tailwindcss` from there — where no `node_modules` exists.

**Fix:**
Remove `turbopack.root` entirely from `next.config.ts`. And use `--webpack` to avoid Turbopack altogether.

---

---

## Phase 6: Movement Models

### Error 9 — `useRaycastVehicle` wheel refs must be registered physics bodies

**File:** `src/components/movement/Vehicle.tsx`

**Symptom:**
Vehicle renders and falls onto the ground, but pressing W/A/S/D does nothing — car is completely unresponsive to controls.

**Cause:**
The cannon physics worker's `postStep` handler for `RaycastVehicle` does:
```js
const wheelBody = state.bodies[wheels[i]]
wheelBody.position.copy(t.position)   // crashes / no-ops if undefined
```
`state.bodies` only contains objects registered via `useBox`, `useCylinder`, etc.
Passing plain `useRef<THREE.Object3D>(null)` wheel refs means the worker can't find them by UUID → vehicle silently fails to set up.

**Fix:**
Replace `useRef` for each wheel with `useBox({ mass: 0, type: 'Kinematic' })`.
The returned ref is both the physics body ref AND the visual mesh ref:

```tsx
// WRONG — plain ref, not registered with physics system
const wFL = useRef<THREE.Object3D>(null)

// CORRECT — registered physics body, mass 0 so cannon controls it
const [wFLRef] = useBox<THREE.Mesh>(() => ({ mass: 0, args: [0.5, 0.5, 0.5], type: 'Kinematic' }))
```

Pass the `useBox` refs (not `useRef` refs) to `useRaycastVehicle`:
```tsx
const [, vehicle] = useRaycastVehicle(() => ({
  chassisBody: chassisRef as unknown as React.RefObject<THREE.Object3D>,
  wheels: [wFLRef, wFRRef, wRLRef, wRRRef],  // physics body refs
  wheelInfos,
}))
```

---

### Error 10 — Engine force direction inverted

**File:** `src/components/movement/Vehicle.tsx`

**Symptom:**
W key moves car backward, S key moves car forward (reversed controls).

**Cause:**
`applyEngineForce(value, wheelIndex)` in cannon-es uses positive value = forward (in the direction of `indexForwardAxis`). The original code had the sign flipped.

**Fix:**
```ts
// WRONG — W applies negative force → backward movement
const force = forward ? -ENGINE_FORCE : backward ? ENGINE_FORCE : 0

// CORRECT — W applies positive force → forward movement
const force = forward ? ENGINE_FORCE : backward ? -ENGINE_FORCE : 0
```

---

### Error 11 — White sky (no background color in drive scene)

**File:** `src/components/movement/DriveScene.tsx`

**Symptom:**
Top ~20% of the canvas viewport appears white — visible as a stripe above the ground plane horizon.

**Cause:**
R3F `Canvas` is transparent by default. The area above the ground plane horizon shows through to the white HTML page background.

**Fix:**
Add a `<color>` element inside the `<Physics>` / scene to set the background:
```tsx
<color attach="background" args={['#87CEEB']} />
```

---

### Error 12 — Arrow keys and Space scrolling the page

**File:** `src/hooks/useVehicleControls.ts`

**Symptom:**
Pressing arrow keys or Space while on the `/drive` page scrolls the browser instead of (or in addition to) controlling the vehicle.

**Cause:**
The browser's default behavior for arrow keys is to scroll the page. `window.addEventListener('keydown', ...)` fires but the default scroll action also fires.

**Fix:**
Call `e.preventDefault()` for each drive key in the `keydown` handler:
```ts
const down = (e: KeyboardEvent) => {
  if (e.key === 'ArrowUp')   { keys.current.forward  = true; e.preventDefault() }
  // ... etc for all drive keys
}
```

---

## Rules Learned (added to CLAUDE.md)

See `contributions/CLAUDE.md` for the canonical rule list.
