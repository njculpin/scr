'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import type * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

export default function SeaEngineEnclosed(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes } = useGLTF('/models/SeaEngineEnclosed.glb') as unknown as { nodes: { engine: THREE.Mesh } }
  return (
    <group ref={group} {...props} dispose={null}>
      <mesh scale={0.3} geometry={nodes.engine.geometry}>
        <meshStandardMaterial color="gray" envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/SeaEngineEnclosed.glb')
