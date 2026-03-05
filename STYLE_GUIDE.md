# Sunset City Racers — Style Guide

## Visual Identity

### Heritage
Sunset City Racers inherits the cel-shaded, minimalist vector aesthetic of Vector City Racers (2009). The original game used bold flat colors, clean geometric shapes, and a top-down perspective that made environments feel like playful toy worlds. This revival modernizes the look while preserving that spirit.

### Art Direction
- **Cel-shaded rendering** with clean edges and bold outlines
- **Geometric, low-poly vehicles** that feel hand-crafted and toylike
- **Colorful, saturated environments** — each city/region has a distinct palette
- **Minimalist UI** — clean layouts, generous whitespace, clear iconography
- **Warm sunset tones** as the signature mood (the "Sunset" in the name)

---

## Color Palette

### Primary Colors
| Name            | Hex       | Usage                              |
|-----------------|-----------|-------------------------------------|
| Gatered Red     | `#F23005` | Primary brand, CTAs, alerts         |
| Gatered Dark    | `#8C0303` | Hover states, emphasis              |
| Sun Yellow      | `#F2DE79` | Highlights, rewards, achievements   |
| Mission Orange  | `#F6994B` | Secondary actions, notifications    |

### Environment Colors
| Name            | Hex       | Usage                              |
|-----------------|-----------|-------------------------------------|
| Light Bay       | `#048ABF` | Water, sea environments             |
| Dark Bay        | `#0367A6` | Deep water, sea UI accents          |
| Grass Green     | `#6FA66D` | Land environments, terrain          |
| Pavement        | `#273D40` | Roads, dark surfaces, text          |
| Sky Blue        | `#80ADBF` | Sky, atmosphere, light backgrounds  |
| Night Sky       | `#083A59` | Dark mode, night environments       |
| Fog             | `#AAB7BF` | Disabled states, subtle backgrounds |

### Web3 Colors
| Name            | Hex       | Usage                              |
|-----------------|-----------|-------------------------------------|
| Polygon Purple  | `#7B3FE4` | Blockchain features, wallet UI      |

### Vehicle Brand Palettes
Each of the 5 original brands had a distinct color identity. New brands created by players should establish their own 2-3 color palette:
- **Grid Motors** — Industrial, metallic tones
- **Mass Ballistic** — Bold, aggressive reds and blacks
- **Odonata Swift** — Organic greens and blues
- **Switchblade** — Electric yellows and dark accents
- **Opter Loco** — Vibrant purples and teals

---

## Typography

### Fonts
- **Headings**: System sans-serif stack (Tailwind default) — bold weight
- **Body text**: System sans-serif stack — regular weight
- **Code/data**: Monospace system stack

### Scale
Follow Tailwind's default type scale. Use semantic sizing:
- Page titles: `text-3xl` or `text-4xl`
- Section headings: `text-xl` or `text-2xl`
- Body: `text-base`
- Captions/labels: `text-sm`

---

## Component Patterns

### Layout
- Responsive grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Max content width with centered layout
- Consistent padding using Tailwind spacing scale (`p-4`, `p-6`, `p-8`)

### Cards
- Rounded corners: `rounded-md` or `rounded-lg`
- Subtle shadow: `shadow` or `shadow-md`
- White background with border for light mode

### Buttons
- Primary: Gatered Red background, white text, rounded
- Secondary: Outlined with border, transparent background
- Disabled: Fog color background, reduced opacity

### Forms
- Use `@tailwindcss/forms` plugin for consistent form styling
- RadioGroup components (from Headless UI) for tool/mode selection
- Color pickers via `react-color` for vehicle customization

### 3D Scenes
- Canvas fills available container with `position: absolute`
- Three-light setup: KeyLight, FillLight, RimLight for consistent rendering
- OrbitControls for camera manipulation in editors
- TransformControls for vertex/object manipulation
- Suspense boundaries with null fallbacks for async 3D assets

---

## TypeScript Standards

This project is migrating to TypeScript. All new code must be TypeScript. When modifying existing JavaScript files, convert them to `.ts`/`.tsx` as part of the change.

### Strict Configuration
Enable strict mode in `tsconfig.json`. At minimum:
```jsonc
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

### General Rules
- Prefer `interface` over `type` for object shapes — interfaces produce clearer error messages and are extensible
- Use `type` for unions, intersections, mapped types, and utility compositions
- Never use `any` — use `unknown` and narrow with type guards when the shape is truly unknown
- Never use `@ts-ignore` — use `@ts-expect-error` with a comment explaining why, and only as a last resort
- Avoid type assertions (`as`) — prefer type guards, discriminated unions, or generics
- Use `satisfies` when you need to validate a value matches a type without widening it
- Use `const` assertions (`as const`) for literal objects and arrays that should not be mutated
- Prefer `readonly` for properties and array parameters that should not be mutated

### Naming Conventions
- Interfaces: PascalCase, no `I` prefix — `Vehicle`, not `IVehicle`
- Type aliases: PascalCase — `EditTool`, `VehicleEnvironment`
- Enums: PascalCase name, PascalCase members — prefer union types over enums where possible
- Generic parameters: descriptive single-word names — `TItem`, `TResponse`, not just `T` unless context is obvious

### Function Signatures
- Always annotate return types on exported functions — inferred returns are fine for local helpers
- Use overloads sparingly — prefer unions or generics
- Prefer named parameters via an options object over long positional parameter lists (more than 3 parameters)

```typescript
// Prefer this
function createVehicle(options: CreateVehicleOptions): Promise<Vehicle> {}

// Over this
function createVehicle(name: string, brand: string, env: string, stats: Stats): Promise<Vehicle> {}
```

### React Components
- Props interfaces named `<ComponentName>Props` — e.g., `EditorProps`, `VehicleCardProps`
- Use `React.FC` sparingly — prefer explicit return types or plain function declarations
- Children as an explicit prop when needed, not assumed via `React.FC`

```typescript
interface VehicleCardProps {
  readonly vehicle: Vehicle
  readonly onSelect: (id: string) => void
}

function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  // ...
}
```

### Zustand Store
- Define the store state and actions as a single interface
- Use the `create<StoreState>()` generic form
- Separate state shape from action signatures for clarity

```typescript
interface GameState {
  readonly editTool: EditTool
  readonly activeCar: Vehicle
  // actions
  setEditTool: (tool: EditTool) => void
  setCarBodyShape: (index: number, vertex: Vector3) => void
}
```

### API Layer
- Define request and response shapes as interfaces
- Use discriminated unions for API responses that can succeed or fail
- Handler return types should always be explicit

```typescript
interface ApiSuccess<T> {
  readonly status: 'success'
  readonly data: T
}

interface ApiError {
  readonly status: 'error'
  readonly message: string
}

type ApiResponse<T> = ApiSuccess<T> | ApiError
```

### Imports
- Use `import type` for type-only imports — keeps runtime bundles clean
- Group imports: external packages, then internal modules, then relative paths
- Avoid barrel files (`index.ts` re-exports) in large directories — they defeat tree-shaking

```typescript
import type { Vehicle, Brand } from '@/types'

import { useStore } from '@/game/store'
import { formatJSONResponse } from '@/libs/api-gateway'

import { EditorCanvas } from './EditorCanvas'
```

### Error Handling
- Use typed error classes or discriminated union results, not thrown strings
- Async functions should use try/catch with specific error narrowing
- Never swallow errors with empty catch blocks — log at minimum, prefer propagation

### Migration Strategy
When converting an existing `.js` file to TypeScript:
1. Rename to `.ts`/`.tsx`
2. Add explicit types to function signatures and exports
3. Replace `any` with proper types
4. Fix all strict-mode errors before committing
5. Do not mix conversion with feature work — conversion is a standalone commit

---

## Code Style

### Formatting (enforced by Prettier)
- Single quotes for strings
- No semicolons
- Trailing commas where valid

### React
- Functional components only (no class components)
- Hooks for all state and effects
- Named exports for components, default exports for pages
- camelCase for variables and functions
- PascalCase for components and constructors

### File Organization
- Feature-based directory structure (brands, vehicles, levels)
- Co-locate related files (handler + schema + config in same directory)
- Shared utilities in `libs/` (API) or at module root (web)
- TypeScript files use `.ts` for logic, `.tsx` for JSX

### State Management
- Zustand for game/editor state — single store in `game/store.ts`
- React Context for cross-cutting concerns (auth)
- Immutable updates using spread operators and array methods

### API Handlers
- One handler per file, one action per endpoint
- Always wrap with `middyfy` for CORS and JSON parsing
- Use `formatJSONResponse` for all responses
- Validate request bodies with JSON schemas

---

## Asset Specifications

### Vehicle Models
- Format: GLB (binary glTF)
- Exported from Three.js scene via GLTFExporter
- Stored on IPFS (Filebase) and S3

### Vehicle Images
- Format: JPG
- Resolution: 512x512 pixels
- White background, centered vehicle render
- Captured from 3D canvas

### Metadata
- Format: JSON
- Fields: name, description, image, animation_url, attributes
- Stored on IPFS and S3

---

## Accessibility

- Use semantic HTML elements
- Ensure color contrast meets WCAG AA standards
- Keyboard navigation support for all interactive elements
- Use `@react-aria` components for accessible sliders and controls
- Screen reader support via `@react-aria/visually-hidden`
