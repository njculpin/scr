'use client'

import { usePlane } from '@react-three/cannon'
import * as THREE from 'three'
import useMapStore from '@/store/mapStore'
import Block from '@/components/map-builder/Block'

export default function Track() {
  const activeLevelId = useMapStore((s) => s.activeLevelId)
  const levels        = useMapStore((s) => s.levels)

  const [groundRef] = usePlane<THREE.Mesh>(
    () => ({ rotation: [-Math.PI / 2, 0, 0], position: [0, 0, 0] })
  )

  const activeLevel = levels.find((l) => l.id === activeLevelId)

  return (
    <group>
      {/* Physics ground + visual */}
      <mesh ref={groundRef} receiveShadow>
        <planeGeometry args={[500, 500]} />
        <meshStandardMaterial color="#8BC34A" />
      </mesh>

      {/* Level blocks */}
      {activeLevel?.items.map((item) => (
        <Block key={item.name} {...item} />
      ))}
    </group>
  )
}
