'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import type * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

export default function SeaEngine(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes } = useGLTF('/models/SeaEngine.glb') as unknown as { nodes: { SeaFair: THREE.Mesh } }
  return (
    <group ref={group} {...props}>
      <mesh
        geometry={nodes.SeaFair.geometry}
        position={[0, -0.85, -0.2]}
        scale={0.1}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color="gray" envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/SeaEngine.glb')
