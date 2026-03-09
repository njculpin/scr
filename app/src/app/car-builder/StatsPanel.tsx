'use client'

import useCarStore from '@/store/carStore'

export default function StatsPanel() {
  const activeCar = useCarStore((s) => s.activeCar)

  const stats = [
    { label: 'Speed', value: activeCar.speed },
    { label: 'Handling', value: activeCar.handling },
    { label: 'Acceleration', value: activeCar.acceleration },
    { label: 'Mass', value: activeCar.mass },
    { label: 'Brake', value: activeCar.brake },
    { label: 'Power', value: activeCar.power },
  ]

  return (
    <div>
      <h1 className="font-medium text-gray-700 text-xl">Base Stats</h1>
      <div className="text-gray-800 text-md font-bold my-1 grid grid-rows-6 w-full bg-gray-50 p-4 mb-8">
        {stats.map(({ label, value }) => (
          <div key={label} className="grid grid-cols-2 items-center border-b py-1">
            <span>{label}</span>
            <span className="text-right">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
