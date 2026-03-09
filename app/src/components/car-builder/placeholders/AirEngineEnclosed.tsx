'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import type * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

export default function AirEngineEnclosed(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes } = useGLTF('/models/AirEngineEnclosed.glb') as unknown as { nodes: { engine: THREE.Mesh } }
  return (
    <group ref={group} {...props} dispose={null}>
      <mesh
        geometry={nodes.engine.geometry}
        rotation={[Math.PI, 0, Math.PI]}
        scale={[-0.01, 0.09, 0.01]}
      >
        <meshStandardMaterial color="gray" envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/AirEngineEnclosed.glb')
