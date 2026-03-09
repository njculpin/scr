'use client'

import { useState } from 'react'
import useCarStore from '@/store/carStore'
import type { EditTool, Environment } from '@/types/common'

const TOOL_OPTIONS: { id: number; name: EditTool }[] = [
  { id: 1, name: 'Translate' },
  { id: 2, name: 'Scale' },
  { id: 3, name: 'Paint' },
  { id: 4, name: 'Config' },
]

const ENVIRONMENTS: { id: number; title: Environment }[] = [
  { id: 1, title: 'Air' },
  { id: 2, title: 'Land' },
  { id: 3, title: 'Sea' },
]

const LAND_WHEEL_OPTIONS = [
  { id: 0, title: 'Bike' },
  { id: 1, title: 'Trike' },
  { id: 2, title: 'Car' },
]

const AIR_ENGINE_OPTIONS = [
  { id: 0, title: 'Single Turbo' },
  { id: 1, title: 'Twin Turbo' },
  { id: 2, title: 'Single Stealth' },
  { id: 3, title: 'Twin Stealth' },
]

const SEA_ENGINE_OPTIONS = [
  { id: 0, title: 'Single Outboard' },
  { id: 1, title: 'Dual Outboard' },
  { id: 2, title: 'Single Inboard' },
  { id: 3, title: 'Dual Inboard' },
]

const COLORS = [
  { name: 'Stone 700', bg: 'bg-stone-700', hex: '#44403c' },
  { name: 'Stone 500', bg: 'bg-stone-500', hex: '#78716c' },
  { name: 'Stone 300', bg: 'bg-stone-300', hex: '#d6d3d1' },
  { name: 'Red 700', bg: 'bg-red-700', hex: '#b91c1c' },
  { name: 'Red 500', bg: 'bg-red-500', hex: '#ef4444' },
  { name: 'Red 300', bg: 'bg-red-300', hex: '#fca5a5' },
  { name: 'Amber 700', bg: 'bg-amber-700', hex: '#c2410c' },
  { name: 'Amber 500', bg: 'bg-amber-500', hex: '#f97316' },
  { name: 'Amber 300', bg: 'bg-amber-300', hex: '#fcd34d' },
  { name: 'Green 700', bg: 'bg-green-700', hex: '#15803d' },
  { name: 'Green 500', bg: 'bg-green-500', hex: '#22c55e' },
  { name: 'Green 300', bg: 'bg-green-300', hex: '#bef264' },
  { name: 'Blue 700', bg: 'bg-blue-700', hex: '#1d4ed8' },
  { name: 'Blue 500', bg: 'bg-blue-500', hex: '#3b82f6' },
  { name: 'Blue 300', bg: 'bg-blue-300', hex: '#93c5fd' },
  { name: 'Purple 700', bg: 'bg-purple-700', hex: '#6d28d9' },
  { name: 'Purple 500', bg: 'bg-purple-500', hex: '#8b5cf6' },
  { name: 'Purple 300', bg: 'bg-purple-300', hex: '#c4b5fd' },
]

export default function Toolbar() {
  const activeCar = useCarStore((s) => s.activeCar)
  const setEditTool = useCarStore((s) => s.setEditTool)
  const setSelectedPaintColor = useCarStore((s) => s.setSelectedPaintColor)
  const setCarAttribute = useCarStore((s) => s.setCarAttribute)
  const randomize = useCarStore((s) => s.randomize)
  const saveConfiguration = useCarStore((s) => s.saveConfiguration)

  const [activeTool, setActiveTool] = useState<EditTool>('Translate')
  const [activeEnvironment, setActiveEnvironment] = useState<Environment>('Land')
  const [activePaintColor, setActivePaintColor] = useState(COLORS[0])

  const handleToolChange = (tool: EditTool) => {
    setActiveTool(tool)
    setEditTool(tool)
  }

  const handleEnvironmentChange = (env: Environment) => {
    setActiveEnvironment(env)
    setCarAttribute('environment', env)
  }

  const handleVehicleNameChange = (name: string) => {
    setCarAttribute('name', name)
  }

  const handlePaintColorChange = (color: typeof COLORS[0]) => {
    setActivePaintColor(color)
    setSelectedPaintColor(color.hex)
  }

  const handleRandomize = () => {
    randomize()
    const envOptions: Environment[] = ['Air', 'Land', 'Sea']
    const env = envOptions[Math.floor(Math.random() * envOptions.length)]
    handleEnvironmentChange(env)
    if (env === 'Land') {
      const opt = LAND_WHEEL_OPTIONS[Math.floor(Math.random() * LAND_WHEEL_OPTIONS.length)]
      handleVehicleNameChange(opt.title)
    } else if (env === 'Air') {
      const opt = AIR_ENGINE_OPTIONS[Math.floor(Math.random() * AIR_ENGINE_OPTIONS.length)]
      handleVehicleNameChange(opt.title)
    } else {
      const opt = SEA_ENGINE_OPTIONS[Math.floor(Math.random() * SEA_ENGINE_OPTIONS.length)]
      handleVehicleNameChange(opt.title)
    }
  }

  const btnBase = 'p-2 text-center w-full font-bold'
  const btnActive = `${btnBase} bg-gray-50 text-blue-500`
  const btnInactive = `${btnBase} bg-blue-500 text-white hover:bg-blue-600 shadow-lg`

  return (
    <div className="h-full py-6 pl-6 lg:w-80 overflow-y-auto">
      <div className="relative h-full p-4">
        {/* Randomize */}
        <button
          onClick={handleRandomize}
          className="w-full my-4 shadow-lg bg-gradient-to-r from-purple-400 via-green-400 to-red-400 font-bold text-black text-xl px-4 py-2"
        >
          Random
        </button>

        {/* Save stats */}
        <button
          onClick={saveConfiguration}
          className="w-full mb-4 shadow-lg bg-gray-800 text-white font-bold text-xl px-4 py-2"
        >
          Calculate Stats
        </button>

        {/* Tools */}
        <p className="font-medium text-gray-700 text-xl mb-2">Tools</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {TOOL_OPTIONS.map((opt) => (
            <button
              key={opt.name}
              onClick={() => handleToolChange(opt.name)}
              className={activeTool === opt.name ? btnActive : btnInactive}
            >
              {opt.name}
            </button>
          ))}
        </div>

        {/* Config panel */}
        {activeTool === 'Config' && (
          <div>
            <p className="font-medium text-gray-700 text-xl mb-2">Configuration</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {ENVIRONMENTS.map((env) => (
                <button
                  key={env.title}
                  onClick={() => handleEnvironmentChange(env.title)}
                  className={activeEnvironment === env.title ? btnActive : btnInactive}
                >
                  {env.title}
                </button>
              ))}
            </div>

            {activeEnvironment === 'Land' && (
              <>
                <p className="font-medium text-gray-700 text-xl mb-2">Wheels</p>
                <div className="grid grid-cols-1 gap-3">
                  {LAND_WHEEL_OPTIONS.map((opt) => (
                    <button
                      key={opt.title}
                      onClick={() => handleVehicleNameChange(opt.title)}
                      className={activeCar.name === opt.title ? btnActive : btnInactive}
                    >
                      {opt.title}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeEnvironment === 'Air' && (
              <>
                <p className="font-medium text-gray-700 text-xl mb-2">Engines</p>
                <div className="grid grid-cols-1 gap-3">
                  {AIR_ENGINE_OPTIONS.map((opt) => (
                    <button
                      key={opt.title}
                      onClick={() => handleVehicleNameChange(opt.title)}
                      className={activeCar.name === opt.title ? btnActive : btnInactive}
                    >
                      {opt.title}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeEnvironment === 'Sea' && (
              <>
                <p className="font-medium text-gray-700 text-xl mb-2">Engines</p>
                <div className="grid grid-cols-1 gap-3">
                  {SEA_ENGINE_OPTIONS.map((opt) => (
                    <button
                      key={opt.title}
                      onClick={() => handleVehicleNameChange(opt.title)}
                      className={activeCar.name === opt.title ? btnActive : btnInactive}
                    >
                      {opt.title}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Paint palette */}
        {activeTool === 'Paint' && (
          <div>
            <p className="font-medium text-gray-700 text-xl mb-2">Palette</p>
            <span className="w-full flex flex-wrap p-1 mt-2">
              {COLORS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handlePaintColorChange(color)}
                  className={`flex items-center justify-center cursor-pointer shadow-sm m-1 ${
                    activePaintColor.hex === color.hex ? 'ring-2 ring-offset-1 ring-black' : ''
                  }`}
                  aria-label={color.name}
                >
                  <span className={`${color.bg} h-8 w-8 border border-black/10`} />
                </button>
              ))}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
