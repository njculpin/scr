import { create } from 'zustand'
import type { Car, Body, FaceId } from '@/types/car'
import type { EditTool, Vector3Tuple } from '@/types/common'

// ─── helpers ────────────────────────────────────────────────────────────────

const RANDOM_COLORS = [
  '#1c1917', '#44403c', '#78716c', '#d6d3d1', '#f5f5f4',
  '#7f1d1d', '#b91c1c', '#ef4444', '#fca5a5', '#fee2e2',
  '#7c2d12', '#c2410c', '#f97316', '#fcd34d', '#fef3c7',
  '#14532d', '#15803d', '#22c55e', '#bef264', '#dcfce7',
  '#1e3a8a', '#1d4ed8', '#3b82f6', '#93c5fd', '#dbeafe',
  '#4c1d95', '#6d28d9', '#8b5cf6', '#c4b5fd', '#ede9fe',
]

const getRandomHex = () =>
  RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]

const PRESET_SHAPES: Array<Array<Pick<Body, 'id' | 'one' | 'two' | 'three' | 'four' | 'five' | 'six' | 'seven' | 'eight' | 'position'>>> = [
  [
    {
      id: '0',
      one: [-0.22161659828024027, -0.977703945650301, 2.441061456887562],
      two: [0.22161659828024027, -0.977703945650301, 2.441061456887562],
      three: [-0.75, 0.8413764074062535, 0.75],
      four: [0.75, 0.8413764074062535, 0.75],
      five: [0.75, 0.10891409145704789, -0.95],
      six: [0.75, 1.0554836239874654, -0.95],
      seven: [-0.75, 0.10891409145704789, -0.95],
      eight: [-0.75, 1.0554836239874654, -0.95],
      position: [0, 0, 0],
    },
    {
      id: '1',
      one: [-1, -1, 2],
      two: [1, -1, 2],
      three: [-0.3535320484548743, -0.6388500187550855, 2],
      four: [0.3535320484548743, -0.6388500187550855, 2],
      five: [1, -1, -1],
      six: [1.8056497254513362, 0.4, -1],
      seven: [-1, -1, -1],
      eight: [-1.8056497254513362, 0.4, -1],
      position: [0, 0, 0],
    },
  ],
  [
    {
      id: '0',
      one: [-2.4628369713170715, -1, 2],
      two: [2.4628369713170715, -1, 2],
      three: [-1.5175117046314968, 0.4, 2],
      four: [1.5175117046314968, 0.4, 2],
      five: [2.7242405808421606, -1, -1],
      six: [1.2549843239514882, 0.4, -1],
      seven: [-2.7242405808421606, -1, -1],
      eight: [-1.2549843239514882, 0.4, -1],
      position: [0, 0, 0],
    },
    {
      id: '1',
      one: [-0.75, 0.4, 0.75],
      two: [0.75, 0.4, 0.75],
      three: [-0.75, 1.0405529590747902, 0.75],
      four: [0.75, 1.0405529590747902, 0.75],
      five: [0.75, 0.4, -0.95],
      six: [0.75, 0.5682955107682712, -0.95],
      seven: [-0.75, 0.4, -0.95],
      eight: [-0.75, 0.5682955107682712, -0.95],
      position: [0, 0, 0],
    },
  ],
]

const getRandomShape = () =>
  PRESET_SHAPES[Math.floor(Math.random() * PRESET_SHAPES.length)]

const DEFAULT_COLORS = (hex = '#78716c') => [
  { id: 'front-bottom' as FaceId, hex },
  { id: 'front-top' as FaceId, hex },
  { id: 'back-bottom' as FaceId, hex },
  { id: 'back-top' as FaceId, hex },
  { id: 'bottom-front' as FaceId, hex },
  { id: 'bottom-back' as FaceId, hex },
  { id: 'top-back' as FaceId, hex },
  { id: 'top-front' as FaceId, hex },
  { id: 'left-bottom' as FaceId, hex },
  { id: 'left-top' as FaceId, hex: '#22c55e' },
  { id: 'right-top' as FaceId, hex: '#22c55e' },
  { id: 'right-bottom' as FaceId, hex },
]

// ─── default car ────────────────────────────────────────────────────────────

const DEFAULT_CAR: Car = {
  id: 1,
  environment: 'Land',
  name: 'Car',
  speed: 0,
  handling: 0,
  acceleration: 0,
  mass: 0,
  brake: 0,
  power: 0,
  bodies: [
    {
      id: '0',
      speed: 0, handling: 0, acceleration: 0, mass: 10, brake: 0,
      colors: DEFAULT_COLORS(),
      one: [-0.75, 0.4, 0.75], two: [0.75, 0.4, 0.75],
      three: [-0.75, 1.5, 0.75], four: [0.75, 1.5, 0.75],
      five: [0.75, 0.4, -0.95], six: [0.75, 1.5, -0.95],
      seven: [-0.75, 0.4, -0.95], eight: [-0.75, 1.5, -0.95],
      position: [0, 0, 0],
    },
    {
      id: '1',
      speed: 0, handling: 0, acceleration: 0, mass: 10, brake: 0,
      colors: DEFAULT_COLORS(),
      one: [-1, -1, 2], two: [1, -1, 2],
      three: [-1, 0.4, 2], four: [1, 0.4, 2],
      five: [1, -1, -1], six: [1, 0.4, -1],
      seven: [-1, -1, -1], eight: [-1, 0.4, -1],
      position: [0, 0, 0],
    },
  ],
  wheels: [
    { id: '0', environment: 'Land', name: 'Bike', speed: 3, handling: 3, acceleration: 3, mass: 2, brake: 1, axis: 'front', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [0,-1,2] },
    { id: '1', environment: 'Land', name: 'Bike', speed: 3, handling: 3, acceleration: 3, mass: 2, brake: 1, axis: 'rear', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [0,-1,-1] },
    { id: '2', environment: 'Land', name: 'Trike', speed: 3, handling: 4, acceleration: 3, mass: 2, brake: 2, axis: 'front', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [-1,-1,2] },
    { id: '3', environment: 'Land', name: 'Trike', speed: 3, handling: 4, acceleration: 3, mass: 2, brake: 2, axis: 'front', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [1,-1,2] },
    { id: '4', environment: 'Land', name: 'Trike', speed: 3, handling: 4, acceleration: 3, mass: 2, brake: 2, axis: 'rear', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [0,-1,-1] },
    { id: '5', environment: 'Land', name: 'Car', speed: 4, handling: 5, acceleration: 5, mass: 2, brake: 4, axis: 'front', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [-1,-1,2] },
    { id: '6', environment: 'Land', name: 'Car', speed: 4, handling: 5, acceleration: 5, mass: 2, brake: 4, axis: 'front', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [1,-1,2] },
    { id: '7', environment: 'Land', name: 'Car', speed: 4, handling: 5, acceleration: 5, mass: 2, brake: 4, axis: 'rear', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [-1,-1,-1] },
    { id: '8', environment: 'Land', name: 'Car', speed: 4, handling: 5, acceleration: 5, mass: 2, brake: 4, axis: 'rear', width: 0.5, radius: 0.5, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [1,-1,-1] },
    { id: '9', environment: 'Air', name: 'Single', speed: 0, handling: 0, acceleration: 3, mass: 5, brake: 3, axis: 'rear', width: 0.5, radius: 0.4, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [-1,-1.1,-2] },
    { id: '10', environment: 'Air', name: 'Single', speed: 0, handling: 0, acceleration: 3, mass: 5, brake: 3, axis: 'rear', width: 0.5, radius: 0.4, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [1,-1.1,-2] },
    { id: '11', environment: 'Air', name: 'Single', speed: 0, handling: 0, acceleration: 1, mass: 2, brake: 3, axis: 'front', width: 0.65, radius: 0.3, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [0,-1.2,2] },
    { id: '12', environment: 'Air', name: 'Twin', speed: 0, handling: 0, acceleration: 3, mass: 5, brake: 3, axis: 'rear', width: 0.5, radius: 0.4, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [-1,-1.1,-2] },
    { id: '13', environment: 'Air', name: 'Twin', speed: 0, handling: 0, acceleration: 3, mass: 5, brake: 3, axis: 'rear', width: 0.5, radius: 0.4, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [1,-1.1,-2] },
    { id: '14', environment: 'Air', name: 'Twin', speed: 0, handling: 0, acceleration: 1, mass: 2, brake: 3, axis: 'front', width: 0.65, radius: 0.3, scale: [1,1,1], rotation: [0,0,Math.PI/2], position: [0,-1.2,2] },
  ],
  engines: [
    { id: '0', environment: 'Land', name: 'Bike', speed: 6, handling: 7, acceleration: 10, mass: 4, brake: 7, width: 1.2, height: 1.2, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,0,1.45] },
    { id: '1', environment: 'Land', name: 'Trike', speed: 6, handling: 8, acceleration: 9, mass: 4, brake: 8, width: 1.2, height: 1.2, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,0,1.45] },
    { id: '2', environment: 'Land', name: 'Car', speed: 9, handling: 9, acceleration: 7, mass: 8, brake: 9, width: 1.2, height: 1.2, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,0,1.45] },
    { id: '3', environment: 'Air', name: 'Single Turbo', speed: 25, handling: 5, acceleration: 6, mass: 10, brake: 4, width: 1.2, height: 1.2, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,0,1.5] },
    { id: '4', environment: 'Air', name: 'Twin Turbo', speed: 25, handling: 5, acceleration: 6, mass: 10, brake: 4, width: 1.2, height: 1.2, depth: 1.3, scale: [1,1,1], rotation: [0,0,0], position: [-2,0,1.5] },
    { id: '5', environment: 'Air', name: 'Twin Turbo', speed: 25, handling: 5, acceleration: 6, mass: 10, brake: 4, width: 1.2, height: 1.2, depth: 1.3, scale: [1,1,1], rotation: [0,0,0], position: [2,0,1.5] },
    { id: '6', environment: 'Air', name: 'Single Stealth', speed: 22, handling: 5, acceleration: 6, mass: 9, brake: 4, width: 1.2, height: 1.2, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,0.5,1.5] },
    { id: '7', environment: 'Air', name: 'Twin Stealth', speed: 22, handling: 5, acceleration: 6, mass: 9, brake: 4, width: 1.2, height: 1.2, depth: 1.3, scale: [1,1,1], rotation: [0,0,0], position: [-1.5,0.5,1.5] },
    { id: '8', environment: 'Air', name: 'Twin Stealth', speed: 22, handling: 5, acceleration: 6, mass: 9, brake: 4, width: 1.2, height: 1.2, depth: 1.3, scale: [1,1,1], rotation: [0,0,0], position: [1.5,0.5,1.5] },
    { id: '9', environment: 'Sea', name: 'Single Outboard', speed: 6, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,-1,-2] },
    { id: '10', environment: 'Sea', name: 'Dual Outboard', speed: 4, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [1,-1,-2] },
    { id: '11', environment: 'Sea', name: 'Dual Outboard', speed: 4, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [-1,-1,-2] },
    { id: '12', environment: 'Sea', name: 'Single Inboard', speed: 4, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [0,-1,-2] },
    { id: '13', environment: 'Sea', name: 'Dual Inboard', speed: 4, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [1,-1,-2] },
    { id: '14', environment: 'Sea', name: 'Dual Inboard', speed: 4, handling: 4, acceleration: 5, mass: 6, brake: 5, width: 1, height: 1.65, depth: 1.2, scale: [1,1,1], rotation: [0,0,0], position: [-1,-1,-2] },
  ],
}

// ─── stat calculation helpers (ported from create.js saveConfiguration) ─────

const dist = (a: Vector3Tuple, b: Vector3Tuple) => {
  const dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2]
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

const midpoint = (a: Vector3Tuple, b: Vector3Tuple): Vector3Tuple => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
  (a[2] + b[2]) / 2,
]

const triangleArea = (a: Vector3Tuple, b: Vector3Tuple, c: Vector3Tuple) => {
  const base = dist(a, b)
  const height = dist(midpoint(a, b), c)
  return 0.5 * base * height
}

// ─── store types ─────────────────────────────────────────────────────────────

interface CarStore {
  activeCar: Car
  editTool: EditTool
  selectedPaintColor: string
  vehicleName: string

  setVehicleName: (name: string) => void
  setEditTool: (tool: EditTool) => void
  setSelectedPaintColor: (color: string) => void

  setCarAttribute: (key: keyof Car, value: Car[keyof Car]) => void
  setTrianglePaintColor: (bodyId: string, faceId: FaceId, hex: string) => void
  setCarBodyShape: (bodyId: string, vertex: keyof Body, value: Vector3Tuple) => void
  setCarWheelPosition: (wheelId: string, value: Vector3Tuple) => void
  setCarWheelScale: (wheelId: string, value: Vector3Tuple) => void
  setCarEngineAttributes: (engineId: string, key: 'position' | 'scale', value: Vector3Tuple) => void

  resetShape: () => void
  randomize: () => void
  saveConfiguration: () => void
}

// ─── store ───────────────────────────────────────────────────────────────────

const useCarStore = create<CarStore>((set, get) => ({
  activeCar: DEFAULT_CAR,
  editTool: 'Translate',
  selectedPaintColor: '',
  vehicleName: '',

  setVehicleName: (name) => set({ vehicleName: name }),
  setEditTool: (tool) => set({ editTool: tool }),
  setSelectedPaintColor: (color) => set({ selectedPaintColor: color }),

  setCarAttribute: (key, value) =>
    set((s) => ({ activeCar: { ...s.activeCar, [key]: value } })),

  setTrianglePaintColor: (bodyId, faceId, hex) =>
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        bodies: s.activeCar.bodies.map((b) =>
          b.id !== bodyId ? b : {
            ...b,
            colors: b.colors.map((c) => c.id === faceId ? { id: c.id, hex } : c),
          }
        ),
      },
    })),

  setCarBodyShape: (bodyId, vertex, value) =>
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        bodies: s.activeCar.bodies.map((b) =>
          b.id !== bodyId ? b : { ...b, [vertex]: value }
        ),
      },
    })),

  setCarWheelPosition: (wheelId, value) =>
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        wheels: s.activeCar.wheels.map((w) =>
          w.id !== wheelId ? w : { ...w, position: value }
        ),
      },
    })),

  setCarWheelScale: (wheelId, value) =>
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        wheels: s.activeCar.wheels.map((w) =>
          w.id !== wheelId ? w : { ...w, scale: value }
        ),
      },
    })),

  setCarEngineAttributes: (engineId, key, value) =>
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        engines: s.activeCar.engines.map((e) =>
          e.id !== engineId ? e : { ...e, [key]: value }
        ),
      },
    })),

  resetShape: () => {
    const second = getRandomHex()
    const third = getRandomHex()
    const first = getRandomHex()
    const ranBool = Math.random() < 0.5
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        bodies: s.activeCar.bodies.map((body) => {
          const colors = [
            { id: 'front-bottom' as FaceId, hex: second },
            { id: 'front-top' as FaceId, hex: second },
            { id: 'back-bottom' as FaceId, hex: third },
            { id: 'back-top' as FaceId, hex: third },
            { id: 'bottom-front' as FaceId, hex: third },
            { id: 'bottom-back' as FaceId, hex: third },
            { id: 'top-back' as FaceId, hex: body.id === '0' ? (ranBool ? third : second) : third },
            { id: 'top-front' as FaceId, hex: body.id === '0' ? (ranBool ? third : second) : third },
            { id: 'left-bottom' as FaceId, hex: first },
            { id: 'left-top' as FaceId, hex: second },
            { id: 'right-top' as FaceId, hex: second },
            { id: 'right-bottom' as FaceId, hex: first },
          ]
          if (body.id === '0') {
            return { ...body, colors, one: [-0.75,0.4,0.75], two: [0.75,0.4,0.75], three: [-0.75,1.5,0.75], four: [0.75,1.5,0.75], five: [0.75,0.4,-0.95], six: [0.75,1.5,-0.95], seven: [-0.75,0.4,-0.95], eight: [-0.75,1.5,-0.95], position: [0,0,0] }
          }
          return { ...body, colors, one: [-1,-1,2], two: [1,-1,2], three: [-1,0.4,2], four: [1,0.4,2], five: [1,-1,-1], six: [1,0.4,-1], seven: [-1,-1,-1], eight: [-1,0.4,-1], position: [0,0,0] }
        }),
      },
    }))
  },

  randomize: () => {
    const first = getRandomHex(), second = getRandomHex()
    const third = getRandomHex(), fourth = getRandomHex()
    const shape = getRandomShape()
    const topShape = shape.find((x) => x.id === '0')!
    const bottomShape = shape.find((x) => x.id === '1')!
    set((s) => ({
      activeCar: {
        ...s.activeCar,
        bodies: s.activeCar.bodies.map((body) => {
          const src = body.id === '0' ? topShape : bottomShape
          const colors = [
            { id: 'front-bottom' as FaceId, hex: second },
            { id: 'front-top' as FaceId, hex: second },
            { id: 'back-bottom' as FaceId, hex: third },
            { id: 'back-top' as FaceId, hex: third },
            { id: 'bottom-front' as FaceId, hex: third },
            { id: 'bottom-back' as FaceId, hex: third },
            { id: 'top-back' as FaceId, hex: body.id === '0' ? fourth : third },
            { id: 'top-front' as FaceId, hex: body.id === '0' ? fourth : third },
            { id: 'left-bottom' as FaceId, hex: first },
            { id: 'left-top' as FaceId, hex: second },
            { id: 'right-top' as FaceId, hex: second },
            { id: 'right-bottom' as FaceId, hex: first },
          ]
          return { ...body, colors, ...src }
        }),
      },
    }))
  },

  saveConfiguration: () => {
    const { activeCar } = get()

    const usedEngines = activeCar.engines.filter(
      (e) => e.name === activeCar.name && e.environment === activeCar.environment
    )
    const engineScaleSum = usedEngines.reduce((s, e) => s + e.scale[0] * e.scale[1] * e.scale[2], 0)
    const remappedEngines = usedEngines.map((engine) => {
      const opposite = usedEngines.find((e) => e.id !== engine.id)
      const gap = opposite ? Math.abs(engine.position[0] - opposite.position[0]) : 0
      return {
        ...engine,
        handling: Math.round((engine.handling / engineScaleSum) * 2 + gap * 2),
        speed: Math.round(engine.speed * engineScaleSum - gap),
        acceleration: Math.round(engine.acceleration * engineScaleSum),
        mass: Math.round(engine.mass * engineScaleSum),
      }
    })

    const usedWheels = activeCar.wheels.filter(
      (w) => w.name === activeCar.name.split(' ')[0] && w.environment === activeCar.environment
    )
    const remappedWheels = usedWheels.map((wheel) => {
      const scaleSum = usedWheels.reduce((s, w) => s + w.scale[0] * w.scale[1] * w.scale[2], 0)
      const mirror = usedWheels.find((w) => w.id !== wheel.id && w.axis === wheel.axis)
      const axisLen = mirror ? dist(wheel.position, mirror.position) : 0
      return {
        ...wheel,
        speed: Math.round(wheel.speed - axisLen),
        handling: Math.round(wheel.handling + axisLen),
        mass: Math.round(wheel.mass * scaleSum),
      }
    })

    const remappedBodies = activeCar.bodies.map((body) => {
      const { one, two, three, four, five, six, seven, eight } = body
      const area = Math.round(
        triangleArea(one, two, three) + triangleArea(four, two, three) +
        triangleArea(five, six, seven) + triangleArea(seven, six, seven) +
        triangleArea(one, seven, eight) + triangleArea(three, one, eight) +
        triangleArea(two, four, six) + triangleArea(five, five, six) +
        triangleArea(three, four, eight) + triangleArea(eight, four, six) +
        triangleArea(one, two, five) + triangleArea(eight, five, seven)
      )
      const frontWidth = dist(one, two)
      const bodyLength = dist(one, seven)
      const backWidth = dist(seven, five)
      const backHeight = dist(seven, eight)
      return {
        ...body,
        speed: Math.round(body.speed + bodyLength + (10 - frontWidth)),
        handling: Math.round(body.handling + frontWidth + backWidth),
        acceleration: Math.round(body.acceleration + backHeight),
        mass: body.mass + area,
      }
    })

    const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0)
    const totalSpeed = sum([...remappedWheels, ...remappedEngines, ...remappedBodies].map((x) => x.speed))
    const envMult = activeCar.environment === 'Air' ? 5 : activeCar.environment === 'Land' ? 4 : 3
    const totalHandling = sum([...remappedWheels, ...remappedEngines, ...remappedBodies].map((x) => x.handling))
    const totalAcceleration = sum([...remappedWheels, ...remappedEngines, ...remappedBodies].map((x) => x.acceleration))
    const totalMass = sum([...remappedWheels, ...remappedEngines, ...remappedBodies].map((x) => x.mass))
    const totalBrake = sum([...remappedWheels, ...remappedEngines, ...remappedBodies].map((x) => x.brake))
    const power = totalSpeed + totalHandling + totalAcceleration + totalMass + totalBrake

    set((s) => ({
      activeCar: {
        ...s.activeCar,
        speed: totalSpeed * envMult,
        handling: totalHandling,
        acceleration: totalAcceleration,
        mass: totalMass,
        brake: totalBrake,
        power,
      },
    }))
  },
}))

export default useCarStore
