'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import type * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

export default function MotoEngine(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes } = useGLTF('/models/MotoEngine.glb') as unknown as { nodes: { engine: THREE.Mesh } }
  return (
    <group ref={group} {...props} dispose={null}>
      <mesh
        geometry={nodes.engine.geometry}
        rotation={[Math.PI / 2, 0, 0]}
        scale={0.3}
      >
        <meshStandardMaterial color="gray" envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/MotoEngine.glb')
