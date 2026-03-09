'use client'

import dynamic from 'next/dynamic'
import type { MapSceneProps } from './MapScene'

const MapScene = dynamic(() => import('./MapScene'), { ssr: false })

export default function MapSceneClient(props: MapSceneProps) {
  return <MapScene {...props} />
}
