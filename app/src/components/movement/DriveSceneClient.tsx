'use client'

import dynamic from 'next/dynamic'

const DriveScene = dynamic(() => import('./DriveScene'), { ssr: false })

export default function DriveSceneClient() {
  return <DriveScene />
}
