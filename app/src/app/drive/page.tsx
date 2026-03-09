import DriveSceneClient from '@/components/movement/DriveSceneClient'

export default function DrivePage() {
  return (
    <div className="h-screen w-screen">
      <DriveSceneClient />
      <div className="fixed bottom-4 left-4 text-sm text-white bg-black/40 px-3 py-2 rounded">
        W/S &mdash; throttle/brake &nbsp; A/D &mdash; steer &nbsp; Space &mdash; handbrake
      </div>
    </div>
  )
}
