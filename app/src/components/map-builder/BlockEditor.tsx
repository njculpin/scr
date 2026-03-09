'use client'

import type { ToolAction } from '@/types/map'

const COLORS = [
  { name: 'Black',        hex: '#404040' },
  { name: 'Heather Grey', hex: '#9ca3af' },
  { name: 'White',        hex: '#f9fafb' },
  { name: 'Red',          hex: '#b91c1c' },
  { name: 'Orange',       hex: '#ea580c' },
  { name: 'Yellow',       hex: '#facc15' },
  { name: 'Green',        hex: '#22c55e' },
  { name: 'Cyan',         hex: '#06b6d4' },
  { name: 'Purple',       hex: '#7e22ce' },
  { name: 'Pink',         hex: '#f472b6' },
]

const TOOLS: ToolAction[] = ['None', 'Draw', 'Edit', 'Delete']

const GRID_SIZE = 5

interface BlockEditorProps {
  toolAction: ToolAction
  setToolAction: (action: ToolAction) => void
  selectedColor: string
  setSelectedColor: (hex: string) => void
  frontLeft: number
  setFrontLeft: (v: number) => void
  frontRight: number
  setFrontRight: (v: number) => void
  backLeft: number
  setBackLeft: (v: number) => void
  backRight: number
  setBackRight: (v: number) => void
  onSave: () => void
}

function HeightInputs({
  frontLeft, setFrontLeft,
  frontRight, setFrontRight,
  backLeft, setBackLeft,
  backRight, setBackRight,
  max,
}: {
  frontLeft: number; setFrontLeft: (v: number) => void
  frontRight: number; setFrontRight: (v: number) => void
  backLeft: number; setBackLeft: (v: number) => void
  backRight: number; setBackRight: (v: number) => void
  max: number
}) {
  const fields = [
    { label: 'Front Left Height',  value: frontLeft,  setter: setFrontLeft },
    { label: 'Front Right Height', value: frontRight, setter: setFrontRight },
    { label: 'Back Left Height',   value: backLeft,   setter: setBackLeft },
    { label: 'Back Right Height',  value: backRight,  setter: setBackRight },
  ]
  return (
    <div className="grid grid-cols-1 gap-2 mt-4 mr-8 p-2">
      {fields.map(({ label, value, setter }) => (
        <div key={label}>
          <label className="block text-sm font-medium text-gray-700">{label}</label>
          <div className="mt-1">
            <input
              type="number"
              min={-GRID_SIZE}
              max={max}
              step={0.1}
              value={value}
              className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="1"
              onChange={(e) => setter(Number(e.target.value))}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ColorPicker({
  selectedColor,
  setSelectedColor,
}: {
  selectedColor: string
  setSelectedColor: (hex: string) => void
}) {
  return (
    <div className="mr-8 p-2">
      <label className="block text-sm font-medium text-gray-700 pb-2">Block Color</label>
      <div className="grid grid-cols-1 gap-2">
        {COLORS.map((color) => (
          <button
            key={color.name}
            title={color.name}
            onClick={() => setSelectedColor(color.hex)}
            style={{
              backgroundColor: color.hex,
              outline: selectedColor === color.hex ? `3px solid ${color.hex}` : undefined,
              outlineOffset: selectedColor === color.hex ? '2px' : undefined,
            }}
            className="h-8 w-8 rounded-full border border-black/10 cursor-pointer"
          />
        ))}
      </div>
    </div>
  )
}

export default function BlockEditor({
  toolAction,
  setToolAction,
  selectedColor,
  setSelectedColor,
  frontLeft, setFrontLeft,
  frontRight, setFrontRight,
  backLeft, setBackLeft,
  backRight, setBackRight,
  onSave,
}: BlockEditorProps) {
  return (
    <div className="fixed bottom-16 right-16">
      <div className="border p-8 bg-white">
        <div className="flex flex-row">
          {toolAction === 'Draw' && (
            <HeightInputs
              frontLeft={frontLeft} setFrontLeft={setFrontLeft}
              frontRight={frontRight} setFrontRight={setFrontRight}
              backLeft={backLeft} setBackLeft={setBackLeft}
              backRight={backRight} setBackRight={setBackRight}
              max={GRID_SIZE * 8}
            />
          )}
          {toolAction === 'Draw' && (
            <ColorPicker selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
          )}
          {toolAction === 'Edit' && (
            <div className="mr-8 p-2">
              <HeightInputs
                frontLeft={frontLeft} setFrontLeft={setFrontLeft}
                frontRight={frontRight} setFrontRight={setFrontRight}
                backLeft={backLeft} setBackLeft={setBackLeft}
                backRight={backRight} setBackRight={setBackRight}
                max={GRID_SIZE * 4}
              />
              <button
                onClick={onSave}
                className="mt-2 border rounded-full shadow-sm px-4 py-2 bg-white"
              >
                Save
              </button>
            </div>
          )}
          {toolAction === 'Edit' && (
            <ColorPicker selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
          )}
          <fieldset>
            <legend className="text-lg font-medium text-gray-900">Actions</legend>
            <div className="mt-4 border-t border-b border-gray-200 divide-y divide-gray-200">
              {TOOLS.map((tool) => (
                <div key={tool} className="relative flex items-start py-4">
                  <div className="min-w-0 flex-1 text-sm">
                    <label className="font-medium text-gray-700 select-none">{tool}</label>
                  </div>
                  <div className="ml-3 flex items-center h-5">
                    <input
                      name="toolAction"
                      type="radio"
                      checked={toolAction === tool}
                      onChange={() => setToolAction(tool)}
                      className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  )
}
