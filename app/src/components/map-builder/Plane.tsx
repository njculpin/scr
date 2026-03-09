'use client'

import { usePlane } from '@react-three/cannon'
import * as THREE from 'three'
import type { Vector3Tuple } from '@/types/common'

interface PlaneProps {
  rotation: Vector3Tuple
  position: Vector3Tuple
  type: 'ground' | 'wall'
  width: number
  height: number
  color?: string
  visible?: boolean
}

export default function Plane({ rotation, position, type, width, height, color, visible }: PlaneProps) {
  const [ref] = usePlane(() => ({ rotation, position }))

  if (type === 'ground') {
    return (
      <mesh receiveShadow ref={ref as unknown as React.RefObject<THREE.Mesh>}>
        <planeGeometry args={[width, height]} />
        <shadowMaterial attach="material" color="#000000" />
      </mesh>
    )
  }

  return (
    <mesh ref={ref as unknown as React.RefObject<THREE.Mesh>}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        attach="material"
        color={color}
        visible={visible}
        transparent={!visible}
      />
    </mesh>
  )
}
