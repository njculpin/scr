import create from 'zustand'
import axios from 'axios'
import { Stats } from '@react-three/drei'

const getRandomShape = () => {
  const shapes = [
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
  return shapes[Math.floor(Math.random() * shapes.length)]
}

const getRandomHex = () => {
  const colors = [
    '#1c1917',
    '#44403c',
    '#78716c',
    '#d6d3d1',
    '#f5f5f4',
    '#7f1d1d',
    '#b91c1c',
    '#ef4444',
    '#fca5a5',
    '#fee2e2',
    '#7c2d12',
    '#c2410c',
    '#f97316',
    '#fcd34d',
    '#fef3c7',
    '#14532d',
    '#15803d',
    '#22c55e',
    '#bef264',
    '#dcfce7',
    '#1e3a8a',
    '#1d4ed8',
    '#3b82f6',
    '#93c5fd',
    '#dbeafe',
    '#4c1d95',
    '#6d28d9',
    '#8b5cf6',
    '#c4b5fd',
    '#ede9fe',
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

const useStore = create((set, get) => {
  return {
    editTool: 'Translate',
    selectedPaintColor: '',
    vehicleName: '',
    vehicleId: '',
    activeCar: {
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
          speed: 0,
          handling: 0,
          acceleration: 0,
          mass: 10,
          brake: 0,
          colors: [
            { id: 'front-bottom', hex: '#78716c' },
            { id: 'front-top', hex: '#78716c' },
            { id: 'back-bottom', hex: '#78716c' },
            { id: 'back-top', hex: '#78716c' },
            { id: 'bottom-front', hex: '#78716c' },
            { id: 'bottom-back', hex: '#78716c' },
            { id: 'top-back', hex: '#78716c' },
            { id: 'top-front', hex: '#78716c' },
            { id: 'left-bottom', hex: '#78716c' },
            { id: 'left-top', hex: '#22c55e' },
            { id: 'right-top', hex: '#22c55e' },
            { id: 'right-bottom', hex: '#78716c' },
          ],
          one: [-0.75, 0.4, 0.75],
          two: [0.75, 0.4, 0.75],
          three: [-0.75, 1.5, 0.75],
          four: [0.75, 1.5, 0.75],
          five: [0.75, 0.4, -0.95],
          six: [0.75, 1.5, -0.95],
          seven: [-0.75, 0.4, -0.95],
          eight: [-0.75, 1.5, -0.95],
          position: [0, 0, 0],
        },
        {
          id: '1',
          speed: 0,
          handling: 0,
          acceleration: 0,
          mass: 10,
          brake: 0,
          colors: [
            { id: 'front-bottom', hex: '#78716c' },
            { id: 'front-top', hex: '#78716c' },
            { id: 'back-bottom', hex: '#78716c' },
            { id: 'back-top', hex: '#78716c' },
            { id: 'bottom-front', hex: '#78716c' },
            { id: 'bottom-back', hex: '#78716c' },
            { id: 'top-back', hex: '#78716c' },
            { id: 'top-front', hex: '#78716c' },
            { id: 'left-bottom', hex: '#78716c' },
            { id: 'left-top', hex: '#22c55e' },
            { id: 'right-top', hex: '#22c55e' },
            { id: 'right-bottom', hex: '#78716c' },
          ],
          one: [-1, -1, 2],
          two: [1, -1, 2],
          three: [-1, 0.4, 2],
          four: [1, 0.4, 2],
          five: [1, -1, -1],
          six: [1, 0.4, -1],
          seven: [-1, -1, -1],
          eight: [-1, 0.4, -1],
          position: [0, 0, 0],
        },
      ],
      wheels: [
        {
          id: '0',
          environment: 'Land',
          name: 'Bike',
          speed: 3,
          handling: 3,
          acceleration: 3,
          mass: 2,
          brake: 1,
          axis: 'front',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [0, -1, 2],
        },
        {
          id: '1',
          environment: 'Land',
          name: 'Bike',
          speed: 3,
          handling: 3,
          acceleration: 3,
          mass: 2,
          brake: 1,
          axis: 'rear',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [0, -1, -1],
        },
        {
          id: '2',
          environment: 'Land',
          name: 'Trike',
          speed: 3,
          handling: 4,
          acceleration: 3,
          mass: 2,
          brake: 2,
          axis: 'front',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [-1, -1, 2],
        },
        {
          id: '3',
          environment: 'Land',
          name: 'Trike',
          speed: 3,
          handling: 4,
          acceleration: 3,
          mass: 2,
          brake: 2,
          axis: 'front',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [1, -1, 2],
        },
        {
          id: '4',
          environment: 'Land',
          name: 'Trike',
          speed: 3,
          handling: 4,
          acceleration: 3,
          mass: 2,
          brake: 2,
          axis: 'rear',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [0, -1, -1],
        },
        {
          id: '5',
          environment: 'Land',
          name: 'Car',
          speed: 4,
          handling: 5,
          acceleration: 5,
          mass: 2,
          brake: 4,
          axis: 'front',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [-1, -1, 2],
        },
        {
          id: '6',
          environment: 'Land',
          name: 'Car',
          speed: 4,
          handling: 5,
          acceleration: 5,
          mass: 2,
          brake: 4,
          axis: 'front',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [1, -1, 2],
        },
        {
          id: '7',
          environment: 'Land',
          name: 'Car',
          speed: 4,
          handling: 5,
          acceleration: 5,
          mass: 2,
          brake: 4,
          axis: 'rear',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [-1, -1, -1],
        },
        {
          id: '8',
          environment: 'Land',
          name: 'Car',
          speed: 4,
          handling: 5,
          acceleration: 5,
          mass: 2,
          brake: 4,
          axis: 'rear',
          width: 0.5,
          radius: 0.5,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [1, -1, -1],
        },
        {
          id: '9',
          environment: 'Air',
          name: 'Single',
          speed: 0,
          handling: 0,
          acceleration: 3,
          mass: 5,
          brake: 3,
          axis: 'rear',
          width: 0.5,
          radius: 0.4,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [-1, -1.1, -2],
        },
        {
          id: '10',
          environment: 'Air',
          name: 'Single',
          speed: 0,
          handling: 0,
          acceleration: 3,
          mass: 5,
          brake: 3,
          axis: 'rear',
          width: 0.5,
          radius: 0.4,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [1, -1.1, -2],
        },
        {
          id: '11',
          environment: 'Air',
          name: 'Single',
          speed: 0,
          handling: 0,
          acceleration: 1,
          mass: 2,
          brake: 3,
          axis: 'front',
          width: 0.65,
          radius: 0.3,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [0, -1.2, 2],
        },
        {
          id: '12',
          environment: 'Air',
          name: 'Twin',
          speed: 0,
          handling: 0,
          acceleration: 3,
          mass: 5,
          brake: 3,
          axis: 'rear',
          width: 0.5,
          radius: 0.4,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [-1, -1.1, -2],
        },
        {
          id: '13',
          environment: 'Air',
          name: 'Twin',
          speed: 0,
          handling: 0,
          acceleration: 3,
          mass: 5,
          brake: 3,
          axis: 'rear',
          width: 0.5,
          radius: 0.4,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [1, -1.1, -2],
        },
        {
          id: '14',
          environment: 'Air',
          name: 'Twin',
          speed: 0,
          handling: 0,
          acceleration: 1,
          mass: 2,
          brake: 3,
          axis: 'front',
          width: 0.65,
          radius: 0.3,
          scale: [1, 1, 1],
          rotation: [0, 0, Math.PI / 2],
          position: [0, -1.2, 2],
        },
      ],
      engines: [
        {
          id: '0',
          environment: 'Land',
          name: 'Bike',
          speed: 6,
          handling: 7,
          acceleration: 10,
          mass: 4,
          brake: 7,
          width: 1.2,
          height: 1.2,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, 0, 1.45],
        },
        {
          id: '1',
          environment: 'Land',
          name: 'Trike',
          speed: 6,
          handling: 8,
          acceleration: 9,
          mass: 4,
          brake: 8,
          width: 1.2,
          height: 1.2,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, 0, 1.45],
        },
        {
          id: '2',
          environment: 'Land',
          name: 'Car',
          speed: 9,
          handling: 9,
          acceleration: 7,
          mass: 8,
          brake: 9,
          width: 1.2,
          height: 1.2,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, 0, 1.45],
        },
        {
          id: '3',
          environment: 'Air',
          name: 'Single Turbo',
          speed: 25,
          handling: 5,
          acceleration: 6,
          mass: 10,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, 0, 1.5],
        },
        {
          id: '4',
          environment: 'Air',
          name: 'Twin Turbo',
          speed: 25,
          handling: 5,
          acceleration: 6,
          mass: 10,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.3,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [-2, 0, 1.5],
        },
        {
          id: '5',
          environment: 'Air',
          name: 'Twin Turbo',
          speed: 25,
          handling: 5,
          acceleration: 6,
          mass: 10,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.3,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [2, 0, 1.5],
        },
        {
          id: '6',
          environment: 'Air',
          name: 'Single Stealth',
          speed: 22,
          handling: 5,
          acceleration: 6,
          mass: 9,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, 0.5, 1.5],
        },
        {
          id: '7',
          environment: 'Air',
          name: 'Twin Stealth',
          speed: 22,
          handling: 5,
          acceleration: 6,
          mass: 9,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.3,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [-1.5, 0.5, 1.5],
        },
        {
          id: '8',
          environment: 'Air',
          name: 'Twin Stealth',
          speed: 22,
          handling: 5,
          acceleration: 6,
          mass: 9,
          brake: 4,
          width: 1.2,
          height: 1.2,
          depth: 1.3,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [1.5, 0.5, 1.5],
        },
        {
          id: '9',
          environment: 'Sea',
          name: 'Single Outboard',
          speed: 6,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, -1, -2],
        },
        {
          id: '10',
          environment: 'Sea',
          name: 'Dual Outboard',
          speed: 4,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [1, -1, -2],
        },
        {
          id: '11',
          environment: 'Sea',
          name: 'Dual Outboard',
          speed: 4,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [-1, -1, -2],
        },
        {
          id: '12',
          environment: 'Sea',
          name: 'Single Inboard',
          speed: 4,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [0, -1, -2],
        },
        {
          id: '13',
          environment: 'Sea',
          name: 'Dual Inboard',
          speed: 4,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [1, -1, -2],
        },
        {
          id: '14',
          environment: 'Sea',
          name: 'Dual Inboard',
          speed: 4,
          handling: 4,
          acceleration: 5,
          mass: 6,
          brake: 5,
          width: 1,
          height: 1.65,
          depth: 1.2,
          scale: [1, 1, 1],
          rotation: [0, 0, 0],
          position: [-1, -1, -2],
        },
      ],
    },
    activeLevelId: '',
    editLevelMode: true,
    brands: [],
    cars: [],
    levels: [],
    actions: {
      setVehicleName: (name) => set({ vehicleName: name }),
      setVehicleId: (vehicleId) =>
        set(() => ({
          vehicleId: vehicleId,
        })),
      setEditTool: (tool) =>
        set(() => ({
          editTool: tool,
        })),
      setSelectedPaintColor: (color) =>
        set(() => ({
          selectedPaintColor: color,
        })),
      setTrianglePaintColor: (body, name, color) =>
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            bodies: state.activeCar.bodies.map(function (b) {
              if (b.id === body) {
                return {
                  ...b,
                  colors: b.colors.map(function (c) {
                    if (c.id === name) {
                      return {
                        id: c.id,
                        hex: color,
                      }
                    } else {
                      return c
                    }
                  }),
                }
              } else {
                return b
              }
            }),
          },
        })),
      setCarAttribute: ({ key, value }) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            [key]: value,
          },
        }))
      },
      setCarBodyShape: ({ name, key, value }) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            bodies: state.activeCar.bodies.map(function (body) {
              if (body.id === name) {
                return { ...body, [key]: value }
              } else {
                return body
              }
            }),
          },
        }))
      },
      setCarWheelPosition: ({ wheelId, key, value }) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            wheels: state.activeCar.wheels.map(function (wheel) {
              if (wheel.id === wheelId) {
                return { ...wheel, [key]: value }
              } else {
                return wheel
              }
            }),
          },
        }))
      },
      setCarWheelScale: ({ wheelId, key, value }) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            wheels: state.activeCar.wheels.map(function (wheel) {
              if (wheel.id === wheelId) {
                return { ...wheel, [key]: value }
              } else {
                return wheel
              }
            }),
          },
        }))
      },
      setCarEngineAttributes: ({ engineId, key, value }) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            engines: state.activeCar.engines.map(function (engine) {
              if (engine.id === engineId) {
                return { ...engine, [key]: value }
              } else {
                return engine
              }
            }),
          },
        }))
      },
      resetShape: () => {
        let first = getRandomHex()
        let second = getRandomHex()
        let third = getRandomHex()
        let ranBool = Math.random() < 0.5
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            bodies: state.activeCar.bodies.map(function (body) {
              if (body.id === '0') {
                return {
                  ...body,
                  colors: [
                    { id: 'front-bottom', hex: second },
                    { id: 'front-top', hex: second },
                    { id: 'back-bottom', hex: third },
                    { id: 'back-top', hex: third },
                    { id: 'bottom-front', hex: third },
                    { id: 'bottom-back', hex: third },
                    { id: 'top-back', hex: ranBool ? third : second },
                    { id: 'top-front', hex: ranBool ? third : second },
                    { id: 'left-bottom', hex: first },
                    { id: 'left-top', hex: second },
                    { id: 'right-top', hex: second },
                    { id: 'right-bottom', hex: first },
                  ],
                  one: [-0.75, 0.4, 0.75],
                  two: [0.75, 0.4, 0.75],
                  three: [-0.75, 1.5, 0.75],
                  four: [0.75, 1.5, 0.75],
                  five: [0.75, 0.4, -0.95],
                  six: [0.75, 1.5, -0.95],
                  seven: [-0.75, 0.4, -0.95],
                  eight: [-0.75, 1.5, -0.95],
                  position: [0, 0, 0],
                }
              } else {
                return {
                  ...body,
                  colors: [
                    { id: 'front-bottom', hex: second },
                    { id: 'front-top', hex: second },
                    { id: 'back-bottom', hex: third },
                    { id: 'back-top', hex: third },
                    { id: 'bottom-front', hex: third },
                    { id: 'bottom-back', hex: third },
                    { id: 'top-back', hex: third },
                    { id: 'top-front', hex: third },
                    { id: 'left-bottom', hex: first },
                    { id: 'left-top', hex: second },
                    { id: 'right-top', hex: second },
                    { id: 'right-bottom', hex: first },
                  ],
                  one: [-1, -1, 2],
                  two: [1, -1, 2],
                  three: [-1, 0.4, 2],
                  four: [1, 0.4, 2],
                  five: [1, -1, -1],
                  six: [1, 0.4, -1],
                  seven: [-1, -1, -1],
                  eight: [-1, 0.4, -1],
                  position: [0, 0, 0],
                }
              }
            }),
          },
        }))
      },
      randomize: () => {
        let first = getRandomHex()
        let second = getRandomHex()
        let third = getRandomHex()
        let fourth = getRandomHex()
        let shape = getRandomShape()
        let topShape = shape.find((x) => x.id === '0')
        let bottomShape = shape.find((x) => x.id === '1')
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            bodies: state.activeCar.bodies.map(function (body) {
              if (body.id === '0') {
                return {
                  ...body,
                  colors: [
                    { id: 'front-bottom', hex: second },
                    { id: 'front-top', hex: second },
                    { id: 'back-bottom', hex: third },
                    { id: 'back-top', hex: third },
                    { id: 'bottom-front', hex: third },
                    { id: 'bottom-back', hex: third },
                    { id: 'top-back', hex: fourth },
                    { id: 'top-front', hex: fourth },
                    { id: 'left-bottom', hex: first },
                    { id: 'left-top', hex: second },
                    { id: 'right-top', hex: second },
                    { id: 'right-bottom', hex: first },
                  ],
                  ...topShape,
                }
              } else {
                return {
                  ...body,
                  colors: [
                    { id: 'front-bottom', hex: second },
                    { id: 'front-top', hex: second },
                    { id: 'back-bottom', hex: third },
                    { id: 'back-top', hex: third },
                    { id: 'bottom-front', hex: third },
                    { id: 'bottom-back', hex: third },
                    { id: 'top-back', hex: third },
                    { id: 'top-front', hex: third },
                    { id: 'left-bottom', hex: first },
                    { id: 'left-top', hex: second },
                    { id: 'right-top', hex: second },
                    { id: 'right-bottom', hex: first },
                  ],
                  ...bottomShape,
                }
              }
            }),
          },
        }))
      },
      setBodyAttribute: (name, key, value) => {
        set((state) => ({
          activeCar: {
            ...state.activeCar,
            bodies: state.activeCar.bodies.map(function (body) {
              if (body.id === name) {
                return { ...body, [key]: value }
              } else {
                return body
              }
            }),
          },
        }))
      },
      fetchBrands: async () => {
        const response = await axios.get('/api/brands')
        set({ brands: response.data.message })
      },
      fetchBrandsByWallet: async (id) => {
        const response = await axios.get(`/api/brands/wallet/${id}`)
        set({ brands: response.data.message })
      },
      fetchCars: async () => {
        const response = await axios.get('/api/cars')
        set({ cars: response.data.message })
      },
      addNewBrand: async (brand) => {
        const response = await axios.post('/api/brands', brand)
        console.log('response in store -> ', response)
        set((state) => ({
          brands: [
            ...state.brands,
            {
              ...brand,
            },
          ],
        }))
      },
      updateBrand: async (brand) => {
        const response = await axios.put('/api/brands', brand)
        console.log('response', response)
        set((state) => ({
          brands: [
            ...state.parts.filter((x) => x.id != brand.id),
            {
              ...brand,
            },
          ],
        }))
      },
      removeBrand: async (id) => {
        const response = await axios.delete('/api/brands', {
          data: { id: id },
        })
        console.log('response', response)
        set((state) => ({
          brands: state.brands.filter((brand) => {
            brand.id !== id
          }),
        }))
      },
      fetchLevels: async () => {
        const response = await axios.get('/api/level')
        set({ levels: response.data.message })
      },
      addNewLevel: async (level) => {
        const response = await axios.post('/api/levels', level)
        console.log('response in store -> ', response)
        set((state) => ({
          levels: [
            ...state.levels,
            {
              ...level,
            },
          ],
        }))
      },
      updateLevel: async (level) => {
        const response = await axios.put('/api/levels', level)
        console.log('response', response)
        set((state) => ({
          levels: [
            ...state.levels.filter((x) => x.id != level.id),
            {
              ...level,
            },
          ],
        }))
      },
      removeLevel: async (id) => {
        const response = await axios.delete('/api/levels', {
          data: { id: id },
        })
        console.log('response', response)
        set((state) => ({
          levels: state.levels.filter((level) => {
            level.id !== id
          }),
        }))
      },
      setEditLevelMode: (onOff) =>
        set(() => ({
          editLevelMode: onOff,
        })),
      setActiveLevelId: (id) =>
        set(() => ({
          activeLevelId: id,
        })),
      addLevelItem: (id, item) =>
        set((state) => ({
          levels: state.levels.map((level) => {
            return level.id === id
              ? { ...level, items: [...level.items, item] }
              : level
          }),
        })),
      editLevelItem: (id, item) =>
        set((state) => ({
          levels: state.levels.map((level) => {
            return level.id === id
              ? {
                  ...level,
                  items: level.items.map((x) => {
                    return x.name === item.name ? { ...x, ...item } : x
                  }),
                }
              : level
          }),
        })),
      removeLevelItem: (id, name) =>
        set((state) => ({
          levels: state.levels.map((level) => {
            return level.id === id
              ? {
                  ...level,
                  items: [...level.items.filter((x) => x.name != name)],
                }
              : level
          }),
        })),
    },
  }
})

export default useStore
