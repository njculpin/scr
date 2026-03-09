'use client'

import dynamic from 'next/dynamic'

const CarScene = dynamic(() => import('./CarScene'), { ssr: false })

export default function CarSceneClient() {
  return <CarScene />
}
