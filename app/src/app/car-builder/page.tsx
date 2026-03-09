import StatsPanel from './StatsPanel'
import Toolbar from '@/components/car-builder/Toolbar'
import CarSceneClient from '@/components/car-builder/CarSceneClient'

export default function CarBuilderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex flex-1">
        {/* Left: Stats */}
        <aside className="w-80 flex-shrink-0 bg-white flex flex-col justify-between p-8">
          <StatsPanel />
        </aside>

        {/* Center: 3D Canvas */}
        <main className="flex-1 bg-white relative" style={{ minHeight: '36rem' }}>
          <CarSceneClient />
        </main>

        {/* Right: Toolbar */}
        <aside className="flex-shrink-0 bg-white">
          <Toolbar />
        </aside>
      </div>
    </div>
  )
}
